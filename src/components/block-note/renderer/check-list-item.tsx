import type React from "react";
import type { LocalBlock as Block } from "@/block-note/schema";
import { getBlockClasses } from "@/lib/style-classes";
import { ChildrenBlockRenderer } from "../universal-block-renderer";
import { CheckListToggle } from "./item/check-list-toggle";
import Content from "./item/content";

export type CheckListItemBlock = Extract<Block, { type: "checkListItem" }>;

/**
 * Renders a BlockNote `checkListItem` block with styled inline content
 * and recursively rendered child blocks.
 */
export const CheckListItem: React.FC<{
    block: CheckListItemBlock;
    className?: string;
    level?: number;
}> = ({ block, className, level = 0 }) => {
    const { props, content, children } = block;
    const classes = getBlockClasses(
        props,
        "wrap-break-word leading-relaxed",
        className
    );
    const defaultChecked = Boolean(props?.checked);

    return (
        <li className={classes} data-checked={defaultChecked}>
            <CheckListToggle
                defaultChecked={defaultChecked}
                content={<Content items={content} />}
            >
                <ChildrenBlockRenderer blocks={children || []} level={level} />
            </CheckListToggle>
        </li>
    );
};

export default CheckListItem;
