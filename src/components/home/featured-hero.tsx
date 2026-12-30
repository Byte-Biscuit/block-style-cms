import { SocialLinks } from "@/components/contact/social-links";
import CoverFrame from "@/components/home/cover-frame";
import Link from "@/components/link";
import { formatDateI18n } from "@/i18n/util";
import { tagService } from "@/lib/services/tag-service";
import type { ArticleMetadata } from "@/types/article";
import type { ContactInfo } from "@/types/system-config";

interface FeaturedHeroProps {
    article: ArticleMetadata;
    locale: string;
    contact?: ContactInfo;
    labels: {
        featuredBadge: string;
        aboutEyebrow: string;
        siteTitle: string;
        siteSubtitle: string;
        siteDescription: string;
        readingTime?: string;
    };
}

export default function FeaturedHero({
    article,
    locale,
    contact,
    labels,
}: FeaturedHeroProps) {
    const visibleTags = (article.tags ?? [])
        .map((tag) => tag.trim())
        .filter((tag) => tag && !tagService.isChannelTag(tag))
        .slice(0, 2);

    const displayDate = article.updatedAt || article.createdAt;

    return (
        <section
            aria-label={labels.featuredBadge}
            className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,2.15fr)_minmax(0,1fr)]"
        >
            {/* Left: Compact Horizontal Featured Article Spotlight */}
            <Link
                href={`/${locale}/articles/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-[20px] border border-editorial-border bg-editorial-surface transition-colors duration-200 hover:border-editorial-border-strong md:flex-row dark:border-editorial-border-dark dark:bg-editorial-surface-dark dark:hover:border-zinc-600"
            >
                <CoverFrame
                    image={article.image}
                    title={article.title}
                    slug={article.slug}
                    width="720"
                    height="405"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 52vw, 38vw"
                    priority
                    className="aspect-video w-full shrink-0 border-editorial-border border-b md:w-[52%] md:self-center md:border-r md:border-b-0 lg:w-[56%] dark:border-editorial-border-dark"
                />

                <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-6">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-full bg-editorial-accent-soft px-2.5 py-0.5 font-mono font-semibold text-[11px] text-editorial-accent uppercase tracking-wider dark:bg-editorial-accent-soft-dark dark:text-editorial-accent-dark">
                            {labels.featuredBadge}
                        </span>
                        {visibleTags.map((tag) => (
                            <span
                                key={tag}
                                className="font-medium font-mono text-[11px] text-zinc-500 uppercase tracking-wider dark:text-zinc-400"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <h1 className="mb-2.5 line-clamp-3 pb-1 font-bold text-[clamp(1.25rem,1.8vw,1.6rem)] text-zinc-900 leading-[1.35] tracking-[-0.02em] transition-colors duration-200 group-hover:text-editorial-accent dark:text-zinc-100 dark:group-hover:text-editorial-accent-dark">
                        <span className="editorial-underline-animate">
                            {article.title}
                        </span>
                    </h1>

                    {article.summary && (
                        <p className="mb-4 line-clamp-3 text-sm text-zinc-600 leading-[1.65] dark:text-zinc-400">
                            {article.summary}
                        </p>
                    )}

                    <div className="mt-auto flex items-center justify-between gap-4 border-editorial-border border-t pt-3.5 font-mono text-xs text-zinc-500 tabular-nums dark:border-editorial-border-dark dark:text-zinc-400">
                        {displayDate ? (
                            <time
                                dateTime={new Date(displayDate).toISOString()}
                            >
                                {formatDateI18n(displayDate, locale)}
                            </time>
                        ) : (
                            <span />
                        )}
                        {labels.readingTime && (
                            <span className="shrink-0">
                                {labels.readingTime}
                            </span>
                        )}
                    </div>
                </div>
            </Link>

            {/* Right: Compact Site Introduction Panel (i18n identity copy only) */}
            <aside className="flex flex-col justify-center rounded-[20px] border border-editorial-border bg-editorial-surface p-6 sm:p-7 dark:border-editorial-border-dark dark:bg-editorial-surface-dark">
                <p className="mb-3 font-medium font-mono text-[11px] text-zinc-500 uppercase tracking-[0.08em] dark:text-zinc-400">
                    {labels.aboutEyebrow}
                </p>

                <h2 className="font-bold text-xl text-zinc-900 leading-tight tracking-[-0.02em] sm:text-2xl dark:text-zinc-100">
                    {labels.siteTitle}
                </h2>

                <div
                    aria-hidden="true"
                    className="my-4 h-[2px] w-8 bg-editorial-accent dark:bg-editorial-accent-dark"
                />

                <p className="mb-2 font-medium text-sm text-zinc-800 leading-relaxed dark:text-zinc-200">
                    {labels.siteSubtitle}
                </p>

                <p className="text-sm text-zinc-600 leading-[1.65] dark:text-zinc-400">
                    {labels.siteDescription}
                </p>

                {contact &&
                    Object.values(contact).some((v) =>
                        Boolean(v && String(v).trim())
                    ) && (
                        <div className="mt-5 flex flex-wrap items-center gap-2 border-editorial-border border-t pt-4 empty:hidden dark:border-editorial-border-dark">
                            <SocialLinks
                                contact={contact}
                                iconSize={18}
                                itemClassName="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-editorial-border bg-editorial-subtle text-zinc-600 transition-colors duration-200 hover:border-editorial-accent/40 hover:bg-editorial-accent-soft hover:text-editorial-accent dark:border-editorial-border-dark dark:bg-editorial-subtle-dark dark:text-zinc-300 dark:hover:border-editorial-accent-dark/40 dark:hover:bg-editorial-accent-soft-dark dark:hover:text-editorial-accent-dark"
                            />
                        </div>
                    )}
            </aside>
        </section>
    );
}
