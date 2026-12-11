import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("../math-formula", () => ({
    default: ({ latex }: { latex: string }) => <span>{latex}</span>,
    MathFormula: ({ latex }: { latex: string }) => <span>{latex}</span>,
}));

import { CheckListItem, type CheckListItemBlock } from "../check-list-item";

describe("CheckListItem", () => {
    it("renders unchecked checklist item with styled inline content", () => {
        const block: CheckListItemBlock = {
            id: "c1",
            type: "checkListItem",
            props: {
                textColor: "default",
                backgroundColor: "default",
                textAlignment: "left",
                checked: false,
            },
            content: [
                {
                    type: "text",
                    text: "SECURITY_HEADERS",
                    styles: { code: true },
                },
                {
                    type: "text",
                    text: " 四件套齐全",
                    styles: { bold: true },
                },
            ],
            children: [],
        };

        const { container } = render(
            <ul>
                <CheckListItem block={block} />
            </ul>
        );

        const checkbox = screen.getByRole("checkbox") as HTMLInputElement;
        expect(checkbox.checked).toBe(false);
        expect(container.textContent).toContain("SECURITY_HEADERS 四件套齐全");

        fireEvent.click(checkbox);
        expect(checkbox.checked).toBe(true);
    });

    it("renders initially checked checklist item", () => {
        const block: CheckListItemBlock = {
            id: "c2",
            type: "checkListItem",
            props: {
                textColor: "default",
                backgroundColor: "default",
                textAlignment: "left",
                checked: true,
            },
            content: [
                {
                    type: "text",
                    text: "default-src 'self'",
                    styles: { code: true },
                },
            ],
            children: [],
        };

        render(
            <ul>
                <CheckListItem block={block} />
            </ul>
        );

        const checkbox = screen.getByRole("checkbox") as HTMLInputElement;
        expect(checkbox.checked).toBe(true);
    });

    it("does not toggle checkbox when clicking inline link or text", () => {
        const block: CheckListItemBlock = {
            id: "c3",
            type: "checkListItem",
            props: {
                textColor: "default",
                backgroundColor: "default",
                textAlignment: "left",
                checked: false,
            },
            content: [
                { type: "text", text: "Read ", styles: {} },
                {
                    type: "link",
                    href: "https://example.com",
                    content: [{ type: "text", text: "docs", styles: {} }],
                },
            ],
            children: [],
        };

        render(
            <ul>
                <CheckListItem block={block} />
            </ul>
        );

        const checkbox = screen.getByRole("checkbox") as HTMLInputElement;
        const link = screen.getByRole("link", { name: "docs" });
        fireEvent.click(link);
        expect(checkbox.checked).toBe(false);
    });

    it("renders nested child blocks under the checklist item", () => {
        const block = {
            id: "c4",
            type: "checkListItem",
            props: {
                textColor: "default",
                backgroundColor: "default",
                textAlignment: "left",
                checked: false,
            },
            content: [{ type: "text", text: "Parent task", styles: {} }],
            children: [
                {
                    id: "c4-sub",
                    type: "bulletListItem",
                    props: {
                        textColor: "default",
                        backgroundColor: "default",
                        textAlignment: "left",
                    },
                    content: [
                        { type: "text", text: "Nested bullet", styles: {} },
                    ],
                    children: [],
                },
                {
                    id: "c4-check",
                    type: "checkListItem",
                    props: {
                        textColor: "default",
                        backgroundColor: "default",
                        textAlignment: "left",
                        checked: true,
                    },
                    content: [
                        { type: "text", text: "Nested check", styles: {} },
                    ],
                    children: [],
                },
            ],
        } as unknown as CheckListItemBlock;

        const { container } = render(
            <ul>
                <CheckListItem block={block} />
            </ul>
        );

        const checkboxes = screen.getAllByRole(
            "checkbox"
        ) as HTMLInputElement[];
        expect(checkboxes).toHaveLength(2);
        expect(checkboxes[0].checked).toBe(false);
        expect(checkboxes[1].checked).toBe(true);
        expect(container.textContent).toContain("Nested bullet");
    });

    it("renders empty checklist item without crashing", () => {
        const block: CheckListItemBlock = {
            id: "c5",
            type: "checkListItem",
            props: {
                textColor: "default",
                backgroundColor: "default",
                textAlignment: "left",
                checked: false,
            },
            content: [],
            children: [],
        };

        render(
            <ul>
                <CheckListItem block={block} />
            </ul>
        );

        expect(screen.getByRole("checkbox")).toBeTruthy();
    });
});
