import { z } from "zod";
import { localeMap, type TranslationFunction } from "@/i18n/config";

/** When keywords is empty, copy tags minus channel tags (`_TAG_`). Tags unchanged. */
export function keywordsFromTags(
    tags: string[] = [],
    keywords: string[] = []
): string[] {
    if (keywords.length > 0) return keywords;
    return tags
        .filter((t) => {
            const tag = t.trim();
            return (
                tag.length >= 2 && !(tag.startsWith("_") && tag.endsWith("_"))
            );
        })
        .slice(0, 20);
}

const localeCodesTmp = Object.values(localeMap).map(
    (locale) => locale.code
) as [string, ...string[]];

export function createSlugSchema(t: TranslationFunction) {
    return z
        .string()
        .min(10, t("admin.validation.article.slug.min", { min: 10 }))
        .max(100, t("admin.validation.article.slug.max", { max: 100 }))
        .regex(/^[a-z0-9-]+$/, t("admin.validation.article.slug.format"));
}

export function createArticleSchemas(t: TranslationFunction) {
    const articleIdSchema = z.uuid(t("admin.validation.article.id.format"));

    const slugSchema = createSlugSchema(t);

    const localeSchema = z.enum(
        localeCodesTmp,
        t("admin.validation.article.locale.invalid", {
            codes: localeCodesTmp.join(", "),
        })
    );

    const tagSchema = z
        .string()
        .min(1, t("admin.validation.article.tag.min", { min: 1 }))
        .max(50, t("admin.validation.article.tag.max", { max: 50 }))
        .trim();

    const keywordSchema = z
        .string()
        .min(2, t("admin.validation.article.keyword.min", { min: 2 }))
        .max(50, t("admin.validation.article.keyword.max", { max: 50 }))
        .trim();

    const titleSchema = z
        .string()
        .min(1, t("admin.validation.article.title.min", { min: 1 }))
        .max(200, t("admin.validation.article.title.max", { max: 200 }))
        .trim();

    const tagsSchema = z
        .array(tagSchema)
        .min(1, t("admin.validation.article.tags.min", { min: 1 }))
        .max(10, t("admin.validation.article.tags.max", { max: 10 }));

    const keywordsSchema = z
        .array(keywordSchema)
        .min(1, t("admin.validation.article.keywords.min", { min: 1 }))
        .max(20, t("admin.validation.article.keywords.max", { max: 20 }));

    const summarySchema = z
        .string()
        .min(10, t("admin.validation.article.summary.min", { min: 10 }))
        .max(500, t("admin.validation.article.summary.max", { max: 500 }))
        .trim();

    const contentSchema = z
        .array(z.any())
        .min(1, t("admin.validation.article.content.required"));

    const imageSchema = z
        .url(t("admin.validation.article.image.url"))
        .optional()
        .or(z.literal(""));

    const baseArticleSchema = z.object({
        id: articleIdSchema.optional(),
        slug: slugSchema,
        image: imageSchema,
        title: titleSchema,
        tags: tagsSchema,
        summary: summarySchema,
        keywords: keywordsSchema,
        content: contentSchema,
        locale: localeSchema,
        published: z.boolean().optional(),
        featured: z.boolean().optional(),
        readingTime: z.number().int().nonnegative().optional(),
    });

    // Draft schema: only title + slug required, other fields can be empty
    const draftArticleSchema = baseArticleSchema.extend({
        tags: z
            .array(tagSchema)
            .max(10, t("admin.validation.article.tags.max", { max: 10 })),
        keywords: z
            .array(keywordSchema)
            .max(20, t("admin.validation.article.keywords.max", { max: 20 })),
        summary: z
            .string()
            .max(500, t("admin.validation.article.summary.max", { max: 500 }))
            .trim(),
        content: z.array(z.any()),
    });

    const withKeywordsFromTags = <T extends z.ZodType>(schema: T) =>
        z.preprocess((data) => {
            if (!data || typeof data !== "object") return data;
            const d = data as Record<string, unknown>;
            return {
                ...d,
                keywords: keywordsFromTags(
                    (d.tags as string[]) ?? [],
                    (d.keywords as string[]) ?? []
                ),
            };
        }, schema);

    const articleObjectSchema = z.object({
        ...baseArticleSchema.shape,
        createdAt: z.coerce
            .date({
                message: t("admin.validation.article.createdAt.format"),
            })
            .optional(),
        updatedAt: z.coerce
            .date({
                message: t("admin.validation.article.updatedAt.format"),
            })
            .optional(),
    });
    const articleSchema = withKeywordsFromTags(articleObjectSchema);
    // Must include id when updating; content optional (omit = keep existing)
    const updateArticleSchema = withKeywordsFromTags(
        baseArticleSchema.extend({
            id: articleIdSchema,
            content: contentSchema.optional(),
        })
    );
    // Draft update: id required but other fields are loose
    const draftUpdateArticleSchema = withKeywordsFromTags(
        draftArticleSchema.extend({
            id: articleIdSchema,
            content: z.array(z.any()).optional(),
        })
    );
    // Omit content when only metadata is needed
    const articleMetadataSchema = withKeywordsFromTags(
        articleObjectSchema.omit({ content: true })
    );

    return {
        articleSchema,
        draftArticleSchema: withKeywordsFromTags(draftArticleSchema),
        updateArticleSchema,
        draftUpdateArticleSchema,
        articleMetadataSchema,
    };
}

export const articleQuerySchema = z.object({
    locale: z.enum(localeCodesTmp).optional().nullable().default(null),
    tag: z.string().optional().nullable().default(null),
    searchTerm: z.string().optional().nullable().default(null),
    published: z
        .enum(["published", "draft", "all"])
        .optional()
        .nullable()
        .default("all"),
    pageIndex: z.coerce.number().positive().optional().default(1),
    pageSize: z.coerce.number().positive().max(100).optional().default(10),
});

export type Article = z.infer<
    ReturnType<typeof createArticleSchemas>["articleSchema"]
>;
export type UpdateArticle = z.infer<
    ReturnType<typeof createArticleSchemas>["updateArticleSchema"]
>;
export type ArticleMetadata = z.infer<
    ReturnType<typeof createArticleSchemas>["articleMetadataSchema"]
>;
