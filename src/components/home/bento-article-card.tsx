import CoverFrame from "@/components/home/cover-frame";
import Link from "@/components/link";
import { formatDateI18n } from "@/i18n/util";
import { tagService } from "@/lib/services/tag-service";
import type { ArticleMetadata } from "@/types/article";

interface BentoArticleCardProps {
    article: ArticleMetadata;
    locale: string;
    readingTimeLabel?: string;
    variant?: "lead" | "standard";
    className?: string;
}

export default function BentoArticleCard({
    article,
    locale,
    readingTimeLabel,
    variant = "standard",
    className = "",
}: BentoArticleCardProps) {
    const visibleTags = (article.tags ?? [])
        .map((tag) => tag.trim())
        .filter((tag) => tag && !tagService.isChannelTag(tag))
        .slice(0, 2);

    const displayDate = article.updatedAt || article.createdAt;
    const isLead = variant === "lead";

    return (
        <Link
            href={`/${locale}/articles/${article.slug}`}
            className={`group flex flex-col overflow-hidden rounded-[16px] border border-editorial-border bg-editorial-surface transition-colors duration-200 hover:border-editorial-border-strong dark:border-editorial-border-dark dark:bg-editorial-surface-dark dark:hover:border-zinc-600 ${className}`}
        >
            <CoverFrame
                image={article.image}
                title={article.title}
                slug={article.slug}
                width={isLead ? "800" : "640"}
                height={isLead ? "450" : "360"}
                sizes={
                    isLead
                        ? "(max-width: 768px) 100vw, 50vw"
                        : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                }
                className="aspect-video w-full shrink-0 border-editorial-border border-b dark:border-editorial-border-dark"
            />

            <div
                className={`flex min-w-0 flex-1 flex-col ${
                    isLead ? "p-5 lg:p-6" : "p-5"
                }`}
            >
                {visibleTags.length > 0 && (
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                        {visibleTags.map((tag, index) => (
                            <span
                                key={tag}
                                className="inline-flex items-center gap-2 font-medium font-mono text-[11px] text-zinc-500 uppercase tracking-wider dark:text-zinc-400"
                            >
                                {index > 0 && (
                                    <span
                                        aria-hidden="true"
                                        className="text-zinc-300 dark:text-zinc-600"
                                    >
                                        ·
                                    </span>
                                )}
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                <h3
                    className={`mb-2.5 line-clamp-2 pb-1 font-semibold text-zinc-900 transition-colors duration-200 group-hover:text-editorial-accent dark:text-zinc-100 dark:group-hover:text-editorial-accent-dark ${
                        isLead
                            ? "text-xl leading-[1.4] tracking-[-0.015em] lg:text-[1.375rem]"
                            : "text-[1.0625rem] leading-[1.5] tracking-[-0.01em]"
                    }`}
                >
                    <span className="editorial-underline-animate">
                        {article.title}
                    </span>
                </h3>

                {article.summary && (
                    <p
                        className={`mb-5 text-sm text-zinc-600 leading-[1.7] dark:text-zinc-400 ${
                            isLead ? "line-clamp-2" : "line-clamp-2"
                        }`}
                    >
                        {article.summary}
                    </p>
                )}

                <div className="mt-auto flex items-center justify-between gap-3 border-editorial-border border-t pt-3.5 font-mono text-xs text-zinc-500 tabular-nums dark:border-editorial-border-dark dark:text-zinc-400">
                    {displayDate ? (
                        <time dateTime={new Date(displayDate).toISOString()}>
                            {formatDateI18n(displayDate, locale)}
                        </time>
                    ) : (
                        <span />
                    )}
                    {readingTimeLabel && (
                        <span className="shrink-0">{readingTimeLabel}</span>
                    )}
                </div>
            </div>
        </Link>
    );
}
