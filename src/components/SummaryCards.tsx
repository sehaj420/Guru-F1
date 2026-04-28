interface SummaryCardProps {
  title: string;
  value: string;
  subtitle?: string;
  trend?: "up" | "down" | "neutral";
}

export function SummaryCard({ title, value, subtitle, trend }: SummaryCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">{title}</h3>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-3xl font-bold text-gray-900">{value}</span>
      </div>
      {subtitle && (
        <div className="mt-4 flex items-center text-sm">
          {trend === "up" && <span className="text-green-600 font-medium">↑</span>}
          {trend === "down" && <span className="text-red-600 font-medium">↓</span>}
          <span className="ml-1 text-gray-500">{subtitle}</span>
        </div>
      )}
    </div>
  );
}

export default function SummaryCards() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <SummaryCard
        title="Today's Production"
        value="1,245 Kg"
        subtitle="+5% from yesterday"
        trend="up"
      />
      <SummaryCard
        title="Today's Sales"
        value="800 Kg"
        subtitle="-2% from yesterday"
        trend="down"
      />
      <SummaryCard
        title="Current Stock Level"
        value="12,500 Kg"
        subtitle="75% of warehouse capacity"
        trend="neutral"
      />
      <SummaryCard
        title="Today's Revenue"
        value="$4,200"
        subtitle="+12% from yesterday"
        trend="up"
      />
    </div>
  );
}
