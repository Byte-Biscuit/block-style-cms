import { describe, expect, it } from "vitest";
import { computeReadingTime, extractTextFromBlocks } from "@/lib/reading-time";

describe("reading-time", () => {
    it("returns undefined for empty or non-array inputs", () => {
        expect(computeReadingTime([])).toBeUndefined();
        expect(computeReadingTime(undefined)).toBeUndefined();
        expect(computeReadingTime(null)).toBeUndefined();
    });

    it("returns undefined for blocks with no readable text", () => {
        expect(
            computeReadingTime([
                { type: "paragraph", content: [] },
                { type: "divider" },
            ])
        ).toBeUndefined();
    });

    it("estimates reading time for Chinese content (~300 chars/min)", () => {
        const blocks = [
            {
                type: "paragraph",
                content: [{ type: "text", text: "字".repeat(650) }],
            },
        ];
        expect(computeReadingTime(blocks)).toBe(3);
    });

    it("estimates reading time for English content (~200 words/min)", () => {
        const blocks = [
            {
                type: "paragraph",
                content: [{ type: "text", text: "word ".repeat(250) }],
            },
        ];
        expect(computeReadingTime(blocks)).toBe(2);
    });

    it("extracts text recursively from nested children and tables", () => {
        const blocks = [
            {
                type: "heading",
                content: [{ type: "text", text: "标题" }],
                children: [
                    {
                        type: "bulletListItem",
                        content: [{ type: "text", text: "子项" }],
                    },
                ],
            },
            {
                type: "table",
                content: {
                    type: "tableContent",
                    rows: [
                        {
                            cells: [
                                [{ type: "text", text: "cellA" }],
                                [{ type: "text", text: "cellB" }],
                            ],
                        },
                    ],
                },
            },
        ];
        const text = extractTextFromBlocks(blocks);
        expect(text).toContain("标题");
        expect(text).toContain("子项");
        expect(text).toContain("cellA");
        expect(text).toContain("cellB");
        expect(computeReadingTime(blocks)).toBe(1);
    });
});
