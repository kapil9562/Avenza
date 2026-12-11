function ProductDetailsSkeleton() {
    return (
        <div className="bg-(--skeleton-details-bg) flex flex-col sm:flex-row gap-8 p-6 min-h-screen rounded-2xl animate-pulse animate-easeIn">
            {/* LEFT */}
            <div className="flex flex-col gap-4 w-full">
                <div className="bg-(--skeleton-bg) border-2 border-(--skeleton-card-border) [box-shadow:var(--skeleton-shadow)] shimmer h-70 sm:h-100 w-full rounded-xl" />
                <div className="flex flex-row gap-2">
                    {[1, 2, 3, 4].map(i => (
                        <div
                            key={i}
                            className="bg-(--skeleton-bg) border-2 border-(--skeleton-card-border) [box-shadow:var(--skeleton-shadow)] shimmer h-20 w-20 rounded-xl"
                        />
                    ))}
                </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-4 w-full">
                <div className="bg-(--skeleton-heading) shimmer h-8 w-3/4 rounded-xl" />
                <div className="bg-(--skeleton-bg) shimmer h-4 w-full rounded-xl" />
                <div className="bg-(--skeleton-bg) shimmer h-4 w-5/6 rounded-xl" />
                <div className="bg-(--skeleton-bg) shimmer h-6 w-1/4 rounded-xl" />
                <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full">
                    <div className="bg-(--skeleton-btn) [box-shadow:var(--skeleton-btn-shadow)] shimmer h-10 w-full sm:w-full rounded-xl" />
                    <div className="bg-(--skeleton-btn) [box-shadow:var(--skeleton-btn-shadow)] shimmer h-10 w-full sm:w-full rounded-xl" />
                </div>
                <div className="bg-(--skeleton-bg) shimmer h-20 w-full rounded-xl"/>
                <div className="bg-(--skeleton-bg) shimmer h-60 w-full rounded-xl" />
            </div>
        </div>
    );
}

export default ProductDetailsSkeleton;