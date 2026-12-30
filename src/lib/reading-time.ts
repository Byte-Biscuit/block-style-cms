/**
 * Estimate reading time (in minutes) from a BlockNote document block array.
 *
 * Uses separate speeds for CJK characters (~300 chars/min) and Latin words
 * (~200 words/min) so bilingual technical articles produce sensible estimates.
 * Returns undefined when the content has no readable text.
 */

const CJK_CHARS_PER_MINUTE = 300;
const LATIN_WORDS_PER_MINUTE = 200;

const CJK_CHAR_REGEX = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/g;
const LATIN_WORD_REGEX = /[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g;

function collectText(node: unknown, parts: string[]): void {
    if (!node) return;
    if (typeof node === "string") {
        parts.push(node);
        return;
    }
    if (Array.isArray(node)) {
        for (const item of node) {
            collectText(item, parts);
        }
        return;
    }
    if (typeof node !== "object") return;

    const record = node as Record<string, unknown>;

    if (typeof record.text === "string") {
        parts.push(record.text);
    }

    if (record.content) {
        collectText(record.content, parts);
    }

    // Table blocks store rows -> cells -> content
    if (record.type === "tableContent" && Array.isArray(record.rows)) {
        for (const row of record.rows) {
            if (row && typeof row === "object" && "cells" in row) {
                collectText((row as { cells: unknown }).cells, parts);
            }
        }
    }

    if (record.children) {
        collectText(record.children, parts);
    }
}

/**
 * Extract plain readable text from BlockNote blocks.
 */
export function extractTextFromBlocks(blocks: unknown): string {
    if (!Array.isArray(blocks) || blocks.length === 0) return "";
    const parts: string[] = [];
    collectText(blocks, parts);
    return parts.join(" ").trim();
}

/**
 * Compute estimated reading time in whole minutes.
 * Returns `undefined` when there is no readable text (e.g. empty draft).
 */
export function computeReadingTime(blocks: unknown): number | undefined {
    const text = extractTextFromBlocks(blocks);
    if (!text) return undefined;

    const cjkMatches = text.match(CJK_CHAR_REGEX);
    const cjkCount = cjkMatches ? cjkMatches.length : 0;

    const withoutCjk = text.replace(CJK_CHAR_REGEX, " ");
    const latinMatches = withoutCjk.match(LATIN_WORD_REGEX);
    const latinWordCount = latinMatches ? latinMatches.length : 0;

    if (cjkCount === 0 && latinWordCount === 0) {
        return undefined;
    }

    const minutes =
        cjkCount / CJK_CHARS_PER_MINUTE +
        latinWordCount / LATIN_WORDS_PER_MINUTE;

    return Math.max(1, Math.ceil(minutes));
}
