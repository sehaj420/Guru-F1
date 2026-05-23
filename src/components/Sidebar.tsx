"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Receipt, PieChart, Activity, Settings, User } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Expenses", href: "/expenses", icon: Receipt },
  { name: "Reports", href: "/reports", icon: PieChart },
  { name: "Activity", href: "/activity", icon: Activity },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex h-screen flex-col justify-between border-r border-gray-800 bg-gray-900 w-64 text-gray-300 relative overflow-hidden">
      <div className="px-6 py-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-sm">
            P
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">POIN</h2>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold">Expense Tracker</p>
          </div>
        </div>

        <nav className="mt-12 flex flex-col space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;

            return (
              <Link key={link.name} href={link.href} className="relative group block">
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-gray-800 rounded-xl border border-gray-700"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  />
                )}
                <div
                  className={cn(
                    "relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                    isActive ? "text-white font-semibold" : "text-gray-400 hover:text-white hover:bg-gray-800/50"
                  )}
                >
                  <Icon className={cn("h-5 w-5", isActive ? "text-blue-500" : "")} />
                  <span className="text-sm">{link.name}</span>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-6 relative z-10 border-t border-gray-800">
         <div className="flex flex-col space-y-1">
            <Link href="/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all duration-200">
                <Settings className="h-5 w-5" />
                <span className="font-medium text-sm">Settings</span>
            </Link>
            <div className="flex items-center gap-3 px-4 py-3 mt-4 bg-gray-800 rounded-xl border border-gray-700">
                <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center">
                    <User className="h-4 w-4 text-white" />
                </div>
                <div className="flex flex-col">
                    <span className="text-xs font-semibold text-white">Admin User</span>
                    <span className="text-[10px] text-gray-400">admin@poin.app</span>
                </div>
            </div>
         </div>
      </div>
    </div>
  );
}