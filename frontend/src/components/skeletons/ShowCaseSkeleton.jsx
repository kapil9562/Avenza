function ShowCaseSkeleton() {
    return (
        <div className="py-10 font-[Poppins] animate-pulse">

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">

                {[...Array(3)].map((_, idx) => (
                    <div key={idx}>

                        {/* heading skeleton */}
                        <div className="border-b pb-4 border-(--border-strong)">
                            <div className="h-6 w-40 rounded-md bg-(--skeleton-bg) shimmer"></div>
                        </div>

                        {/* cards */}
                        <div className="flex flex-col gap-4 py-6 px-1">

                            {[...Array(4)].map((_, i) => (
                                <div
                                    key={i}
                                    className="border rounded-xl p-4 flex items-center gap-4 border-(--border-strong)"
                                >

                                    {/* image skeleton */}
                                    <div className="w-17.5 h-17.5 shimmer rounded-lg shrink-0 bg-(--skeleton-bg)"></div>

                                    {/* content skeleton */}
                                    <div className="flex flex-col gap-3 w-full">

                                        {/* title */}
                                        <div className="h-4 w-[85%] rounded shimmer bg-(--skeleton-bg)"></div>

                                        {/* category */}
                                        <div className="h-3 w-24 rounded shimmer bg-(--skeleton-bg)"></div>

                                        {/* price */}
                                        <div className="flex items-center gap-3 mt-1">

                                            <div className="h-4 w-20 rounded shimmer bg-(--skeleton-bg)"></div>

                                            <div className="h-4 w-16 rounded shimmer bg-(--skeleton-bg)"></div>

                                        </div>

                                    </div>

                                </div>
                            ))}

                        </div>

                    </div>
                ))}

            </div>

        </div>
    )
}

export default ShowCaseSkeleton