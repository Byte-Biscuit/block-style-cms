export default function HomeSkeleton() {
    return (
        <div
            data-home-shell=""
            className="animate-pulse space-y-10 py-4 sm:py-6"
        >
            {/* Hero 2-column split skeleton */}
            <section className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,2.15fr)_minmax(0,1fr)]">
                <div className="flex flex-col overflow-hidden rounded-[20px] border border-editorial-border bg-editorial-surface md:flex-row dark:border-editorial-border-dark dark:bg-editorial-surface-dark">
                    <div className="aspect-video w-full shrink-0 bg-editorial-subtle md:w-[52%] md:self-center lg:w-[56%] dark:bg-editorial-subtle-dark" />
                    <div className="flex flex-1 flex-col space-y-3 p-5 sm:p-6">
                        <div className="flex gap-2">
                            <div className="h-5 w-16 rounded-full bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                            <div className="h-5 w-14 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                        </div>
                        <div className="space-y-2">
                            <div className="h-6 w-11/12 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                            <div className="h-6 w-3/4 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                        </div>
                        <div className="space-y-2">
                            <div className="h-4 w-full rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                            <div className="h-4 w-2/3 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                        </div>
                        <div className="mt-auto flex justify-between border-editorial-border border-t pt-3.5 dark:border-editorial-border-dark">
                            <div className="h-4 w-24 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                            <div className="h-4 w-20 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                        </div>
                    </div>
                </div>

                <div className="flex flex-col justify-center space-y-3 rounded-[20px] border border-editorial-border bg-editorial-surface p-6 sm:p-7 dark:border-editorial-border-dark dark:bg-editorial-surface-dark">
                    <div className="h-3.5 w-24 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                    <div className="h-7 w-1/2 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                    <div className="h-0.5 w-8 bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                    <div className="h-4 w-4/5 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                    <div className="space-y-2">
                        <div className="h-4 w-full rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                        <div className="h-4 w-11/12 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                    </div>
                </div>
            </section>

            {/* Topics bar skeleton */}
            <div className="flex flex-wrap items-center gap-2.5 border-editorial-border border-y py-4 dark:border-editorial-border-dark">
                <div className="h-4 w-16 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                {["t1", "t2", "t3", "t4", "t5", "t6"].map((key) => (
                    <div
                        key={key}
                        className="h-8 w-24 rounded-full bg-editorial-subtle dark:bg-editorial-subtle-dark"
                    />
                ))}
            </div>

            {/* Bento grid skeleton */}
            <section className="space-y-6">
                <div className="h-7 w-28 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                <div className="space-y-6">
                    {/* 2-column lead row */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {["l1", "l2"].map((key) => (
                            <div
                                key={key}
                                className="overflow-hidden rounded-[16px] border border-editorial-border bg-editorial-surface dark:border-editorial-border-dark dark:bg-editorial-surface-dark"
                            >
                                <div className="aspect-video w-full bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                                <div className="space-y-3 p-5 lg:p-6">
                                    <div className="h-3.5 w-28 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                                    <div className="h-6 w-5/6 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                                    <div className="h-4 w-full rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* 3-column standard row */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {["c1", "c2", "c3"].map((key) => (
                            <div
                                key={key}
                                className="overflow-hidden rounded-[16px] border border-editorial-border bg-editorial-surface dark:border-editorial-border-dark dark:bg-editorial-surface-dark"
                            >
                                <div className="aspect-video w-full bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                                <div className="space-y-3 p-5">
                                    <div className="h-3.5 w-24 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                                    <div className="h-5 w-4/5 rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                                    <div className="h-4 w-full rounded bg-editorial-subtle dark:bg-editorial-subtle-dark" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
