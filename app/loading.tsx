// Loading screen shown while a page is being fetched on the server.
export default function Loading() {
  return (
    <div className="pt-[120px] lg:pt-[68px]">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <p className="text-gray-400 mb-4">Loading movies…</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="bg-[#1f1f1f] rounded-lg overflow-hidden animate-pulse"
            >
              <div className="w-full h-[450px] bg-[#333333]"></div>
              <div className="p-4">
                <div className="h-4 bg-[#333333] rounded w-3/4 mb-3"></div>
                <div className="h-3 bg-[#333333] rounded w-1/2 mb-3"></div>
                <div className="h-3 bg-[#333333] rounded w-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
