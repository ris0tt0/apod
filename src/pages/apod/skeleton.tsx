export default function APODSkeleton() {
  return (
    <div
      role="status"
      className="flex flex-col p-4 rounded-lg shadow animate-pulse"
    >
      <div className="flex max-w-96 h-7 mb-4 bg-gray-300 rounded"></div>
      <div className="flex w-full h-96 mb-4 bg-gray-300 rounded"></div>

      <div className="h-2 bg-gray-200 rounded-full mb-4"></div>
      <div className="h-2 bg-gray-200 rounded-full mb-4"></div>
      <div className="h-2 bg-gray-200 rounded-full max-w-82.5 mb-4"></div>
      <div className="h-2 bg-gray-200 rounded-full w-32 max-w-75 mb-4"></div>

      <span className="sr-only">Loading...</span>
    </div>
  );
}
