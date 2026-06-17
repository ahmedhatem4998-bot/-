import { AppShell } from "@/components/layout/app-shell";
import { Users, Banknote, BookOpen, GraduationCap, ClipboardCheck, Wallet, UserX, TrendingUp } from "lucide-react";

export default function Dashboard() {
  return (
    <AppShell>
      {/* Top Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 shrink-0">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
          <div className="text-right">
            <p className="text-sm text-slate-500 font-medium mb-1">إجمالي الطلاب</p>
            <p className="text-3xl font-bold text-slate-900 font-mono tracking-tight">1,248</p>
            <span className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-2">
              <TrendingUp className="w-3 h-3" /> 12% هذا الشهر
            </span>
          </div>
          <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
            <GraduationCap className="w-7 h-7" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
          <div className="text-right">
            <p className="text-sm text-slate-500 font-medium mb-1">إيرادات اليوم</p>
            <p className="text-3xl font-bold text-slate-900 font-mono tracking-tight">3,450 <span className="text-lg">ج.م</span></p>
          </div>
          <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
            <Banknote className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
          <div className="text-right">
            <p className="text-sm text-slate-500 font-medium mb-1">إيرادات الشهر</p>
            <p className="text-3xl font-bold text-slate-900 font-mono tracking-tight">84,200 <span className="text-lg">ج.م</span></p>
            <span className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-2">
              <TrendingUp className="w-3 h-3" /> 5% عن الشهر الماضي
            </span>
          </div>
          <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
            <Wallet className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
          <div className="text-right">
            <p className="text-sm text-slate-500 font-medium mb-1">حضور اليوم</p>
            <p className="text-3xl font-bold text-slate-900 font-mono tracking-tight">982</p>
            <span className="text-xs text-emerald-600 font-medium flex items-center gap-1 mt-2">
              <ClipboardCheck className="w-3 h-3" /> 92% نسبة الحضور
            </span>
          </div>
          <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600">
            <ClipboardCheck className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
          <div className="text-right">
            <p className="text-sm text-slate-500 font-medium mb-1">المجموعات النشطة</p>
            <p className="text-3xl font-bold text-slate-900 font-mono tracking-tight">56</p>
          </div>
          <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
            <Users className="w-7 h-7" />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
          <div className="text-right">
            <p className="text-sm text-slate-500 font-medium mb-1">غياب اليوم</p>
            <p className="text-3xl font-bold text-slate-900 font-mono tracking-tight">45</p>
            <span className="text-xs text-rose-500 font-medium flex items-center gap-1 mt-2">
              أعلى من المعدل
            </span>
          </div>
          <div className="w-14 h-14 bg-rose-50 rounded-full flex items-center justify-center text-rose-500">
            <UserX className="w-7 h-7" />
          </div>
        </div>
      </div>

      {/* Placeholders for charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-slate-800">نظرة عامة على الإيرادات</h3>
            <button className="text-sm text-blue-600 hover:underline">عرض التفاصيل</button>
          </div>
          <div className="flex-1 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100">
             <span className="text-slate-400">مخطط الإيرادات</span>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-slate-800">إحصائيات الحضور الأسبوعية</h3>
            <button className="text-sm text-blue-600 hover:underline">تصدير التقرير</button>
          </div>
          <div className="flex-1 bg-slate-50 rounded-xl flex items-center justify-center border border-slate-100">
            <span className="text-slate-400">مخطط الحضور</span>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
