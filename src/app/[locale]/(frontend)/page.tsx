import { getLocale, getTranslations } from "next-intl/server";
import BentoArticleCard from "@/components/home/bento-article-card";
import FeaturedHero from "@/components/home/featured-hero";
import TopicsBar from "@/components/home/topics-bar";
import type { Locale } from "@/i18n/config";
import { articleService } from "@/lib/services/article-service";
import { systemConfigService } from "@/lib/services/system-config-service";
import { tagService } from "@/lib/services/tag-service";

const MAX_TOPICS = 10;

export default async function Home() {
    const locale = await getLocale();
    const [tWeb, tHome, { featured, articles }, tagStats, systemConfig] =
        await Promise.all([
            getTranslations("web"),
            getTranslations("web.home"),
            articleService.getFeaturedAndLatestByLocale(locale, 11),
            tagService.getTagStatistics(locale as Locale, true),
            systemConfigService.readConfig(),
        ]);

    const formatReadingTime = (minutes?: number) =>
        minutes && minutes > 0 ? tHome("readingTime", { minutes }) : undefined;

    if (!featured) {
        return (
            <div
                data-home-shell=""
                className="flex min-h-[420px] items-center justify-center py-12"
            >
                <div className="max-w-md rounded-[20px] border border-editorial-border bg-editorial-surface px-8 py-12 text-center dark:border-editorial-border-dark dark:bg-editorial-surface-dark">
                    <div
                        aria-hidden="true"
                        className="mx-auto mb-5 h-[2px] w-8 bg-editorial-accent dark:bg-editorial-accent-dark"
                    />
                    <h2 className="mb-2 font-semibold text-xl text-zinc-900 tracking-tight dark:text-zinc-100">
                        {tHome("emptyTitle")}
                    </h2>
                    <p className="text-sm text-zinc-600 leading-relaxed dark:text-zinc-400">
                        {tHome("emptyDescription")}
                    </p>
                </div>
            </div>
        );
    }

    const topics = tagStats
        .filter(({ tag }) => !tagService.isChannelTag(tag))
        .slice(0, MAX_TOPICS)
        .map(({ tag, count }) => ({ tag, count }));

    const leadArticles = articles.slice(0, 2);
    const gridArticles = articles.slice(2);

    return (
        <div
            data-home-shell=""
            className="space-y-10 py-4 sm:py-6 lg:space-y-12"
        >
            {/* Top asymmetric hero: Featured spotlight + Site description */}
            <FeaturedHero
                article={featured}
                locale={locale}
                contact={systemConfig?.siteInfo.contact}
                labels={{
                    featuredBadge: tHome("featuredBadge"),
                    aboutEyebrow: tHome("aboutEyebrow"),
                    siteTitle: tWeb("title"),
                    siteSubtitle: tWeb("subtitle"),
                    siteDescription: tWeb("description"),
                    readingTime: formatReadingTime(featured.readingTime),
                }}
            />

            {/* Topic / tag exploration bar (links to existing /tags routes) */}
            <TopicsBar
                topics={topics}
                locale={locale}
                labels={{
                    title: tHome("topicsTitle"),
                    allTags: tHome("allTags"),
                    allTagsShort: tHome("allTagsShort"),
                }}
            />

            {/* Latest articles: 2-column lead row + 3-column grid (excluding featured article) */}
            {articles.length > 0 && (
                <section aria-labelledby="latest-articles-heading">
                    <div className="mb-6 flex items-baseline justify-between gap-4 border-editorial-border border-b pb-3 dark:border-editorial-border-dark">
                        <h2
                            id="latest-articles-heading"
                            className="font-bold text-xl text-zinc-900 tracking-[-0.02em] sm:text-2xl dark:text-zinc-100"
                        >
                            {tHome("title")}
                        </h2>
                    </div>

                    <div className="space-y-6">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            {leadArticles.map((article) => (
                                <BentoArticleCard
                                    key={article.id}
                                    article={article}
                                    locale={locale}
                                    readingTimeLabel={formatReadingTime(
                                        article.readingTime
                                    )}
                                    variant="lead"
                                />
                            ))}
                        </div>

                        {gridArticles.length > 0 && (
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                {gridArticles.map((article) => (
                                    <BentoArticleCard
                                        key={article.id}
                                        article={article}
                                        locale={locale}
                                        readingTimeLabel={formatReadingTime(
                                            article.readingTime
                                        )}
                                        variant="standard"
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </section>
            )}
        </div>
    );
}
