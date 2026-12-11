function CartSkeleton() {
    return (
        <div className="text-(--text-secondary) max-w-6xl mx-auto flex flex-col md:flex-row gap-6 p-2 sm:p-4 h-full">

            {/* Cart Items Skeleton */}
            <div className="space-y-2 md:w-3/4">

                {/* Header */}
                <div className="flex justify-between items-center mb-3 animate-pulse">
                    <div className="h-8 w-40 rounded-lg shimmer bg-(--skeleton-bg)" />
                    <div className="h-5 w-20 rounded shimmer bg-(--skeleton-bg)" />
                </div>

                <div className="border-(--border-subtle) border rounded-2xl overflow-hidden">

                    {[...Array(4)].map((_, idx) => (
                        <div key={idx}>
                            <div className="p-4 flex gap-4 animate-pulse">

                                {/* Product Image */}
                                <div
                                    className="w-24 h-24 rounded-xl shrink-0 shimmer bg-(--skeleton-bg)"
                                />

                                {/* Product Details */}
                                <div className="flex-1 space-y-3">
                                    <div
                                        className="h-5 w-3/4 shimmer rounded bg-(--skeleton-bg)"
                                    />

                                    <div
                                        className="h-4 w-1/2 shimmer rounded bg-(--skeleton-bg)"
                                    />

                                    <div className="flex justify-between items-center">
                                        <div
                                            className="h-8 w-24 shimmer rounded-lg bg-(--skeleton-bg)"
                                        />

                                        <div
                                            className="h-6 w-16 shimmer rounded bg-(--skeleton-bg)"
                                        />
                                    </div>
                                </div>
                            </div>

                            {idx !== 3 && (
                                <div className="px-4">
                                    <div
                                        className="border-t border-(--border-subtle)"
                                    />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Order Summary Skeleton */}
            <div className="border-(--border-subtle) border rounded-2xl h-fit md:w-1/2">

                <div className="p-6 space-y-5 animate-pulse">

                    <div
                        className="h-7 w-40 rounded shimmer bg-(--skeleton-bg)"
                    />

                    {[...Array(3)].map((_, idx) => (
                        <div
                            key={idx}
                            className="flex justify-between"
                        >
                            <div
                                className="h-5 w-24 rounded shimmer bg-(--skeleton-bg)"
                            />

                            <div
                                className="h-5 w-16 rounded shimmer bg-(--skeleton-bg)"
                            />
                        </div>
                    ))}

                    <div
                        className="h-px bg-(--skeleton-bg)"
                    />

                    <div className="flex justify-between">
                        <div
                            className="h-6 w-16 rounded shimmer bg-(--skeleton-bg)"
                        />

                        <div
                            className="h-6 w-24 rounded shimmer bg-(--skeleton-bg)"
                        />
                    </div>

                    <div
                        className="h-12 w-full rounded-xl shimmer bg-(--skeleton-bg)"
                    />
                </div>
            </div>

        </div>
    )
}

export default CartSkeleton