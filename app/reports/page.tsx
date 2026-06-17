"use client";
import { AppShell } from "@/components/layout/app-shell";
import { BarChart3, TrendingUp, Users, BookOpen, Clock, Download, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ReportsPage() {
  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-8 text-right">
        <div className="flex justify-between items-center">
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2 font-bold h-10 border-slate-200">
              <Filter className="w-4 h-4" />
              تصفية
            </Button>
            <Button className="bg-slate-900 hover:bg-slate-800 text-white font-bold h-10 gap-2">
              <Download className="w-4 h-4" />
              تصدير التقرير
            </Button>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">التقارير والإحصائيات</h2>
            <p className="text-slate-500 font-medium text-sm mt-1">نظرة شاملة على أداء المركز المالي والأكاديمي</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardContent className="p-6 text-right">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-4 ml-auto">
                <Users className="w-5 h-5" />
              </div>
              <p className="text-sm font-medium text-slate-500 mb-1">الطلاب المسجلين</p>
              <h3 className="text-3xl font-bold text-slate-900 font-mono tracking-tight">854</h3>
              <p className="text-xs font-bold text-emerald-600 flex items-center gap-1 justify-end mt-2"><TrendingUp className="w-3 h-3"/> +12% هذا الشهر</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border border-slate-200 shadow-sm">
            <CardContent className="p-6 text-right">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center mb-4 ml-auto">
                <BarChart3 className="w-5 h-5" />
              </div>
              <p className="text-sm font-medium text-slate-500 mb-1">نسبة الحضور والتزام</p>
              <h3 className="text-3xl font-bold text-slate-900 font-mono tracking-tight">92%</h3>
              <p className="text-xs font-bold text-emerald-600 flex items-center gap-1 justify-end mt-2"><TrendingUp className="w-3 h-3"/> +2.4% هذا الشهر</p>
            </CardContent>
          </Card>
          <Card className="rounded-2xl border border-slate-200 shadow-sm md:col-span-2 bg-slate-900 text-white relative overflow-hidden">
            <div className="absolute left-0 bottom-0 w-32 h-32 bg-blue-500 rounded-full blur-[60px] opacity-20"></div>
            <CardContent className="p-6 text-right h-full flex flex-col justify-between relative z-10">
              <div>
                <p className="text-sm font-medium text-slate-400 mb-1">إجمالي الإيرادات (الشهر الحالي)</p>
                <div className="flex items-baseline gap-2 justify-end">
                  <span className="text-lg text-slate-400 font-bold">ج.م</span>
                  <h3 className="text-4xl font-bold font-mono tracking-tight text-white">124,500</h3>
                </div>
              </div>
              <p className="text-sm font-medium text-emerald-400 flex items-center gap-1 justify-end mt-4"><TrendingUp className="w-4 h-4"/> نمو بنسبة 18% مقارنة بالشهر السابق</p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center py-20">
          <BarChart3 className="w-16 h-16 text-slate-200 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-800 mb-2">منطقة الرسوم البيانية</h3>
          <p className="text-slate-500 font-medium">سيتم ربط المخططات بمكتبة Recharts لعرض الإحصائيات الزمنية</p>
        </div>
      </div>
    </AppShell>
  );
}
