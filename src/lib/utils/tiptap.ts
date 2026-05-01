import type { JsonObject, TiptapDocument } from "@/lib/types/domain";

export const emptyTiptapDocument: TiptapDocument = {
  type: "doc",
  content: [{ type: "paragraph" }],
};

function collectTextFromNode(node: unknown, parts: string[]): void {
  if (!node || typeof node !== "object") {
    return;
  }
  const record = node as JsonObject;
  if (record.type === "text" && typeof record.text === "string") {
    parts.push(record.text);
  }
  const content = record.content;
  if (Array.isArray(content)) {
    for (const child of content) {
      collectTextFromNode(child, parts);
    }
  }
}

export function excerptFromTiptap(
  doc: TiptapDocument,
  maxLength = 180,
): string {
  const parts: string[] = [];
  collectTextFromNode(doc, parts);
  const joined = parts.join(" ").replace(/\s+/g, " ").trim();
  if (!joined) {
    return "";
  }
  if (joined.length <= maxLength) {
    return joined;
  }
  return `${joined.slice(0, maxLength - 1)}…`;
}
