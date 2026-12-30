import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { LanguageToggle } from "@/components/language-toggle";
import ChannelNav from "@/components/layout/channel-nav";
import MoreMenu from "@/components/layout/more-menu";
import SmallScreenNavButton from "@/components/layout/small-screen-nav";
import Link from "@/components/link";
import ManageIconButton from "@/components/manage";
import SearchIconButton from "@/components/search";
import { ThemeToggle } from "@/components/theme-toggle";
import { systemConfigService } from "@/lib/services/system-config-service";

const Header = async () => {
    const t = await getTranslations("web");
    const locale = await getLocale();
    const channels = await systemConfigService.getChannels();
    const config = await systemConfigService.readConfig();

    const algoliaConfig = config?.services.algolia.enabled
        ? {
              appId: config.services.algolia.appId || "",
              searchKey: config.services.algolia.searchKey || "",
              indexName: config.services.algolia.indexName || "articles",
          }
        : undefined;

    const contact = config?.siteInfo.contact;
    const githubUrl = contact?.github;
    const mediumUrl = contact?.medium;

    return (
        <header className="w-full border-editorial-border border-b dark:border-editorial-border-dark">
            <div className="mx-auto grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-2 px-4 py-3.5 xl:max-w-7xl">
                {/* Col-1: Logo + Title */}
                <Link
                    href={`/${locale}`}
                    aria-label={t("title")}
                    className="flex shrink-0 items-center gap-2"
                >
                    <Image
                        src="/api/logo"
                        alt={t("title")}
                        width={32}
                        height={32}
                        className="h-8 w-8"
                        priority
                    />
                    <span className="hidden font-semibold text-gray-900 text-xl leading-none sm:inline-block lg:text-2xl dark:text-white">
                        {t("title")}
                    </span>
                </Link>

                {/* Col-2: Channel Nav (sm+: centered list / sm-: hamburger menu) */}
                <div className="flex min-w-0 items-center justify-start overflow-hidden sm:justify-center">
                    <ChannelNav maxVisibleItems={8} />
                    <SmallScreenNavButton channels={channels} />
                </div>

                {/* Col-3: Tool icons (right-aligned) */}
                <div className="flex shrink-0 items-center gap-x-1">
                    {/* Always visible */}
                    <SearchIconButton algoliaConfig={algoliaConfig} />
                    <ThemeToggle />
                    <LanguageToggle />
                    {/* Inline on sm+ */}
                    <div className="hidden items-center gap-x-1 sm:flex">
                        <ManageIconButton />
                    </div>
                    {/* Collapsed into More menu on sm- */}
                    <div className="flex sm:hidden">
                        <MoreMenu
                            githubUrl={githubUrl}
                            mediumUrl={mediumUrl}
                            manageHref={`/${locale}/m`}
                            manageLabel={t("manage")}
                        />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
