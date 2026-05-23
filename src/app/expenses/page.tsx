"use client";

import { useState } from "react";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseTable from "@/components/ExpenseTable";
import { motion } from "framer-motion";

export default function ExpensesPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleExpenseAdded = () => {
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="space-y-8 pb-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
      >
        <div>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Expenses</h2>
          <p className="mt-2 text-sm text-gray-500 max-w-2xl">
            Manage your business expenses, track spending categories, and monitor your financial health in real-time.
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 xl:gap-12">
        <div className="lg:col-span-1 h-full">
           <ExpenseForm onExpenseAdded={handleExpenseAdded} />
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 h-full min-h-[500px]"
        >
          <ExpenseTable key={refreshKey} />
        </motion.div>
      </div>
    </div>
  );
}