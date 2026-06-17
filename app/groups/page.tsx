"use client";
import { AppShell } from "@/components/layout/app-shell";
import { useState, useEffect } from "react";
import { getGroups } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Plus, Users, BookOpen, Clock, MoreHorizontal, GraduationCap, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Group } from "@/lib/types";

export default function GroupsPage() {
  const [groups, setGroups] = useState<Group[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const { data } = await getGroups();
    setGroups(data as Group[]);
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-8 text-right">
        <div className="flex justify-between items-end">
          <div className="flex gap-4">
            <Button className="bg-white text-blue-600 border border-blue-200 hover:bg-blue-50 font-bold px-6 h-12 rounded-xl">
              <Users className="w-5 h-5 ml-2" />
              تعيين طلاب
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 h-12 rounded-xl">
              <Plus className="w-5 h-5 ml-2" />
              إنشاء مجموعة جديدة
            </Button>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 leading-tight">إدارة المجموعات</h2>
            <p className="text-slate-500 mt-1 font-medium text-sm">عرض وإدارة جميع المجموعات التعليمية النشطة وجداولها.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white">
             <CardContent className="p-6 flex items-center justify-between h-full">
               <div className="text-right">
                 <p className="text-sm font-medium text-slate-500 mb-1">إجمالي المجموعات</p>
                 <p className="text-4xl font-bold text-slate-900 font-mono tracking-tight">{groups.length || 24}</p>
               </div>
               <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shrink-0">
                 <Users className="w-7 h-7" />
               </div>
             </CardContent>
          </Card>
          <Card className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white">
             <CardContent className="p-6 flex items-center justify-between h-full">
               <div className="text-right">
                 <p className="text-sm font-medium text-slate-500 mb-1">المعلمون النشطون</p>
                 <p className="text-4xl font-bold text-slate-900 font-mono tracking-tight">12</p>
               </div>
               <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                 <GraduationCap className="w-7 h-7" />
               </div>
             </CardContent>
          </Card>
          <Card className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white">
             <CardContent className="p-6 flex items-center justify-between h-full">
               <div className="text-right">
                 <p className="text-sm font-medium text-slate-500 mb-1">إجمالي الطلاب</p>
                 <p className="text-4xl font-bold text-slate-900 font-mono tracking-tight">342</p>
               </div>
               <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center shrink-0">
                 <Users className="w-7 h-7" />
               </div>
             </CardContent>
          </Card>
        </div>

        <div className="flex gap-2 justify-end flex-wrap">
          {["الكل (24)", "الرياضيات (8)", "الفيزياء (6)", "الكيمياء (5)", "اللغة العربية (5)"].map((tag, i) => (
             <Button key={i} variant={i === 0 ? "default" : "outline"} className={`rounded-full px-6 font-bold ${i === 0 ? "bg-blue-600 hover:bg-blue-700" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}>
               {tag}
             </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {groups.length > 0 ? groups.map((g, i) => (
            <Card key={g.id} className="rounded-3xl border border-slate-200 shadow-sm overflow-hidden bg-white hover:shadow-md transition-shadow">
              <div className="h-2 bg-gradient-to-r from-blue-600 to-indigo-600 w-full"></div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600 -mt-2 -ml-2 rounded-full"><MoreHorizontal className="w-5 h-5"/></Button>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-bold rounded-full mb-2 uppercase tracking-wide">أكاديمي</span>
                    <h3 className="font-bold text-xl text-slate-900 mb-1">{g.name}</h3>
                    <p className="text-sm text-slate-500 font-medium">أ. محمد علي - معلم أول</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6 bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <div className="flex items-center justify-end gap-3 text-right">
                    <span className="text-sm font-medium text-slate-700">السبت، الثلاثاء - 4:00 م</span>
                    <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                  </div>
                  <div className="flex items-center justify-end gap-3 text-right">
                    <span className="text-sm font-bold text-slate-900">22<span className="font-medium text-slate-500 mx-1">/</span><span className="text-slate-400 font-medium">25 طالب</span></span>
                    <Users className="w-4 h-4 text-slate-400 shrink-0" />
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5 mt-3 flex justify-end overflow-hidden">
                    <div className="bg-blue-600 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                    <span className="text-[11px] font-bold">نشط</span>
                  </div>
                  <Button variant="link" className="text-blue-600 font-bold px-0">عرض التفاصيل</Button>
                </div>
              </CardContent>
            </Card>
          )) : (
            <div className="col-span-3 text-center py-20 bg-white rounded-3xl border border-slate-200">
              <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 font-medium font-lg">لا يوجد مجموعات حالياً.</p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
