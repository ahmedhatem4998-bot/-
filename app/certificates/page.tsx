"use client";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { getGroups, getStudents, saveGradesBatch } from "@/lib/db";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { logger } from "@/lib/logger";
import { Button } from "@/components/ui/button";
import { doc, collection, setDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "@/lib/firebase";
import { saveGradesSchema } from "@/lib/validations";
import { z } from "zod";

import { Group, Student } from "@/lib/types";

export default function CertificatesPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [examTitle, setExamTitle] = useState("");
  const [examDate, setExamDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [maxScore, setMaxScore] = useState("100");
  const [loading, setLoading] = useState(false);
  const [gradesMap, setGradesMap] = useState<Record<string, string>>({});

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
      setGroups(g);
    } catch (e) {
      logger.error(e);
    }
  };

  const loadStudentsForGroup = async (gId: string) => {
    setLoading(true);
    try {
      const s = await getStudents(gId, undefined, 500);
      setStudents(s.data as Student[]);
      const initMap: Record<string, string> = {};
      s.data.forEach((st: Student) => initMap[st.id] = "0");
      setGradesMap(initMap);
    } catch (e) {
      logger.error(e);
    }
    setLoading(false);
  };

  const handleScoreChange = (studentId: string, val: string) => {
    setGradesMap(prev => ({...prev, [studentId]: val}));
  };

  const handleSaveGrades = async () => {
    if (!auth.currentUser) return;
    setLoading(true);
    try {
      const result = saveGradesSchema.parse({
        groupId: selectedGroupId,
        examTitle,
        examDate,
        maxScore: Number(maxScore),
        gradesMap
      });
      await saveGradesBatch(result.groupId, result.examTitle, result.examDate, result.maxScore, result.gradesMap || {});
      toast.success("تم حفظ درجات الاختبار بنجاح!");
      setExamTitle("");
    } catch(err: unknown) {
      const e = err as z.ZodError | Error;
      if (e instanceof z.ZodError) {
        toast.error(e.errors[0].message);
      } else {
        toast.error("حدث خطأ أثناء الحفظ");
        logger.error(e);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto space-y-6 text-right">
        <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 text-right">الشهادات والدرجات</h2>
          <span className="text-sm text-slate-500 font-medium">تسجيل درجات الطلاب في الاختبارات</span>
        </div>

        <Card className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50 border-b border-slate-100">
             <CardTitle className="text-lg text-slate-900 font-bold">إعداد اختبار جديد</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-2 col-span-1 md:col-span-1">
                <label className="font-bold text-slate-700 text-sm">التاريخ</label>
                <Input type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} dir="ltr" className="text-right h-12 border-slate-200 rounded-xl" />
              </div>
              <div className="space-y-2 col-span-1 md:col-span-1">
                <label className="font-bold text-slate-700 text-sm">النهاية العظمى</label>
                <Input type="number" value={maxScore} onChange={(e) => setMaxScore(e.target.value)} className="text-right h-12 border-slate-200 rounded-xl font-mono text-lg" />
              </div>
              <div className="space-y-2 col-span-1 md:col-span-2">
                <label className="font-bold text-slate-700 text-sm">اسم الاختبار (مثال: امتحان شهر أكتوبر)</label>
                <Input value={examTitle} onChange={(e) => setExamTitle(e.target.value)} placeholder="اسم الاختبار..." className="h-12 border-slate-200 focus-visible:ring-indigo-600 rounded-xl" />
              </div>
              <div className="space-y-2 col-span-1 md:col-span-4 mt-2">
                <label className="font-bold text-slate-700 text-sm">اختر المجموعة لتسجيل الدرجات</label>
                <Select value={selectedGroupId} onValueChange={setSelectedGroupId} dir="rtl">
                  <SelectTrigger className="text-right flex flex-row-reverse justify-between w-full md:w-1/2 h-12 border-slate-200 rounded-xl">
                    <SelectValue placeholder="اختر المجموعة" />
                  </SelectTrigger>
                  <SelectContent dir="rtl">
                    {groups.map(g => (
                      <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {selectedGroupId && students.length > 0 && (
          <Card className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <CardHeader className="flex flex-row justify-between items-center text-right bg-white border-b border-slate-100 p-6 sticky top-0">
              <CardTitle className="text-lg font-bold text-slate-900">كشف الدرجات - {groups.find(g=>g.id===selectedGroupId)?.name}</CardTitle>
              <Button onClick={handleSaveGrades} disabled={loading} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 h-10 rounded-lg">
                {loading ? "جاري الحفظ..." : "حفظ الدرجات كاملة"}
              </Button>
            </CardHeader>
            <CardContent className="p-0">
               <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4 font-bold border-b border-slate-100 w-16 text-center">الترتيب</th>
                      <th className="px-6 py-4 font-bold border-b border-slate-100">اسم الطالب</th>
                      <th className="px-6 py-4 font-bold border-b border-slate-100 w-32 text-center">الدرجة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {students.map((s, index) => (
                      <tr key={s.id} className="hover:bg-slate-50/50 transition-colors bg-white">
                        <td className="px-6 py-4 font-mono text-center text-slate-400 font-bold">{index + 1}</td>
                        <td className="px-6 py-4 font-bold text-slate-800">{s.name}</td>
                        <td className="px-6 py-4 flex justify-center">
                          <Input 
                            type="number" 
                            min="0"
                            max={maxScore}
                            value={gradesMap[s.id]} 
                            onChange={(e) => handleScoreChange(s.id, e.target.value)} 
                            className="w-20 text-center font-bold font-mono h-10 border-slate-200 focus-visible:ring-indigo-600 rounded-lg"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
