"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  IdCard,
  ClipboardCheck,
  UsersRound,
  GraduationCap,
  Banknote,
  FileQuestion,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";

const navItems = [
  { name: "لوحة القيادة", href: "/", icon: LayoutDashboard },
  { name: "الطلاب", href: "/students", icon: Users },
  { name: "بطاقات الطلاب", href: "/cards", icon: IdCard },
  { name: "الحضور", href: "/attendance", icon: ClipboardCheck },
  { name: "المجموعات", href: "/groups", icon: UsersRound },
  { name: "المعلمون", href: "/teachers", icon: GraduationCap },
  { name: "المدفوعات", href: "/accounts", icon: Banknote },
  { name: "الاختبارات", href: "/certificates", icon: FileQuestion },
  { name: "التقارير", href: "/reports", icon: BarChart3 },
  { name: "الإعدادات", href: "/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-[#1e293b] text-slate-300 flex flex-col shrink-0 h-full overflow-hidden border-l border-slate-800 print:hidden">
      <div className="flex flex-col h-full">
        <div className="flex flex-col gap-1 mb-6 pt-8 px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="text-right">
              <h2 className="text-white font-bold text-lg">مركز التعليم</h2>
              <p className="text-slate-400 text-[10px]">نظام إدارة الأكاديمية</p>
            </div>
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-600/20">
              <GraduationCap className="w-6 h-6" />
            </div>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto px-4 scrollbar-hide">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium border border-transparent text-sm",
                      isActive
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                    )}
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="mt-auto p-4 border-t border-slate-800">
          <button
            onClick={() => signOut(auth)}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-rose-400 hover:bg-slate-800 hover:text-rose-300 transition-colors font-medium text-sm"
          >
            <LogOut className="w-5 h-5" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
