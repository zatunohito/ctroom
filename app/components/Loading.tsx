export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md mx-auto">
        <div className="rounded-lg shadow-lg overflow-hidden bg-gray-200 animate-pulse">
          <div className="px-6 py-8">
            <div className="h-8 bg-gray-300 rounded mb-8"></div>
            <div className="space-y-6">
              <div className="text-center">
                <div className="h-6 bg-gray-300 rounded mb-2 mx-auto w-24"></div>
                <div className="h-8 bg-gray-300 rounded mx-auto w-16"></div>
              </div>
              <div className="text-center">
                <div className="h-6 bg-gray-300 rounded mb-2 mx-auto w-24"></div>
                <div className="h-8 bg-gray-300 rounded mx-auto w-32"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}