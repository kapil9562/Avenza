function ProductSkeleton() {
    return (
        <div className="bg-(--skeleton-card-bg) border-2 border-(--skeleton-card-border) max-w-sm h-fit rounded-xl shadow-lg p-2 animate-pulse transform-gpu">
            <div className="bg-(--skeleton-bg) shimmer w-full h-48 rounded-lg mb-4"></div>
            <div className="bg-(--skeleton-heading) shimmer h-6 rounded-xl w-3/4 mb-2"></div>
            <div className="bg-(--skeleton-bg) shimmer h-4 rounded-xl w-full mb-2"></div>
            <div className="bg-(--skeleton-bg) shimmer h-4 rounded-xl w-1/2 mb-4"></div>
            <div className="bg-(--skeleton-bg) shimmer h-4 rounded-xl w-1/2 mb-4"></div>
            <div className="bg-(--skeleton-bg) shimmer h-4 rounded-xl w-1/2 mb-4"></div>
            <div className="bg-(--skeleton-btn) shimmer [box-shadow:var(--skeleton-btn-shadow)] h-10 rounded-4xl w-full"></div>
        </div>
    )
}

export default ProductSkeleton