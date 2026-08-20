"use client";

import { useCallback, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { sortJson, type JsonSortOrder } from "@/lib/json-sort";
import { InputWithLineNumbers, OutputWithLineNumbers } from "./CodeWithLineNumbers";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function JsonSort() {
  const { t } = useI18n();
  const [input, setInput] = useState("");
  const [sortedText, setSortedText] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copyLabel, setCopyLabel] = useState<string | null>(null);

  const handleSort = useCallback(
    (order: JsonSortOrder) => {
      const result = sortJson(input, order);
      if (result.ok) {
        setSortedText(result.text);
        setError(null);
      } else {
        setSortedText(null);
        setError(result.message);
      }
    },
    [input]
  );

  const handleApply = useCallback(() => {
    if (sortedText !== null) {
      setInput(sortedText);
      setSortedText(null);
      setError(null);
    }
  }, [sortedText]);

  const handleCopyResult = useCallback(async () => {
    if (!sortedText) return;
    try {
      await navigator.clipboard.writeText(sortedText);
      setCopyLabel(t("jsonSort.copied"));
      setTimeout(() => setCopyLabel(null), 2000);
    } catch {
      setCopyLabel(null);
    }
  }, [sortedText, t]);

  const handleClear = useCallback(() => {
    setInput("");
    setSortedText(null);
    setError(null);
    setCopyLabel(null);
  }, []);

  return (
    <Card
      className="border-chart-5/40 bg-chart-5/5"
      aria-labelledby="json-sort-title"
    >
      <CardHeader>
        <h2
          id="json-sort-title"
          className="text-xl font-bold text-foreground sm:text-2xl"
        >
          {t("jsonSort.title")}
        </h2>
      </CardHeader>
      <CardContent className="space-y-4">
        <InputWithLineNumbers
          aria-label={t("jsonSort.ariaLabelInput")}
          placeholder={t("jsonSort.placeholder")}
          value={input}
          onChange={(v) => {
            setInput(v);
            setError(null);
            setSortedText(null);
          }}
          minHeight={200}
        />

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="lg"
            className="bg-chart-1 text-white hover:bg-chart-1/90"
            aria-label={t("jsonSort.ariaLabelAsc")}
            onClick={() => handleSort("asc")}
          >
            {t("jsonSort.ascending")}
          </Button>
          <Button
            type="button"
            size="lg"
            className="bg-chart-4 text-white hover:bg-chart-4/90"
            aria-label={t("jsonSort.ariaLabelDesc")}
            onClick={() => handleSort("desc")}
          >
            {t("jsonSort.descending")}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={handleClear}
          >
            {t("jsonSort.clear")}
          </Button>
        </div>

        {sortedText !== null && (
          <div
            className="rounded-lg border-2 border-border bg-card"
            role="region"
            aria-label={t("jsonSort.sortResult")}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-3 py-2">
              <span className="text-base font-semibold text-foreground">
                {t("jsonSort.sortResult")}
              </span>
              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  className="bg-chart-2 text-white hover:bg-chart-2/90"
                  aria-label={t("jsonSort.ariaLabelApply")}
                  onClick={handleApply}
                >
                  {t("jsonSort.apply")}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleCopyResult}
                >
                  {copyLabel ?? t("jsonSort.copyResult")}
                </Button>
              </div>
            </div>
            <OutputWithLineNumbers
              aria-label={t("jsonSort.sortResult")}
              value={sortedText}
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
              {t("jsonSort.sortFailed")}
            </p>
            <p className="mt-1 font-mono text-sm text-destructive">
              {error}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
