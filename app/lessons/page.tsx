"use client";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BrainCircuit } from "lucide-react";

export default function LessonsPage() {
  return (
    <AppShell>
      <div className="max-w-3xl mx-auto space-y-6 text-right">
        <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 text-right">الدروس</h2>
          <span className="text-sm text-slate-500 font-medium">محتوى الحصص والدروس</span>
        </div>

        <Card className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <CardHeader className="text-center pb-2 bg-slate-50 border-b border-slate-100 pt-12">
             <div className="mx-auto bg-indigo-50 text-indigo-600 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
               <BrainCircuit className="w-8 h-8" />
             </div>
             <CardTitle className="text-xl font-bold text-slate-900">قريباً...</CardTitle>
             <CardDescription className="text-slate-500 mt-2">هذه الصفحة تحت التطوير</CardDescription>
          </CardHeader>
          <CardContent className="text-center text-slate-500 py-12 bg-white">
            <p className="font-medium text-base">سيتم إضافة ميزة تسجيل تفاصيل الدروس ومحتوى الحصص هنا قريباً.</p>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
