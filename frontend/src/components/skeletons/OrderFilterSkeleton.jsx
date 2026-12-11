const OrderFilterSkeleton = () => {
  const bg = "bg-(--skeleton-bg-alt)";
  const bgLight = "bg-(--skeleton-bg-light)";
  const border = "border-(--skeleton-filter-border)";

  return (
    <div className="w-full h-fit animate-pulse">

      {/* ORDER STATUS */}
      <div className={`flex flex-col px-4 py-3 border-b gap-3 ${border}`}>
        <div className={`h-4 w-28 rounded ${bg}`}></div>

        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`h-4 w-4 rounded ${bg}`}></div>
            <div className={`h-4 w-32 rounded ${bgLight}`}></div>
          </div>
        ))}
      </div>

      {/* ORDER TIME */}
      <div className="flex flex-col px-4 py-3 gap-3">
        <div className={`h-4 w-24 rounded ${bg}`}></div>

        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`h-4 w-4 rounded ${bg}`}></div>
            <div className={`h-4 w-28 rounded ${bgLight}`}></div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default OrderFilterSkeleton;