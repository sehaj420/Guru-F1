import SummaryCards from "@/components/SummaryCards";

export default function Home() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Overview</h2>
          <p className="mt-2 text-sm text-gray-500 max-w-2xl">
            Real-time metrics and financial health of your tracked expenses.
          </p>
        </div>
      </div>

      <SummaryCards />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Placeholder for Expenses Chart */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm min-h-[300px] relative overflow-hidden flex flex-col group">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Expenses by Category (Weekly)</h3>
          <div className="flex-1 flex items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50 group-hover:bg-gray-100 transition-colors">
            <span className="text-gray-500 font-medium text-sm flex items-center gap-2">
               <div className="h-4 w-4 rounded-full border-2 border-gray-500 border-t-transparent animate-spin" />
               Chart Data Loading...
            </span>
          </div>
        </div>

        {/* Placeholder for Recent Activity/Logs */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm min-h-[300px] relative overflow-hidden">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors -mx-3">
                <div className="flex items-center gap-4">
                   <div className="h-10 w-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-500 text-xs">
                      #{1000 + i}
                   </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Software Subscription</p>
                    <p className="text-xs text-gray-500">{i * 2} hours ago</p>
                  </div>
                </div>
                <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600 border border-red-100">
                  - ${25 * i}.00
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}