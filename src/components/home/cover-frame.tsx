import Image from "next/image";
import { ImageService } from "@/lib/services/image-service";

interface CoverFrameProps {
    image?: string;
    title: string;
    slug: string;
    width: string;
    height: string;
    sizes: string;
    priority?: boolean;
    className?: string;
}

const GEOMETRIC_VARIANTS = ["square", "circle", "split"] as const;

export default function CoverFrame({
    image,
    title,
    slug,
    width,
    height,
    sizes,
    priority = false,
    className = "",
}: CoverFrameProps) {
    const optimizedUrl =
        ImageService.optimizeImageFromUrl(image || null, {
            width,
            height,
            fit: "contain",
        }) || null;

    if (optimizedUrl) {
        return (
            <div
                className={`relative overflow-hidden bg-editorial-subtle dark:bg-editorial-subtle-dark ${className}`}
            >
                <Image
                    src={optimizedUrl}
                    alt={title}
                    fill
                    sizes={sizes}
                    priority={priority}
                    loading={priority ? undefined : "lazy"}
                    className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
            </div>
        );
    }

    // Calm editorial dot-matrix fallback — no loud gradients or overlaid text
    const variantIndex =
        Math.abs(
            slug.split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0)
        ) % GEOMETRIC_VARIANTS.length;
    const variant = GEOMETRIC_VARIANTS[variantIndex];

    return (
        <div
            aria-hidden="true"
            className={`editorial-dot-pattern relative flex items-center justify-center overflow-hidden ${className}`}
        >
            {/* Quiet terracotta corner dot mark */}
            <span className="absolute top-3.5 right-3.5 h-2 w-2 rounded-full bg-editorial-accent dark:bg-editorial-accent-dark" />

            {variant === "square" && (
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-editorial-border-strong/70 transition-transform duration-500 ease-out group-hover:scale-105 dark:border-editorial-border-dark">
                    <div className="h-7 w-7 rotate-12 rounded-md border border-editorial-border-strong/80 bg-editorial-surface/60 dark:border-editorial-border-dark dark:bg-editorial-surface-dark/60" />
                </div>
            )}

            {variant === "circle" && (
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-editorial-border-strong/70 transition-transform duration-500 ease-out group-hover:scale-105 dark:border-editorial-border-dark">
                    <div className="h-6 w-6 rounded-full border border-editorial-accent/50 bg-editorial-accent-soft/80 dark:border-editorial-accent-dark/50 dark:bg-editorial-accent-soft-dark/80" />
                </div>
            )}

            {variant === "split" && (
                <div className="flex items-center gap-2.5 transition-transform duration-500 ease-out group-hover:scale-105">
                    <span className="h-5 w-5 rounded-full border border-editorial-border-strong/80 dark:border-editorial-border-dark" />
                    <span className="h-px w-6 bg-editorial-border-strong dark:bg-editorial-border-dark" />
                    <span className="h-4 w-4 rounded-sm bg-editorial-accent/80 dark:bg-editorial-accent-dark/80" />
                </div>
            )}
        </div>
    );
}
