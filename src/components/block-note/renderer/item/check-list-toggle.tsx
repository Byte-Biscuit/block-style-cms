"use client";

import type React from "react";
import { useState } from "react";

interface CheckListToggleProps {
    defaultChecked: boolean;
    content: React.ReactNode;
    children?: React.ReactNode;
}

/**
 * Client leaf for interactive local checklist toggling on the reading page.
 * Keeps `CheckListItem` and `ChildrenBlockRenderer` as Server Components.
 */
export const CheckListToggle: React.FC<CheckListToggleProps> = ({
    defaultChecked,
    content,
    children,
}) => {
    const [checked, setChecked] = useState(defaultChecked);

    return (
        <div className="flex items-start gap-2.5">
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => setChecked(e.target.checked)}
                aria-label="Checklist item"
                className="mt-1.5 h-4 w-4 shrink-0 cursor-pointer rounded border-gray-300 accent-primary-600 focus:ring-2 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-800"
            />
            <div className="min-w-0 flex-1">
                <div className={checked ? "opacity-80" : undefined}>
                    {content}
                </div>
                {children}
            </div>
        </div>
    );
};
