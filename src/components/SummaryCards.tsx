"use client";

import { motion } from "framer-motion";
import { DollarSign, Wallet, ArrowUpRight, Target } from "lucide-react";

const cards = [
  {
    title: "Total Expenses",
    value: "$24,500",
    change: "12% from last month",
    changeType: "negative", // Assuming expenses going up is "negative" contextually to a budget
    icon: Wallet,
    color: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    title: "Monthly Budget",
    value: "$30,000",
    change: "On track",
    changeType: "positive",
    icon: Target,
    color: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    title: "Transactions",
    value: "142",
    change: "This month",
    changeType: "neutral",
    icon: DollarSign,
    color: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    title: "Top Category",
    value: "Software",
    change: "$8,200 (33%)",
    changeType: "neutral",
    icon: ArrowUpRight,
    color: "bg-purple-50",
    iconColor: "text-purple-600",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
};

export default function SummaryCards() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
    >
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={i}
            variants={itemVariants}
            className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm group hover:border-gray-300 transition-all duration-300"
          >
            <div className="flex items-center justify-between relative z-10">
              <p className="text-sm font-medium text-gray-500">{card.title}</p>
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.color}`}>
                <Icon className={`h-5 w-5 ${card.iconColor}`} />
              </div>
            </div>
            <div className="mt-4 relative z-10">
                <p className="text-3xl font-bold text-gray-900 tracking-tight">{card.value}</p>
                <p
                  className={`mt-2 text-xs font-medium flex items-center gap-1 ${
                    card.changeType === "positive"
                      ? "text-emerald-600"
                      : card.changeType === "negative"
                      ? "text-rose-600"
                      : "text-gray-500"
                  }`}
                >
                  {card.changeType === "positive" && <ArrowUpRight className="h-3 w-3" />}
                  {card.changeType === "negative" && <ArrowUpRight className="h-3 w-3 rotate-90" />}
                  {card.change}
                  <span className="text-gray-400 ml-1">vs last month</span>
                </p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}