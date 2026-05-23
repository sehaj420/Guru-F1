export default function Loading() {
  return (
    <div className="flex h-[80vh] flex-col items-center justify-center gap-6">
      <div className="relative">
        {/* Outer glowing ring */}
        <div className="absolute inset-0 rounded-full blur-xl bg-blue-500/20 animate-pulse" />

        {/* Spinner */}
        <div className="h-16 w-16 rounded-full border-4 border-gray-100 border-t-blue-600 animate-spin relative z-10" />

        {/* Inner static circle */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="h-8 w-8 rounded-full bg-white shadow-sm flex items-center justify-center">
            <span className="text-blue-600 font-bold text-xs">P</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-2">
        <h3 className="text-xl font-semibold text-gray-900 tracking-tight">Loading POIN</h3>
        <p className="text-sm text-gray-500 font-medium">Preparing your workspace...</p>
      </div>
    </div>
  );
}