import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("../renderer/math-formula", () => ({
    default: ({ latex }: { latex: string }) => <span>{latex}</span>,
    MathFormula: ({ latex }: { latex: string }) => <span>{latex}</span>,
}));

import type { LocalBlock as Block } from "@/block-note/schema";
import { BlockListRenderer, BlockRenderer } from "../universal-block-renderer";

describe("UniversalBlockRenderer checklist support", () => {
    it("groups consecutive checkListItem blocks into a single list-none ul and splits adjacent list types", () => {
        const blocks = [
            {
                id: "b1",
                type: "bulletListItem",
                props: {
                    textColor: "default",
                    backgroundColor: "default",
                    textAlignment: "left",
                },
                content: [{ type: "text", text: "Bullet", styles: {} }],
                children: [],
            },
            {
                id: "c1",
                type: "checkListItem",
                props: {
                    textColor: "default",
                    backgroundColor: "default",
                    textAlignment: "left",
                    checked: false,
                },
                content: [{ type: "text", text: "Check 1", styles: {} }],
                children: [],
            },
            {
                id: "c2",
                type: "checkListItem",
                props: {
                    textColor: "default",
                    backgroundColor: "default",
                    textAlignment: "left",
                    checked: true,
                },
                content: [{ type: "text", text: "Check 2", styles: {} }],
                children: [],
            },
            {
                id: "n1",
                type: "numberedListItem",
                props: {
                    textColor: "default",
                    backgroundColor: "default",
                    textAlignment: "left",
                    start: 1,
                },
                content: [{ type: "text", text: "Numbered", styles: {} }],
                children: [],
            },
        ] as unknown as Block[];

        const { container } = render(<BlockListRenderer blocks={blocks} />);

        const uls = container.querySelectorAll("ul");
        const ols = container.querySelectorAll("ol");
        expect(uls).toHaveLength(2);
        expect(ols).toHaveLength(1);
        expect(uls[1].className).toContain("list-none");
        expect(uls[1].querySelectorAll("li")).toHaveLength(2);

        const checkboxes = screen.getAllByRole(
            "checkbox"
        ) as HTMLInputElement[];
        expect(checkboxes).toHaveLength(2);
        expect(checkboxes[0].checked).toBe(false);
        expect(checkboxes[1].checked).toBe(true);
    });

    it("renders single checkListItem via BlockRenderer fallback", () => {
        const block = {
            id: "c-single",
            type: "checkListItem",
            props: {
                textColor: "default",
                backgroundColor: "default",
                textAlignment: "left",
                checked: false,
            },
            content: [{ type: "text", text: "Standalone check", styles: {} }],
            children: [],
        } as unknown as Block;

        const { container } = render(<BlockRenderer block={block} />);
        expect(container.querySelector("ul.list-none")).toBeTruthy();
        expect(screen.getByRole("checkbox")).toBeTruthy();
        expect(container.textContent).toContain("Standalone check");
    });

    it("renders all 7 checklist items from nextjs-csp-security-headers-practice zh-CN", () => {
        const jsonPath = path.resolve(
            process.cwd(),
            "tmp/nextjs-csp-security-headers-practice/blocks/zh-CN.json"
        );
        if (!fs.existsSync(jsonPath)) return;

        const allBlocks = JSON.parse(
            fs.readFileSync(jsonPath, "utf8")
        ) as Block[];
        const checklistBlocks = allBlocks.filter(
            (b) => b.type === "checkListItem"
        );
        expect(checklistBlocks).toHaveLength(7);

        const { container } = render(
            <BlockListRenderer blocks={checklistBlocks} />
        );
        expect(screen.getAllByRole("checkbox")).toHaveLength(7);
        expect(container.textContent).toContain("SECURITY_HEADERS");
        expect(container.textContent).toContain(
            "Content-Security-Policy-Report-Only"
        );
    });
});
