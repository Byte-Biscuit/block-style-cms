import { getLocale, getTranslations } from "next-intl/server";
import { systemConfigService } from "@/lib/services/system-config-service";
import type { ChannelItem } from "@/types/system-config";
import ChannelDropdown from "./channel-dropdown";
import ChannelNavLink from "./channel-nav-link";

interface ChannelNavProps {
    maxVisibleItems?: number; // 最多显示几个，超出则折叠
}

export default async function ChannelNav({
    maxVisibleItems = 5,
}: ChannelNavProps) {
    const t = await getTranslations("web");
    const locale = await getLocale();
    const channels = await systemConfigService.getChannels();

    // 如果 channel 数量超过限制，分为可见和折叠两部分
    const visibleChannels = channels.slice(0, maxVisibleItems);
    const hiddenChannels = channels.slice(maxVisibleItems);

    const getChannelHref = (channel: ChannelItem): string => {
        if (channel.type === "page") {
            return `/${locale}${channel.href!}`;
        }
        // type === 'tag'
        return `/${locale}/channel/${channel.id}`;
    };

    return (
        <nav
            aria-label={t("channel.title")}
            className="hidden items-center justify-center gap-x-3 py-1 leading-5 sm:flex lg:gap-x-4"
        >
            {/* 直接显示的 channels */}
            {visibleChannels.map((channel, index) => (
                <div
                    key={`nav-${channel.id}`}
                    className="inline-flex items-center gap-x-3 lg:gap-x-4"
                >
                    {index > 0 && (
                        <span
                            aria-hidden="true"
                            className="h-1 w-1 shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-600"
                        />
                    )}
                    <ChannelNavLink
                        href={getChannelHref(channel)}
                        label={t(`channel.${channel.id}.title`)}
                    />
                </div>
            ))}

            {/* 折叠的 channels */}
            {hiddenChannels.length > 0 && (
                <div className="inline-flex items-center gap-x-3 lg:gap-x-4">
                    {visibleChannels.length > 0 && (
                        <span
                            aria-hidden="true"
                            className="h-1 w-1 shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-600"
                        />
                    )}
                    <ChannelDropdown channels={hiddenChannels} />
                </div>
            )}
        </nav>
    );
}
