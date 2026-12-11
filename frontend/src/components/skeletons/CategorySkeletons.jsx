function HeaderCategorySkeleton() {
  return (
    <div className='flex items-center gap-1'>
      <div className="bg-gray-700 h-6 border-r-2 border-r-(--border-subtle)"></div>
      <div className='px-2'>
        <div className="bg-(--skeleton-bg) shimmer animate-pulse min-h-8 min-w-31 rounded-lg"></div>
      </div>
    </div>
  )
}

function BodyCategorySkeleton() {
  return (
    <div className='flex w-full justify-between'>
      <div className="min-h-6 min-w-[70%] rounded-xl bg-(--skeleton-bg) shimmer animate-pulse"></div>
      <div className="min-h-6 min-w-6 rounded-full bg-(--skeleton-bg) shimmer animate-pulse"></div>
    </div>
  )
}

export { HeaderCategorySkeleton, BodyCategorySkeleton }