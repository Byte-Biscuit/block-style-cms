"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import Link from "@/components/link";

interface ChannelNavLinkProps {
    href: string;
    label: string;
}

export default function ChannelNavLink({ href, label }: ChannelNavLinkProps) {
    const pathname = usePathname() || "";
    const [hovered, setHovered] = useState(false);
    const isActive = pathname === href || pathname.startsWith(`${href}/`);
    const highlighted = isActive || hovered;

    return (
        <Link
            href={href}
            aria-current={isActive ? "page" : undefined}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            className={`relative inline-flex items-center whitespace-nowrap px-1 py-1.5 font-medium text-[15px] leading-none transition-colors duration-200 ${
                highlighted
                    ? "text-editorial-accent dark:text-editorial-accent-dark"
                    : "text-zinc-700 dark:text-zinc-300"
            } ${isActive ? "font-semibold" : ""}`}
        >
            <span>{label}</span>
            <span
                aria-hidden="true"
                className={`pointer-events-none absolute right-1 bottom-0 left-1 h-[2px] origin-left rounded-full bg-linear-to-r from-editorial-accent to-[#e58b67] transition-transform duration-200 ease-out dark:from-editorial-accent-dark dark:to-[#f0a384] ${
                    highlighted ? "scale-x-100" : "scale-x-0"
                }`}
            />
        </Link>
    );
}
