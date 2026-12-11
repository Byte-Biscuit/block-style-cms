import type React from "react";
import { resolveCodeLanguage } from "@/block-note/code-block-languages";
import type { LocalBlock as Block } from "@/block-note/schema";
import BulletListItem, {
    type BulletListItemBlock,
} from "./renderer/bullet-list-item";
import CheckListItem, {
    type CheckListItemBlock,
} from "./renderer/check-list-item";
import CodeBlock from "./renderer/code-block";
import Divider from "./renderer/divider";
import EnhancedAudio, {
    type EnhancedAudioBlockData,
} from "./renderer/enhanced-audio";
import EnhancedFile, {
    type EnhancedFileBlockData,
} from "./renderer/enhanced-file";
import EnhancedImage, {
    type EnhancedImageBlockData,
} from "./renderer/enhanced-image";
import EnhancedVideo, {
    type EnhancedVideoBlockData,
} from "./renderer/enhanced-video";
import Heading from "./renderer/heading";
import MathBlock, { type MathBlockData } from "./renderer/math-block";
import Mermaid, { type MermaidBlockData } from "./renderer/mermaid";
import NumberedListItem, {
    type NumberedListBlock,
} from "./renderer/numbered-list-item";
import Paragraph from "./renderer/paragraph";
import Quote from "./renderer/quote";
import SvgFigure, { type SvgBlockData } from "./renderer/svg-figure";
import TableRender from "./renderer/table";

// Bullet list style mapping: level 0 -> disc, 1 -> circle, 2 -> square
const BULLET_STYLES = [
    "list-disc",
    "list-[circle]",
    "list-[square]",
    "list-dash",
];

// Numbered list style mapping: level 0 -> decimal, 1 -> lower-alpha, 2 -> lower-roman
const NUMBER_STYLES = [
    "list-decimal",
    "list-decimal-paren",
    "list-[lower-alpha]",
    "list-[lower-roman]",
];

interface BlockRendererProps {
    block: Block;
    className?: string;
}

// ============================================================
// BlockRenderer - renderer for a single Block
// ============================================================

export const BlockRenderer: React.FC<BlockRendererProps> = ({
    block,
    className = "",
}) => {
    /**
     * It's recommended to use block.type for branching so TypeScript
     * can narrow the block's type automatically.
     */
    // paragraph
    if (block.type === "paragraph") {
        return (
            <Paragraph
                block={block}
                className={`${className} mb-4 leading-relaxed`}
            />
        );
    }
    // code block
    if (block.type === "codeBlock") {
        const { props, content } = block;
        const { language } = props as { language: string };
        const codes =
            content
                ?.map((item) => (item.type === "text" ? item.text : ""))
                .filter(Boolean) || [];
        if (codes.length === 0) return null;

        const lang = resolveCodeLanguage(language);
        return <CodeBlock language={lang} code={codes.join("")} />;
    }
    // enhanced-file
    if (block.type === "enhancedFile") {
        return (
            <EnhancedFile
                data={block as EnhancedFileBlockData}
                className={className || undefined}
            />
        );
    }
    // enhanced-image
    if (block.type === "enhancedImage") {
        return <EnhancedImage data={block as EnhancedImageBlockData} />;
    }
    // enhanced-video
    if (block.type === "enhancedVideo") {
        return <EnhancedVideo data={block as EnhancedVideoBlockData} />;
    }
    // enhanced-audio
    if (block.type === "enhancedAudio") {
        return <EnhancedAudio data={block as EnhancedAudioBlockData} />;
    }
    // mermaid
    if (block.type === "mermaid") {
        return <Mermaid data={block as MermaidBlockData} />;
    }
    // svg illustration
    if (block.type === "svg") {
        return <SvgFigure data={block as SvgBlockData} />;
    }
    // math block
    if (block.type === "mathBlock") {
        return (
            <MathBlock
                data={block as MathBlockData}
                className={className || undefined}
            />
        );
    }
    // quote
    if (block.type === "quote") {
        return <Quote block={block} className="mb-4 leading-relaxed!" />;
    }
    // divider
    if (block.type === "divider") {
        return <Divider block={block} className={className || undefined} />;
    }
    // table
    if (block.type === "table") {
        return <TableRender block={block} className={className || undefined} />;
    }
    // checklist item (single-block fallback outside BlockListRenderer)
    if (block.type === "checkListItem") {
        return (
            <ul className="mb-4 list-none space-y-2 pl-1">
                <CheckListItem
                    block={block}
                    className={className || undefined}
                />
            </ul>
        );
    }
    return null;
};

// ============================================================
// BlockListRenderer - renderer for a list of Blocks (handles list grouping and heading indexing)
// ============================================================

