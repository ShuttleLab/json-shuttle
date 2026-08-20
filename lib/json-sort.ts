/**
 * JSON 排序：按 key 对对象递归排序（数组保持原有顺序，仅递归排序其中的对象元素）
 */

import { validateJson } from "./json-validator";

export type JsonSortOrder = "asc" | "desc";

export type JsonSortResult =
  | { ok: true; text: string }
  | { ok: false; message: string };

const DEFAULT_INDENT = 2;

function sortValue(value: unknown, order: JsonSortOrder): unknown {
  if (Array.isArray(value)) {
    return value.map((item) => sortValue(item, order));
  }
  if (value !== null && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    entries.sort(([a], [b]) =>
      order === "asc" ? a.localeCompare(b) : b.localeCompare(a)
    );
    const sorted: Record<string, unknown> = {};
    for (const [key, val] of entries) {
      sorted[key] = sortValue(val, order);
    }
    return sorted;
  }
  return value;
}

/**
 * 将 JSON 对象的 key 按升序/降序递归重排。无效 JSON 返回 { ok: false, message }。
 */
export function sortJson(
  input: string,
  order: JsonSortOrder,
  space: number = DEFAULT_INDENT
): JsonSortResult {
  const parsed = validateJson(input);
  if (!parsed.ok) {
    return { ok: false, message: parsed.message };
  }
  try {
    const sorted = sortValue(parsed.value, order);
    const text = JSON.stringify(sorted, null, space);
    return { ok: true, text };
  } catch {
    return { ok: false, message: "序列化失败" };
  }
}
