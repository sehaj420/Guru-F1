"use client";

import { useState } from "react";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseTable from "@/components/ExpenseTable";

export default function ExpensesPage() {
  // Use a state variable to force a re-render of the table when a new expense is added
  const [refreshKey, setRefreshKey] = useState(0);

  const handleExpenseAdded = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Expenses</h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage your business expenses and track spending categories.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Expense</h3>
          <ExpenseForm onExpenseAdded={handleExpenseAdded} />
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Expense History</h3>
          {/* Key forces the component to remount/re-fetch when an expense is added */}
          <ExpenseTable key={refreshKey} />
        </div>
      </div>
    </div>
  );
}