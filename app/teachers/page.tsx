"use client";
import { AppShell } from "@/components/layout/app-shell";
import { Plus, Users, BookOpen, Clock, MoreHorizontal, GraduationCap, MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function TeachersPage() {
  const mockTeachers = [
    { id: 1, name: "أ. أحمد محمود", subject: "رياضيات", groups: 5, students: 120, phone: "01011112222" },
    { id: 2, name: "أ. سهام علي", subject: "فيزياء", groups: 3, students: 85, phone: "01233334444" },
    { id: 3, name: "أ. كمال مصطفى", subject: "كيمياء", groups: 4, students: 95, phone: "01155556666" },
  ];

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-8 text-right">
        <div className="flex justify-between items-end bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="flex gap-4 relative z-10">
            <Button className="bg-white/10 hover:bg-white/20 text-white border-none font-bold px-6 h-12 rounded-xl backdrop-blur-sm">
              <Users className="w-5 h-5 ml-2" />
              توزيع المجموعات
            </Button>
            <Button className="bg-blue-500 hover:bg-blue-400 text-white font-bold px-6 h-12 rounded-xl">
              <Plus className="w-5 h-5 ml-2" />
              إضافة معلم
            </Button>
          </div>
          <div className="relative z-10">
            <h2 className="text-3xl font-bold leading-tight">إدارة المعلمين</h2>
            <p className="text-slate-400 mt-2 font-medium">نظام إدارة ومتابعة الأداء للمعلمين والجدول الزمني</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockTeachers.map(t => (
            <Card key={t.id} className="rounded-3xl border border-slate-200 shadow-sm overflow-hidden bg-white hover:border-blue-200 transition-colors group">
              <CardContent className="p-0">
                <div className="p-6 text-center border-b border-slate-100">
                  <div className="w-20 h-20 mx-auto rounded-full bg-slate-100 border-4 border-white shadow-sm overflow-hidden mb-4 relative z-10">
                    <img src={`https://ui-avatars.com/api/?name=${t.name}&background=eff6ff&color=2563eb&bold=true&size=200`} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <h3 className="font-bold text-xl text-slate-900 mb-1">{t.name}</h3>
                  <p className="text-sm font-bold text-blue-600 mb-4">{t.subject}</p>
                  
                  <div className="flex justify-center gap-2">
                    <Button variant="outline" size="icon" className="w-8 h-8 rounded-full border-slate-200 text-slate-500"><Phone className="w-3.5 h-3.5"/></Button>
                    <Button variant="outline" size="icon" className="w-8 h-8 rounded-full border-slate-200 text-slate-500"><Mail className="w-3.5 h-3.5"/></Button>
                  </div>
                </div>

                <div className="bg-slate-50/50 p-6 grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold font-mono text-slate-900 mb-1">{t.students}</div>
                    <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">إجمالي الطلاب</div>
                  </div>
                  <div className="text-center border-l border-slate-200">
                    <div className="text-2xl font-bold font-mono text-slate-900 mb-1">{t.groups}</div>
                    <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">مجموعات نشطة</div>
                  </div>
                </div>
                
                <div className="p-4 bg-white text-center">
                  <Button variant="link" className="text-slate-600 font-bold group-hover:text-blue-600">القائمة الكاملة للمجموعات &rarr;</Button>
                </div>
              </CardContent>
            </Card>
          ))}
          
          <Card className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/50 flex items-center justify-center min-h-[300px] cursor-pointer hover:bg-slate-50 hover:border-blue-300 transition-colors">
            <CardContent className="text-center p-6 flex flex-col items-center">
              <div className="w-14 h-14 bg-white border border-slate-200 rounded-full flex items-center justify-center text-slate-400 mb-4">
                <Plus className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-700 mb-1">تسجيل معلم جديد</h3>
              <p className="text-sm font-medium text-slate-500">قم بإضافة بيانات وملف المعلم</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
