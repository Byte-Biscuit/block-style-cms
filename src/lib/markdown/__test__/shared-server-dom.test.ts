/** @vitest-environment node */
import { describe, expect, it, vi } from "vitest";
import { mermaidCodeToPngBuffer } from "@/lib/export-html/diagram-to-png";
import { blocksToMarkdown } from "../blocks-to-md";
import { markdownToBlocks } from "../md-to-blocks";
import { serverBlockNoteDocument } from "../server-document";

describe("shared server DOM across Mermaid and BlockNote", () => {
    it("allows markdownToBlocks and blocksToMarkdown after Mermaid PNG rendering", async () => {
        const png = await mermaidCodeToPngBuffer("flowchart TD\n  A-->B");
        expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");

        const blocks = await markdownToBlocks(
            "# Security Headers\n\nHello **world**\n\n![img](https://example.com/a.svg)"
        );
        expect(blocks.length).toBeGreaterThan(0);

        const md = await blocksToMarkdown(blocks, {
            baseUrl: "https://example.com",
        });
        expect(md).toContain("Security Headers");
        expect(md).toContain("https://example.com/a.svg");
    }, 30_000);

    it("reuses the same Document across module reloads and subsequent Mermaid renders", async () => {
        const docBefore = serverBlockNoteDocument();

        vi.resetModules();

        const [
            { serverBlockNoteDocument: reloadedDocFn },
            { markdownToBlocks: reloadedMdToBlocks },
            { blocksToMarkdown: reloadedBlocksToMd },
            { mermaidCodeToPngBuffer: reloadedMermaid },
        ] = await Promise.all([
            import("../server-document"),
            import("../md-to-blocks"),
            import("../blocks-to-md"),
            import("@/lib/export-html/diagram-to-png"),
        ]);

        expect(reloadedDocFn()).toBe(docBefore);

        const blocks = await reloadedMdToBlocks("## Heading\n\nParagraph");
        expect(blocks.length).toBeGreaterThan(0);

        const png = await reloadedMermaid("flowchart LR\n  X-->Y");
        expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");

        const md = await reloadedBlocksToMd(blocks, {
            baseUrl: "https://example.com",
        });
        expect(md).toContain("Heading");
    }, 30_000);
});
