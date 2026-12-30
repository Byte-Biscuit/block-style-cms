import { EmailOutlined, GitHub, LinkedIn, Telegram } from "@mui/icons-material";
import type React from "react";
import MediumIcon from "@/components/icons/medium";
import Link from "@/components/link";
import type { ContactInfo } from "@/types/system-config";

export interface SocialItem {
    key: string;
    label: string;
    href: string;
    external: boolean;
    icon: React.ReactNode;
}

function normalizeExternalUrl(raw: string, prefix?: string): string {
    const trimmed = raw.trim();
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (prefix) return `${prefix}${trimmed.replace(/^@/, "")}`;
    return `https://${trimmed}`;
}

export function buildSocialItems(
    contact?: ContactInfo,
    iconSize: number = 18
): SocialItem[] {
    if (!contact) return [];
    const items: SocialItem[] = [];

    if (contact.github?.trim()) {
        items.push({
            key: "github",
            label: "GitHub",
            href: normalizeExternalUrl(contact.github),
            external: true,
            icon: <GitHub sx={{ fontSize: iconSize }} />,
        });
    }
    if (contact.medium?.trim()) {
        items.push({
            key: "medium",
            label: "Medium",
            href: normalizeExternalUrl(contact.medium),
            external: true,
            icon: <MediumIcon />,
        });
    }
    if (contact.x?.trim()) {
        items.push({
            key: "x",
            label: "X",
            href: normalizeExternalUrl(contact.x, "https://x.com/"),
            external: true,
            icon: (
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    style={{ width: iconSize - 2, height: iconSize - 2 }}
                >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
            ),
        });
    }
    if (contact.linkedin?.trim()) {
        items.push({
            key: "linkedin",
            label: "LinkedIn",
            href: normalizeExternalUrl(contact.linkedin),
            external: true,
            icon: <LinkedIn sx={{ fontSize: iconSize }} />,
        });
    }
    if (contact.telegram?.trim()) {
        items.push({
            key: "telegram",
            label: "Telegram",
            href: normalizeExternalUrl(contact.telegram, "https://t.me/"),
            external: true,
            icon: <Telegram sx={{ fontSize: iconSize }} />,
        });
    }
    if (contact.email?.trim()) {
        items.push({
            key: "email",
            label: "Email",
            href: `mailto:${contact.email.trim()}`,
            external: false,
            icon: <EmailOutlined sx={{ fontSize: iconSize }} />,
        });
    }

    return items;
}

interface SocialLinksProps {
    contact?: ContactInfo;
    itemClassName?: string;
    iconSize?: number;
}

export function SocialLinks({
    contact,
    itemClassName = "",
    iconSize = 18,
}: SocialLinksProps) {
    const items = buildSocialItems(contact, iconSize);
    if (items.length === 0) return null;

    return (
        <>
            {items.map((item) => (
                <Link
                    key={item.key}
                    href={item.href}
                    aria-label={item.label}
                    title={item.label}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={itemClassName}
                >
                    {item.icon}
                </Link>
            ))}
        </>
    );
}
