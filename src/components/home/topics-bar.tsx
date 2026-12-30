import Link from "@/components/link";

interface TopicItem {
    tag: string;
    count: number;
}

interface TopicsBarProps {
    topics: TopicItem[];
    locale: string;
    labels: {
        title: string;
        allTags: string;
        allTagsShort: string;
    };
}

function ArrowRightIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        >
            <path
                d="M3 8h9.5M9 4.5 12.5 8 9 11.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export default function TopicsBar({ topics, locale, labels }: TopicsBarProps) {
    if (!topics.length) {
        return null;
    }

    return (
        <nav
            aria-label={labels.title}
            className="flex flex-col gap-3 border-editorial-border border-y py-4 sm:flex-row sm:items-center sm:gap-5 dark:border-editorial-border-dark"
        >
            <div className="flex w-full items-center justify-between sm:w-auto sm:shrink-0 sm:justify-start">
                <span className="shrink-0 whitespace-nowrap font-medium text-xs text-zinc-500 tracking-wide dark:text-zinc-400">
                    {labels.title}
                </span>
                <Link
                    href={`/${locale}/tags`}
                    className="group inline-flex shrink-0 items-center gap-1 whitespace-nowrap font-medium text-editorial-accent text-xs leading-none transition-colors hover:text-editorial-accent-hover sm:hidden dark:text-editorial-accent-dark"
                >
                    <span>{labels.allTagsShort}</span>
                    <ArrowRightIcon />
                </Link>
            </div>

            <div className="relative min-w-0 flex-1">
                <div className="flex flex-nowrap items-center gap-2.5 overflow-x-auto pr-8 [scrollbar-width:none] sm:gap-3 [&::-webkit-scrollbar]:hidden">
                    {topics.map(({ tag, count }) => (
                        <Link
                            key={tag}
                            href={`/${locale}/tags/${encodeURIComponent(tag)}`}
                            className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-editorial-border bg-editorial-subtle px-3.5 py-1.5 font-mono text-xs transition-colors duration-200 hover:border-editorial-accent/40 hover:bg-editorial-accent-soft hover:text-editorial-accent sm:min-h-[32px] dark:border-editorial-border-dark dark:bg-editorial-subtle-dark dark:hover:border-editorial-accent-dark/40 dark:hover:bg-editorial-accent-soft-dark dark:hover:text-editorial-accent-dark"
                        >
                            <span className="font-medium text-zinc-800 uppercase tracking-wide dark:text-zinc-200">
                                {tag}
                            </span>
                            <span className="text-[11px] text-zinc-500 tabular-nums dark:text-zinc-400">
                                {count}
                            </span>
                        </Link>
                    ))}
                </div>
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-editorial-canvas to-transparent dark:from-editorial-canvas-dark"
                />
            </div>

            <Link
                href={`/${locale}/tags`}
                className="group hidden shrink-0 items-center gap-1 whitespace-nowrap font-medium text-editorial-accent text-xs leading-none transition-colors hover:text-editorial-accent-hover sm:inline-flex dark:text-editorial-accent-dark"
            >
                <span>{labels.allTags}</span>
                <ArrowRightIcon />
            </Link>
        </nav>
    );
}
