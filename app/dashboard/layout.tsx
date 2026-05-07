"use client";

import { Logo } from "../../components/ui/Logo";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, Video, Megaphone, BarChart3, 
  CreditCard, Settings, LogOut, Sparkles, Plus 
} from "lucide-react";
import { motion } from "framer-motion";

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: Video, label: "Video Generator", href: "/dashboard/generator" },
  { icon: Video, label: "Videos Library", href: "/dashboard/library" },
  { icon: Megaphone, label: "Campaigns", href: "/dashboard/campaigns" },
  { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-300">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-900 bg-zinc-950 flex flex-col fixed h-full">
        <Logo />

        <nav className="flex-1 px-4 py-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.label} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                  isActive ? "bg-blue-600/10 text-blue-500" : "hover:bg-zinc-900"
                }`}
              >
                <item.icon size={20} className={isActive ? "text-blue-500" : "text-zinc-500 group-hover:text-zinc-300"} />
                <span className="font-medium text-sm">{item.label}</span>
                {isActive && <motion.div layoutId="active" className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500" />}
              </Link>
            );
          })}
        </nav>

        {/* User & Credits Info */}
        <div className="p-4 mt-auto border-t border-zinc-900">
          <div className="bg-zinc-900/50 rounded-2xl p-4 mb-4 border border-zinc-800">
            <p className="text-xs text-zinc-500 mb-1 font-medium">Available Credits</p>
            <div className="flex items-center justify-between">
              <span className="text-white font-bold">128 Credits</span>
              <button className="text-blue-500 hover:text-blue-400 transition-colors">
                <Plus size={18} />
              </button>
            </div>
            <div className="w-full bg-zinc-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-blue-600 h-full w-2/3 rounded-full" />
            </div>
          </div>
          
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-orange-400 to-red-500" />
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold text-white truncate">Alex Rivera</p>
              <p className="text-xs text-zinc-500 truncate">Pro Plan</p>
            </div>
            <button className="text-zinc-500 hover:text-white"><LogOut size={18} /></button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 ml-64 p-8">
        {children}
      </main>
    </div>
  );
}