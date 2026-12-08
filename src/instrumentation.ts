import type { Instrumentation } from "next";

export async function register() {
    if (process.env.NEXT_RUNTIME === "nodejs") {
        // Check required environment variables
        if (!process.env.CMS_DATA_PATH) {
            console.error(
                "❌ Missing required environment variable: CMS_DATA_PATH"
            );
            console.error(
                "Please set in .env.local file: CMS_DATA_PATH=your_data_path"
            );
            process.exit(1);
        }

        // Dynamically import fs module, only used in server-side environment
        const fs = await import("node:fs/promises");
        const {
            ARTICLE_DIR,
            META_DIR,
            IMAGE_DIR,
            VIDEO_DIR,
            VIDEO_THUMBNAIL_DIR,
            AUDIO_DIR,
            FILE_DIR,
            COMMENT_DIR,
            SUGGESTION_DIR,
        } = await import("@/settings");

        await fs.mkdir(ARTICLE_DIR, { recursive: true });
        await fs.mkdir(META_DIR, { recursive: true });
        await fs.mkdir(IMAGE_DIR, { recursive: true });
        await fs.mkdir(VIDEO_DIR, { recursive: true });
        await fs.mkdir(VIDEO_THUMBNAIL_DIR, { recursive: true });
        await fs.mkdir(AUDIO_DIR, { recursive: true });
        await fs.mkdir(FILE_DIR, { recursive: true });
        await fs.mkdir(COMMENT_DIR, { recursive: true });
        await fs.mkdir(SUGGESTION_DIR, { recursive: true });
        console.log("✅ Directories initialized");
    }
}

/**
 * Official Next.js server request error hook (App/Pages Router, Route Handlers,
 * Server Actions, Proxy). Use this instead of raw `process.on` for request-scoped errors.
 */
export const onRequestError: Instrumentation.onRequestError = async (
    err,
    request,
    context
) => {
    const message = err instanceof Error ? err.message : String(err);
    const digest =
        typeof err === "object" && err !== null && "digest" in err
            ? String((err as { digest?: unknown }).digest)
            : undefined;

    console.error("[onRequestError]", {
        method: request.method,
        path: request.path,
        routerKind: context.routerKind,
        routePath: context.routePath,
        routeType: context.routeType,
        message,
        ...(digest ? { digest } : {}),
    });
};