interface BlockListRendererProps {
    blocks: Block[];
    /** Starting heading index, used for TOC anchor generation */
    startHeadingIndex?: number;
    className?: string;
    level?: number;
}

/**
 * Render an array of Blocks, automatically handling:
 * - merging consecutive `bulletListItem` into a single `<ul>`
 * - merging consecutive `numberedListItem` into a single `<ol>`
 * - assigning sequential indices to `heading` blocks (used for TOC anchors)
 */
export const BlockListRenderer: React.FC<BlockListRendererProps> = ({
    blocks,
    className = "",
    startHeadingIndex = 2,
    level = 0,
}) => {
    if (!blocks || blocks.length === 0) return null;

    const result: React.ReactNode[] = [];
    type ActiveListGroup =
        | { kind: "bullet"; items: BulletListItemBlock[] }
        | { kind: "numbered"; items: NumberedListBlock[] }
        | { kind: "check"; items: CheckListItemBlock[] };
    let activeList: ActiveListGroup | null = null;
    let headingIndex = startHeadingIndex;

    // Dynamically compute styles for the current nesting level
    // Use modulo (%) to cycle styles after exceeding available entries to avoid array OOB
    const currentBulletClass = BULLET_STYLES[level % BULLET_STYLES.length];
    const currentNumberClass = NUMBER_STYLES[level % NUMBER_STYLES.length];

    const flushAllGroups = () => {
        if (!activeList) return;
        const firstId = activeList.items[0].id;
        if (activeList.kind === "bullet") {
            result.push(
                <ul
                    key={`bullet-group-${firstId}`}
                    className={`mb-4 space-y-2 pl-6 ${currentBulletClass}`}
                >
                    {activeList.items.map((item) => (
                        <BulletListItem
                            key={item.id}
                            block={item}
                            level={level}
                        />
                    ))}
                </ul>
            );
        } else if (activeList.kind === "numbered") {
            result.push(
                <ol
                    key={`numbered-group-${firstId}`}
                    className={`mb-4 space-y-2 pl-6 ${currentNumberClass}`}
                >
                    {activeList.items.map((item) => (
                        <NumberedListItem
                            key={item.id}
                            block={item}
                            level={level}
                        />
                    ))}
                </ol>
            );
        } else {
            result.push(
                <ul
                    key={`check-group-${firstId}`}
                    className="mb-4 list-none space-y-2 pl-1"
                >
                    {activeList.items.map((item) => (
                        <CheckListItem
                            key={item.id}
                            block={item}
                            level={level}
                        />
                    ))}
                </ul>
            );
        }
        activeList = null;
    };

    blocks.forEach((block) => {
        if (block.type === "bulletListItem") {
            if (activeList?.kind !== "bullet") {
                flushAllGroups();
                activeList = { kind: "bullet", items: [] };
            }
            activeList.items.push(block);
        } else if (block.type === "numberedListItem") {
            if (activeList?.kind !== "numbered") {
                flushAllGroups();
                activeList = { kind: "numbered", items: [] };
            }
            activeList.items.push(block);
        } else if (block.type === "checkListItem") {
            if (activeList?.kind !== "check") {
                flushAllGroups();
                activeList = { kind: "check", items: [] };
            }
            activeList.items.push(block);
        } else {
            flushAllGroups();
            /**
             * ⚠️ SPECIAL CASE: Heading blocks
             *
             * Why not use UniversalBlockRenderer for headings?
             * - Headings require a sequential index for unique ID generation
             * - The index is used to create anchor links for TOC navigation
             * - UniversalBlockRenderer doesn't maintain state across blocks
             *
             * Solution:
             * - Render Heading component directly with headingIndex prop
             * - Increment headingIndex after each heading
             * - This ensures: heading-0-title, heading-1-intro, heading-2-conclusion, etc.
             */
            if (block.type === "heading") {
                // Headings need an index for TOC anchors
                result.push(
                    <Heading
                        key={block.id}
                        data={block}
                        index={headingIndex++}
                    />
                );
            } else {
                result.push(
                    <BlockRenderer
                        key={block.id}
                        block={block}
                        className={className}
                    />
                );
            }
        }
    });
    // Flush any remaining list items
    flushAllGroups();
    return <>{result}</>;
};

interface ChildrenBlockRendererProps {
    blocks: Block[];
    className?: string;
    level?: number;
}

export const ChildrenBlockRenderer: React.FC<ChildrenBlockRendererProps> = ({
    blocks,
    className = "",
    level = 0,
}) => {
    if (!blocks || blocks.length === 0) return null;
    return (
        <div className={`mt-1 ml-2 w-full ${className}`}>
            <BlockListRenderer
                blocks={blocks}
                className={className}
                level={level + 1}
            />
        </div>
    );
};
