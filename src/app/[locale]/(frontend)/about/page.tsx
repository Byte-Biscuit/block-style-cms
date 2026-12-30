import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import ArticleNotFound from "@/app/[locale]/(frontend)/articles/[slug]/article-not-found";
import { type Locale, locales } from "@/i18n/config";
import { systemConfigService } from "@/lib/services/system-config-service";
import { tagService } from "@/lib/services/tag-service";
import type { ArticleMetadata } from "@/types/article";

const ABOUT_TAG = "_ABOUT_";

export const dynamic = "force-dynamic";

function pickLatestArticle(
    articles: ArticleMetadata[]
): ArticleMetadata | undefined {
    if (articles.length === 0) return undefined;
    return [...articles].sort((a, b) => {
        const dateA = new Date(a.updatedAt || a.createdAt || 0).getTime();
        const dateB = new Date(b.updatedAt || b.createdAt || 0).getTime();
        return dateB - dateA;
    })[0];
}

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations("web");
    const title = t("channel.about.title", { defaultValue: "about" });
    const description = t("channel.about.description", { defaultValue: "" });

    return {
        title,
        description: description || undefined,
    };
}

export default async function AboutPage({
    params,
}: {
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    const articles = await tagService.getArticlesByTag(
        ABOUT_TAG,
        locale as Locale,
        true
    );
    const latest = pickLatestArticle(articles);

    if (latest) {
        redirect(`/${locale}/articles/${latest.slug}`);
    }

    const otherLocales = locales.filter((l) => l !== locale);
    const [otherResults, systemConfig] = await Promise.all([
        Promise.all(
            otherLocales.map((otherLocale) =>
                tagService.getArticlesByTag(ABOUT_TAG, otherLocale, true)
            )
        ),
        systemConfigService.readConfig(),
    ]);

    const availableLanguages = otherResults
        .map((list) => pickLatestArticle(list))
        .filter((article): article is ArticleMetadata => Boolean(article));

    return (
        <ArticleNotFound
            slug="about"
            currentLocale={locale}
            email={systemConfig?.siteInfo.contact.email || ""}
            availableLanguages={availableLanguages}
        />
    );
}
