import SummaryCards from "@/components/SummaryCards";

export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Overview</h2>
        <p className="mt-1 text-sm text-gray-500">
          Real-time metrics and financial health of the FRK manufacturing facility.
        </p>
      </div>

      <SummaryCards />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Placeholder for Production vs Sales Chart */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm min-h-[300px]">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Production vs. Sales (Weekly)</h3>
          <div className="flex h-full items-center justify-center bg-gray-50 rounded border border-dashed border-gray-300">
            <span className="text-gray-400 font-medium">[ Interactive Chart Placeholder ]</span>
          </div>
        </div>

        {/* Placeholder for Recent Activity/Logs */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm min-h-[300px]">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">Batch #{1000 + i} Produced</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
                <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
                  + 250 Kg
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
