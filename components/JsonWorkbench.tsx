"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/lib/i18n";
import {
  validateJson,
  beautifyJson,
  minifyJson,
  escapeJsonString,
  unescapeJsonString,
  type JsonValidateResult,
} from "@/lib/json-validator";
import { repairJson, getRepairedChangedLines } from "@/lib/json-repair";
import { sortJson, type JsonSortOrder } from "@/lib/json-sort";
import { InputWithLineNumbers, OutputWithLineNumbers } from "./CodeWithLineNumbers";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// 合并后的一体化工作台：校验 / 美化 / 压缩 / 修补 / 转义 / 去转义 / 排序共用同一个输入框
type OutputKind =
  | "format"
  | "repair"
  | "escape"
  | "unescape"
  | "sort";

type Output = {
  kind: OutputKind;
  text: string;
  changedLines?: number[];
};

type ErrorState = {
  title: string;
  message: string;
};

export default function JsonWorkbench() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [result, setResult] = useState<JsonValidateResult | null>(null);
  const [output, setOutput] = useState<Output | null>(null);
  const [error, setError] = useState<ErrorState | null>(null);
  const [copyLabel, setCopyLabel] = useState<string | null>(null);

  // 每次执行新操作前，先清掉上一次的结果 / 错误
  const reset = useCallback(() => {
    setResult(null);
    setOutput(null);
    setError(null);
    setCopyLabel(null);
  }, []);

  const handleValidate = useCallback(() => {
    reset();
    setResult(validateJson(input));
  }, [input, reset]);

  const handleFormat = useCallback(
    (mode: "beautify" | "minify") => {
      reset();
      const formatted =
        mode === "beautify" ? beautifyJson(input) : minifyJson(input);
      if (formatted.ok) {
        setOutput({ kind: "format", text: formatted.text });
      } else {
        // 格式化失败时退回到校验结果，直接告诉用户错在哪一行
        setResult(validateJson(input));
      }
    },
    [input, reset]
  );

  const handleRepair = useCallback(() => {
    reset();
    const repaired = repairJson(input);
    if (repaired.ok) {
      setOutput({
        kind: "repair",
        text: repaired.text,
        changedLines: repaired.changed
          ? getRepairedChangedLines(input, repaired.text)
          : [],
      });
    } else {
      setError({
        title: t("jsonRepair.repairFailed"),
        message: repaired.message,
      });
    }
  }, [input, reset, t]);

  const handleEscape = useCallback(() => {
    reset();
    setOutput({ kind: "escape", text: escapeJsonString(input) });
  }, [input, reset]);

  const handleUnescape = useCallback(() => {
    reset();
    const unescaped = unescapeJsonString(input);
    if (unescaped.ok) {
      setOutput({ kind: "unescape", text: unescaped.text });
    } else {
      setError({
        title: t("jsonEscape.unescapeError"),
        message: unescaped.message,
      });
    }
  }, [input, reset, t]);

  const handleSort = useCallback(
    (order: JsonSortOrder) => {
      reset();
      const sorted = sortJson(input, order);
      if (sorted.ok) {
        setOutput({ kind: "sort", text: sorted.text });
      } else {
        setError({
          title: t("jsonSort.sortFailed"),
          message: sorted.message,
        });
      }
    },
    [input, reset, t]
  );

  const handleApply = useCallback(() => {
    if (output === null) return;
    setInput(output.text);
    reset();
  }, [output, reset]);

  const handleCopyResult = useCallback(async () => {
    if (output === null) return;
    try {
      await navigator.clipboard.writeText(output.text);
      setCopyLabel(t("jsonValidator.copied"));
      setTimeout(() => setCopyLabel(null), 2000);
    } catch {
      setCopyLabel(null);
    }
  }, [output, t]);

  const handleClear = useCallback(() => {
    setInput("");
    reset();
  }, [reset]);

  const outputTitle = (kind: OutputKind): string => {
    switch (kind) {
      case "repair":
        return t("jsonRepair.repairResult");
      case "escape":
        return t("jsonWorkbench.escapeResult");
      case "unescape":
        return t("jsonWorkbench.unescapeResult");
      case "sort":
        return t("jsonSort.sortResult");
      default:
        return t("jsonValidator.formatResult");
    }
  };

  return (
    <Card
      className="border-chart-1/40 bg-chart-1/5"
      aria-labelledby="json-workbench-title"
    >
      <CardHeader>
        <h2
          id="json-workbench-title"
          className="text-xl font-bold text-foreground sm:text-2xl"
        >
          {t("jsonWorkbench.title")}
        </h2>
      </CardHeader>
      <CardContent className="space-y-4">
        <InputWithLineNumbers
          aria-label={t("jsonValidator.ariaLabelInput")}
          placeholder={t("jsonWorkbench.placeholder")}
          value={input}
          onChange={(v) => {
            setInput(v);
            // 保留校验结果（错误行号提示），只清掉上一次的输出与报错
            setOutput(null);
            setError(null);
            setCopyLabel(null);
          }}
          errorLine={
            result !== null && !result.ok && "line" in result ? result.line : null
          }
          minHeight={200}
        />

        {/* 按功能分组：组内按钮颜色区分，组与组之间留更大间距 */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="lg"
              className="px-5 sm:px-8"
              aria-label={t("jsonValidator.ariaLabelValidate")}
              onClick={handleValidate}
            >
              {t("jsonValidator.validate")}
            </Button>
            <Button
              type="button"
              variant="success"
              size="lg"
              className="px-5 sm:px-8"
              aria-label={t("jsonValidator.ariaLabelBeautify")}
              onClick={() => handleFormat("beautify")}
            >
              {t("jsonValidator.beautify")}
            </Button>
            <Button
              type="button"
              size="lg"
              className="px-5 sm:px-8 bg-chart-4 text-white hover:bg-chart-4/90"
              aria-label={t("jsonValidator.ariaLabelMinify")}
              onClick={() => handleFormat("minify")}
            >
              {t("jsonValidator.minify")}
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="lg"
              className="px-5 sm:px-8 bg-chart-2 text-white hover:bg-chart-2/90"
              aria-label={t("jsonRepair.ariaLabelRepair")}
              onClick={handleRepair}
            >
              {t("jsonRepair.repair")}
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="lg"
              className="px-5 sm:px-8 bg-chart-3 text-white hover:bg-chart-3/90"
              aria-label={t("jsonEscape.ariaLabelEscape")}
              onClick={handleEscape}
            >
              {t("jsonEscape.escape")}
            </Button>
            <Button
              type="button"
              size="lg"
              className="px-5 sm:px-8 bg-chart-5 text-white hover:bg-chart-5/90"
              aria-label={t("jsonEscape.ariaLabelUnescape")}
              onClick={handleUnescape}
            >
              {t("jsonEscape.unescape")}
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="lg"
              className="px-5 sm:px-8 bg-chart-1 text-white hover:bg-chart-1/90"
              aria-label={t("jsonSort.ariaLabelAsc")}
              onClick={() => handleSort("asc")}
            >
              {t("jsonSort.ascending")}
            </Button>
            <Button
              type="button"
              size="lg"
              className="px-5 sm:px-8 bg-chart-4 text-white hover:bg-chart-4/90"
              aria-label={t("jsonSort.ariaLabelDesc")}
              onClick={() => handleSort("desc")}
            >
              {t("jsonSort.descending")}
            </Button>
          </div>

          <Button
            type="button"
            variant="outline"
            size="lg"
            className="px-5 sm:px-8"
            onClick={handleClear}
          >
            {t("jsonValidator.clear")}
          </Button>
        </div>

        {output !== null && (
          <div
            className="rounded-lg border-2 border-border bg-card"
            role="region"
            aria-label={outputTitle(output.kind)}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2">
              <span className="text-base font-semibold text-foreground">
                {outputTitle(output.kind)}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {output.changedLines !== undefined &&
                  output.changedLines.length > 0 && (
                    <span className="text-sm text-muted-foreground">
                      {t("jsonRepair.repairedLinesHint")}
                    </span>
                  )}
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    className="bg-chart-2 text-white hover:bg-chart-2/90"
                    aria-label={t("jsonWorkbench.ariaLabelApply")}
                    onClick={handleApply}
                  >
                    {t("jsonWorkbench.apply")}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleCopyResult}
                  >
                    {copyLabel ?? t("jsonValidator.copyResult")}
                  </Button>
                </div>
              </div>
            </div>
            <OutputWithLineNumbers
              aria-label={outputTitle(output.kind)}
              value={output.text}
              highlightLines={output.changedLines ?? []}
              minHeight={180}
            />
          </div>
        )}

        {error !== null && (
          <div
            className="rounded-lg border-2 border-destructive/50 bg-destructive/10 p-4"
            role="alert"
          >
            <p className="text-base font-semibold text-destructive">
              {error.title}
            </p>
            <p className="mt-1 font-mono text-sm text-destructive">
              {error.message}
            </p>
          </div>
        )}

        {result !== null && (
          <div
            className={`rounded-lg border-2 p-4 ${
              result.ok
                ? "border-success/50 bg-success/10"
                : "border-destructive/50 bg-destructive/10"
            }`}
            role="status"
            aria-live="polite"
            data-valid={result.ok}
          >
            {result.ok ? (
              <p className="text-base font-semibold text-success">
                {t("jsonValidator.valid")}
              </p>
            ) : (
              <div className="space-y-3 text-base">
                <p className="font-semibold text-destructive">
                  {t("jsonValidator.invalid")}
                </p>
                <p className="text-muted-foreground">
                  {t("jsonValidator.errorLineHint")}
                </p>
                <dl className="grid gap-1.5 sm:grid-cols-[auto_1fr]">
                  <dt className="text-muted-foreground">
                    {t("jsonValidator.line")}:
                  </dt>
                  <dd className="font-mono">{result.line}</dd>
                  <dt className="text-muted-foreground">
                    {t("jsonValidator.column")}:
                  </dt>
                  <dd className="font-mono">{result.column}</dd>
                  <dt className="text-muted-foreground">
                    {t("jsonValidator.errorMessage")}:
                  </dt>
                  <dd className="break-all font-mono text-destructive">
                    {result.message}
                  </dd>
                </dl>
                {(result.snippet !== undefined ||
                  result.pointer !== undefined) && (
                  <div className="mt-2 overflow-x-auto rounded border border-border bg-muted/80 p-3 font-mono">
                    <p className="text-muted-foreground">
                      {t("jsonValidator.errorSnippet")}
                    </p>
                    <pre className="mt-1 whitespace-pre text-foreground">
                      {result.snippet || " "}
                    </pre>
                    {result.pointer !== undefined && (
                      <pre className="text-destructive" aria-hidden>
                        {result.pointer}
                      </pre>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
