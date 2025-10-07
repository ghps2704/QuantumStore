export default function SkeletonCard() {
  return (
    <div className="border rounded-lg overflow-hidden shadow-lg flex flex-col">
      <div className="w-full h-64 bg-gray-200 animate-pulse"></div>

      <div className="p-4 flex flex-col flex-grow">
        <div className="w-1/3 h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
        <div className="w-full h-6 bg-gray-200 rounded animate-pulse mb-4"></div>
        <div className="w-1/2 h-6 bg-gray-200 rounded animate-pulse"></div>

        <div className="mt-auto pt-4">
          <div className="w-1/3 h-8 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
