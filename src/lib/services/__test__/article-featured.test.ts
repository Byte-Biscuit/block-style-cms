import { describe, expect, it, vi } from "vitest";
import type { ArticleMetadata } from "@/types/article";

const { articleService } = await import("../article-service");

function makeMeta(
    id: string,
    updatedAt: string,
    overrides: Partial<ArticleMetadata> = {}
): ArticleMetadata {
    return {
        id,
        slug: `article-${id}`,
        title: `Title ${id}`,
        summary: `Summary for article ${id}`,
        keywords: ["test"],
        tags: ["nextjs"],
        locale: "zh-CN",
        published: true,
        createdAt: new Date(updatedAt),
        updatedAt: new Date(updatedAt),
        ...overrides,
    };
}

describe("ArticleService.getFeaturedAndLatestByLocale", () => {
    it("returns empty result when no published articles exist", async () => {
        vi.spyOn(articleService, "getMetadataMap").mockResolvedValueOnce({
            "draft-only": [
                makeMeta("draft-1", "2026-12-01T00:00:00Z", {
                    published: false,
                }),
            ],
        });

        const result =
            await articleService.getFeaturedAndLatestByLocale("zh-CN");
        expect(result.featured).toBeNull();
        expect(result.articles).toEqual([]);
    });

    it("falls back to newest published article when none are featured", async () => {
        vi.spyOn(articleService, "getMetadataMap").mockResolvedValueOnce({
            "a-1": [makeMeta("1", "2026-12-01T00:00:00Z")],
            "a-2": [makeMeta("2", "2026-12-10T00:00:00Z")],
            "a-3": [makeMeta("3", "2026-12-05T00:00:00Z")],
        });

        const result =
            await articleService.getFeaturedAndLatestByLocale("zh-CN");
        expect(result.featured?.id).toBe("2");
        expect(result.articles.map((a) => a.id)).toEqual(["3", "1"]);
    });

    it("picks the newest featured article even when older than non-featured posts", async () => {
        vi.spyOn(articleService, "getMetadataMap").mockResolvedValueOnce({
            "a-1": [
                makeMeta("old-featured", "2026-11-01T00:00:00Z", {
                    featured: true,
                }),
            ],
            "a-2": [
                makeMeta("newer-featured", "2026-11-15T00:00:00Z", {
                    featured: true,
                }),
            ],
            "a-3": [makeMeta("latest-normal", "2026-12-20T00:00:00Z")],
            "a-4": [makeMeta("second-normal", "2026-12-10T00:00:00Z")],
        });

        const result =
            await articleService.getFeaturedAndLatestByLocale("zh-CN");
        expect(result.featured?.id).toBe("newer-featured");
        expect(result.articles.map((a) => a.id)).toEqual([
            "latest-normal",
            "second-normal",
            "old-featured",
        ]);
    });

    it("excludes featured article from list and respects locale/limit", async () => {
        vi.spyOn(articleService, "getMetadataMap").mockResolvedValueOnce({
            "a-1": [
                makeMeta("en-featured", "2026-12-25T00:00:00Z", {
                    locale: "en-US",
                    featured: true,
                }),
                makeMeta("zh-1", "2026-12-20T00:00:00Z"),
            ],
            "a-2": [makeMeta("zh-2", "2026-12-18T00:00:00Z")],
            "a-3": [makeMeta("zh-3", "2026-12-15T00:00:00Z")],
        });

        const result = await articleService.getFeaturedAndLatestByLocale(
            "zh-CN",
            1
        );
        expect(result.featured?.id).toBe("zh-1");
        expect(result.articles.map((a) => a.id)).toEqual(["zh-2"]);
    });
});
