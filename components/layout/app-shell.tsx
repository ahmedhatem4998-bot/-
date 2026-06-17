"use client";
import { Sidebar } from "@/components/layout/sidebar";
import { Bell, Search, Printer, HelpCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { auth } from "@/lib/firebase";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { Input } from "@/components/ui/input";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsubscribe();
  }, []);
  
  return (
    <div className="flex h-screen w-full bg-[#f8fafc] font-sans text-slate-800 overflow-hidden" dir="rtl">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 shrink-0 bg-white border-b border-slate-200 px-8 flex items-center justify-between z-10 text-slate-800 print:hidden">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-blue-700">نظام إدارة المركز</h1>
          </div>
          
          <div className="flex-1 max-w-md mx-8 relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <Input 
              type="text" 
              placeholder="بحث..." 
              className="w-full bg-slate-50 border-slate-200 h-10 pr-12 rounded-full focus-visible:ring-blue-600 focus-visible:ring-offset-0 text-sm placeholder:text-slate-400"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-slate-500">
              <button className="hover:text-blue-600 transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
              </button>
              <button className="hover:text-blue-600 transition-colors" onClick={() => window.print()}>
                <Printer className="w-5 h-5" />
              </button>
              <button className="hover:text-blue-600 transition-colors">
                <HelpCircle className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center gap-3 pr-6 border-r border-slate-200">
              <div className="text-left flex flex-col items-end">
                <p className="text-sm font-bold text-slate-700 leading-none mb-1">{user?.displayName || "مدير النظام"}</p>
                <p className="text-xs text-slate-500">المدير العام</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full overflow-hidden border-2 border-blue-50">
                <img src={`https://ui-avatars.com/api/?name=${user?.displayName || "مدير+النظام"}&background=2563eb&color=fff`} alt="Avatar" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6 lg:p-8 overflow-hidden flex flex-col gap-6">
          {children}
        </main>
      </div>
    </div>
  );
}
