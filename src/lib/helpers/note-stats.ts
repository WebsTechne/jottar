// VIBE CODED BY GOOGLE'S AI
// NOT MY CODE
// I BARELY UNDERSTAND IT
// BUT IT WAS NECESSARY

/**
 * Plain-text extraction and stats for TipTap JSON documents.
 *
 * A TipTap doc is a tree: doc → blocks (paragraphs, headings, lists…) → text.
 * We collect the text of each text block as one string, so formatting (bold,
 * links…) never splits a word and separate blocks never fuse together.
 *
 * Known limit: words are found with a regex, so scripts written without
 * spaces (Chinese, Japanese, Thai) count as one word per unbroken run.
 */

type TiptapNode = {
  type?: string;
  text?: string;
  content?: TiptapNode[];
};

type NoteInput = string | TiptapNode | null | undefined;

type NoteStats = {
  words: number;
  characters: number;
  minutes: number;
  summary: string;
};

const WORDS_PER_MINUTE = 200;

// Nodes known to hold inline text. Any other node whose children are text
// (e.g. a custom callout) is detected structurally in isTextBlock.
const TEXTBLOCK_NODES = new Set(["paragraph", "heading", "codeBlock"]);

// Typed numbering at the start of a block: "1.", "2)", "1.2." Limited to 1–3
// digits so a sentence that starts with a year ("1971. That…") keeps its year.
const LIST_MARKER = /^\s*\d{1,3}(?:\.\d{1,3})*[.)]\s+/;

// Bracketed citations: [1], [1.3], [1, 2], [1-3], [1–3], [1—3]
const CITATION = /\[\d+(?:\s*[.,\u2013\u2014-]\s*\d+)*\]/g;

// A word: letters/numbers (plus combining accents), joined by inner
// apostrophes or hyphens ("don't", "well-known"), or by . , : before a digit
// ("1,200", "3.14", "10:30"). No lookbehind, so older Safari can parse it.
const WORD =
  /[\p{L}\p{N}][\p{L}\p{N}\p{M}]*(?:(?:['’-]|[.,:](?=\d))[\p{L}\p{N}][\p{L}\p{N}\p{M}]*)*/gu;

function toDoc(input: NoteInput): TiptapNode | null {
  if (!input) return null;
  if (typeof input !== "string") return input;
  try {
    return JSON.parse(input) as TiptapNode;
  } catch {
    return null;
  }
}

// Text inside a text block: join with "" so formatting never splits a word.
function inlineText(node: TiptapNode | null | undefined): string {
  if (!node) return "";
  if (node.type === "hardBreak") return " ";
  if (typeof node.text === "string") return node.text;
  return Array.isArray(node.content)
    ? node.content.map(inlineText).join("")
    : "";
}

// A known text block, or any node whose children are inline text.
function isTextBlock(node: TiptapNode): boolean {
  if (node.type && TEXTBLOCK_NODES.has(node.type)) return true;
  return (
    Array.isArray(node.content) &&
    node.content.some((c) => c?.type === "text" || c?.type === "hardBreak")
  );
}

function collectBlocks(
  node: TiptapNode | null | undefined,
  out: string[],
): void {
  if (!node || typeof node !== "object") return;

  if (isTextBlock(node)) {
    const text = inlineText(node).replace(/\s+/g, " ").trim();
    if (text) out.push(text);
    return;
  }

  if (Array.isArray(node.content)) {
    for (const child of node.content) collectBlocks(child, out);
  }
}

function extractBlocks(input: NoteInput): string[] {
  const blocks: string[] = [];
  collectBlocks(toDoc(input), blocks);
  return blocks;
}

function extractPlainText(input: NoteInput): string {
  return extractBlocks(input).join(" ");
}

function getNoteStats(input: NoteInput): NoteStats {
  const blocks = extractBlocks(input);

  const characters = blocks.join(" ").length;

  let words = 0;
  for (const block of blocks) {
    const cleaned = block.replace(LIST_MARKER, "").replace(CITATION, " ");
    words += cleaned.match(WORD)?.length ?? 0;
  }

  const minutes = Math.ceil(words / WORDS_PER_MINUTE);

  const summary =
    words === 0
      ? "No text"
      : `${words.toLocaleString("en-US")} word${words === 1 ? "" : "s"} · ${minutes} min read`;

  return { words, characters, minutes, summary };
}

export { extractPlainText, getNoteStats, type NoteStats };
