"use client";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { getGroups, getStudents, registerAttendanceBatch } from "@/lib/db";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { logger } from "@/lib/logger";
import { Button } from "@/components/ui/button";
import { Camera, CheckCircle2, ScanLine, Search, UserCheck } from "lucide-react";

import { Group, Student } from "@/lib/types";

export default function AttendancePage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [attendanceDate, setAttendanceDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [attendanceMap, setAttendanceMap] = useState<Record<string, 'present'|'absent'>>({});
  const [activeTab, setActiveTab] = useState<'qr'|'manual'>('qr');

  useEffect(() => {
    loadGroups();
  }, []);

  useEffect(() => {
    if (selectedGroupId) {
      loadStudentsForGroup(selectedGroupId);
    } else {
      setStudents([]);
    }
  }, [selectedGroupId]);

  const loadGroups = async () => {
    try {
      const { data: g } = await getGroups();
      setGroups(g as Group[]);
    } catch (e) {
      logger.error(e);
    }
  };

  const loadStudentsForGroup = async (gId: string) => {
    setLoading(true);
    try {
      const s = await getStudents(gId, undefined, 500);
      setStudents(s.data as Student[]);
      
      const initMap: Record<string, 'present'|'absent'> = {};
      s.data.forEach((st: Student) => initMap[st.id] = 'absent');
      setAttendanceMap(initMap);
    } catch (e) {
      logger.error(e);
    }
    setLoading(false);
  };

  const handleMarkPresent = (studentId: string) => {
    setAttendanceMap(prev => ({...prev, [studentId]: 'present'}));
  };
  
  const handleMarkAbsent = (studentId: string) => {
    setAttendanceMap(prev => ({...prev, [studentId]: 'absent'}));
  };

  const handleSaveAttendance = async () => {
    if (!selectedGroupId || !attendanceDate) return;
    setLoading(true);
    try {
      await registerAttendanceBatch(selectedGroupId, attendanceDate, attendanceMap);
      toast.success("تم حفظ الحضور والغياب بنجاح!");
    } catch(e) {
      toast.error("حدث خطأ أثناء الحفظ");
      logger.error(e);
    }
    setLoading(false);
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-6 text-right">
        <div className="flex justify-between items-center">
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('manual')}
              className={`px-6 py-2 rounded-lg font-bold text-sm transition-colors ${activeTab === 'manual' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              الإدخال اليدوي
            </button>
            <button 
              onClick={() => setActiveTab('qr')}
              className={`px-6 py-2 rounded-lg font-bold text-sm transition-colors ${activeTab === 'qr' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              المسح الضوئي (QR)
            </button>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 leading-tight">تسجيل الحضور الذكي</h2>
            <p className="text-slate-500 font-medium text-sm mt-1">سجل حضور الطلاب بسرعة ودقة</p>
          </div>
        </div>

        {activeTab === 'qr' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
               <Card className="rounded-3xl border border-slate-200 shadow-sm overflow-hidden bg-white">
                 <CardHeader className="bg-slate-50 border-b border-slate-100 flex flex-row items-center justify-between text-right">
                   <div className="flex items-center gap-2">
                     <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                     <span className="text-sm font-bold text-rose-600 uppercase tracking-wider">Live</span>
                   </div>
                   <CardTitle className="flex items-center gap-2 text-lg text-slate-900 font-bold">
                     كاميرا الاستقبال <Camera className="w-5 h-5 text-slate-400"/>
                   </CardTitle>
                 </CardHeader>
                 <CardContent className="p-6">
                   <div className="aspect-video bg-slate-900 rounded-2xl relative overflow-hidden flex items-center justify-center mb-6">
                     {/* Scanning frame placeholder */}
                     <div className="absolute inset-0 bg-blue-900/20"></div>
                     <div className="w-64 h-64 border-2 border-dashed border-white/50 rounded-2xl relative">
                       <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-500 rounded-tl-xl -translate-x-1 -translate-y-1"></div>
                       <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-500 rounded-tr-xl translate-x-1 -translate-y-1"></div>
                       <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-500 rounded-bl-xl -translate-x-1 translate-y-1"></div>
                       <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-500 rounded-br-xl translate-x-1 translate-y-1"></div>
                       <div className="absolute inset-0 bg-gradient-to-b from-blue-500/0 via-blue-500/10 to-blue-500/0 animate-scan"></div>
                     </div>
                     <style>{`
                       @keyframes scan {
                         0% { transform: translateY(-100%); }
                         100% { transform: translateY(100%); }
                       }
                       .animate-scan {
                         animation: scan 2s linear infinite;
                       }
                     `}</style>
                     <div className="absolute bottom-4 text-white/70 font-medium text-sm">قم بتوجيه بطاقة الطالب نحو الكاميرا</div>
                   </div>
                   
                   <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-center justify-between">
                     <div className="text-right flex-1">
                       <p className="text-sm text-emerald-600 font-bold flex items-center gap-1.5 justify-end mb-1">تم تسجيل الحضور بنجاح <CheckCircle2 className="w-4 h-4"/></p>
                       <h4 className="text-lg font-bold text-slate-900">أحمد محمد علي</h4>
                     </div>
                     <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-emerald-100 flex items-center justify-center shrink-0 ml-4">
                       <UserCheck className="w-6 h-6 text-emerald-600" />
                     </div>
                   </div>
                 </CardContent>
               </Card>
            </div>
            <div className="space-y-6">
              <Card className="rounded-3xl border border-slate-200 shadow-sm overflow-hidden bg-white h-full">
                <CardHeader className="bg-slate-50 border-b border-slate-100 text-right py-4">
                  <CardTitle className="text-base text-slate-900 font-bold flex items-center justify-end gap-2">
                    آخر عمليات المسح <ScanLine className="w-4 h-4 text-slate-500"/>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="divide-y divide-slate-100">
                    {[1, 2, 3, 4, 5].map((_, i) => (
                      <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="text-right">
                          <p className="text-sm font-bold text-slate-900 mb-0.5">طالب افتراضي {i + 1}</p>
                          <p className="text-xs text-slate-500 font-mono">CODE-100{i}</p>
                        </div>
                        <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded font-bold">{4 - i} دقائق مضت</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <Card className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50 border-b border-slate-100">
                 <CardTitle className="text-lg text-slate-900 font-bold text-right">تحديد المجموعة واليوم</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 text-right dir-rtl">
                    <label className="font-bold text-slate-700 text-sm">اختر المجموعة</label>
                    <Select value={selectedGroupId} onValueChange={setSelectedGroupId} dir="rtl">
                      <SelectTrigger className="text-right flex flex-row-reverse justify-between h-12 border-slate-200 rounded-xl">
                        <SelectValue placeholder="اختر المجموعة" />
                      </SelectTrigger>
                      <SelectContent dir="rtl">
                        {groups.map(g => (
                          <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 text-right dir-rtl">
                    <label className="font-bold text-slate-700 text-sm">التاريخ</label>
                    <Input type="date" value={attendanceDate} onChange={(e) => setAttendanceDate(e.target.value)} dir="ltr" className="text-right h-12 border-slate-200 rounded-xl" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {selectedGroupId && (
              <Card className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <CardHeader className="flex flex-row justify-between items-center text-right bg-white p-6 border-b border-slate-100">
                  <Button onClick={handleSaveAttendance} disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 h-10 rounded-xl">
                    {loading ? "جاري الحفظ..." : "حفظ تحضير المجموعة"}
                  </Button>
                  <CardTitle className="text-lg font-bold text-slate-900">قائمة الطلاب</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  {students.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider text-right">
                            <th className="px-6 py-4 font-bold border-b border-slate-100 text-center">الحالة</th>
                            <th className="px-6 py-4 font-bold border-b border-slate-100">الكود</th>
                            <th className="px-6 py-4 font-bold border-b border-slate-100 text-right">اسم الطالب</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {students.map(s => (
                            <tr key={s.id} className="hover:bg-slate-50/50 bg-white">
                              <td className="px-6 py-4 text-center">
                                <div className="flex items-center justify-center gap-3">
                                  <button 
                                    onClick={() => handleMarkAbsent(s.id)}
                                    className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors border ${attendanceMap[s.id] === 'absent' ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'}`}
                                  >
                                    غائب
                                  </button>
                                  <button 
                                    onClick={() => handleMarkPresent(s.id)}
                                    className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors border ${attendanceMap[s.id] === 'present' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'}`}
                                  >
                                    حاضر
                                  </button>
                                </div>
                              </td>
                              <td className="px-6 py-4 font-mono text-slate-500 text-right">{s.studentCode || '-'}</td>
                              <td className="px-6 py-4 font-bold text-slate-800 text-right">{s.name}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-slate-500 font-medium">لا يوجد طلاب في هذه المجموعة</div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
