"use client";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState, useEffect } from "react";
import { getGroups, getStudents, getStudentPayments } from "@/lib/db";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { logger } from "@/lib/logger";
import { Button } from "@/components/ui/button";
import { doc, collection, setDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "@/lib/firebase";
import { Printer } from "lucide-react";
import { paymentSchema } from "@/lib/validations";
import { z } from "zod";

import { Group, Student, Payment } from "@/lib/types";

export default function AccountsPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const [statementGroupId, setStatementGroupId] = useState("");
  const [statementStudentId, setStatementStudentId] = useState("");
  const [statementStudents, setStatementStudents] = useState<Student[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loadingPayments, setLoadingPayments] = useState(false);

  useEffect(() => {
    loadGroups();
  }, []);

  useEffect(() => {
    if (selectedGroupId) {
      loadStudentsForGroup(selectedGroupId, setStudents);
    } else {
      setStudents([]);
    }
  }, [selectedGroupId]);

  useEffect(() => {
    if (statementGroupId) {
      loadStudentsForGroup(statementGroupId, setStatementStudents);
    } else {
      setStatementStudents([]);
    }
  }, [statementGroupId]);

  useEffect(() => {
    if (statementStudentId) {
      loadPayments(statementStudentId);
    } else {
      setPayments([]);
    }
  }, [statementStudentId]);

  const loadGroups = async () => {
    try {
      const { data } = await getGroups();
      setGroups(data as Group[]);
    } catch (e) {
      logger.error(e);
    }
  };

  const loadStudentsForGroup = async (gId: string, setter: React.Dispatch<React.SetStateAction<Student[]>>) => {
    try {
      const s = await getStudents(gId, undefined, 500); // 500 as safe upper limit for dropdown
      setter(s.data as Student[]);
    } catch (e) {
      logger.error(e);
    }
  };

  const loadPayments = async (studentId: string) => {
    setLoadingPayments(true);
    try {
      const { data } = await getStudentPayments(studentId, undefined, 500);
      setPayments(data as Payment[]);
    } catch(e) {
      logger.error(e);
    }
    setLoadingPayments(false);
  }

  const handleAddPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;

    try {
      // Validate inputs
      const result = paymentSchema.parse({
        studentId: selectedStudentId,
        groupId: selectedGroupId,
        amount: Number(amount),
        date: new Date().toISOString().split('T')[0]
      });

      setLoading(true);
      const newRef = doc(collection(db, "payments"));
      await setDoc(newRef, {
        studentId: result.studentId,
        groupId: result.groupId,
        amount: result.amount,
        date: result.date,
        userId: auth.currentUser.uid,
        createdAt: serverTimestamp(),
        isDeleted: false,
        deletedAt: null
      });
      toast.success(`تم تسجيل دفع مبلغ ${amount} بنجاح`);
      setAmount("");
      setSelectedStudentId("");
      
      // Update payments if the statements tab is open for the same student
      if (statementStudentId === selectedStudentId) {
        loadPayments(selectedStudentId);
      }
    } catch (err: unknown) {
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

  const studentData = statementStudents.find(s => s.id === statementStudentId);
  const groupData = groups.find(g => g.id === statementGroupId);
  const totalAmount = payments.reduce((acc, p) => acc + (p.amount || 0), 0);

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-6 text-right">
        <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm print:hidden">
          <h2 className="text-xl font-bold text-slate-900 text-right">الحسابات والمدفوعات</h2>
          <span className="text-sm text-slate-500 font-medium">تسجيل مدفوعات الطلاب وكشف الحساب</span>
        </div>

        <Tabs defaultValue="add" className="w-full print:hidden" dir="rtl">
          <TabsList className="grid w-full grid-cols-2 mb-8 bg-white border border-slate-200 h-14 rounded-xl p-1 shadow-sm">
            <TabsTrigger value="add" className="rounded-lg data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-700 data-[state=active]:shadow-none font-bold">تسجيل دفع</TabsTrigger>
            <TabsTrigger value="statement" className="rounded-lg data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-700 data-[state=active]:shadow-none font-bold">كشف حساب</TabsTrigger>
          </TabsList>
          
          <TabsContent value="add">
            <Card className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50 border-b border-slate-100">
                 <CardTitle className="text-lg text-slate-900 font-bold">إضافة دفع جديد</CardTitle>
                 <CardDescription className="text-slate-500">تسجيل مدفوعات الطلاب (حصص أو شهر)</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleAddPayment} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 text-right dir-rtl">
                      <label className="font-bold text-slate-700 text-sm">اختر المجموعة</label>
                      <Select value={selectedGroupId} onValueChange={setSelectedGroupId} required dir="rtl">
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
                      <label className="font-bold text-slate-700 text-sm">اختر الطالب</label>
                      <Select value={selectedStudentId} onValueChange={setSelectedStudentId} disabled={!selectedGroupId} required dir="rtl">
                        <SelectTrigger className="text-right flex flex-row-reverse justify-between h-12 border-slate-200 rounded-xl">
                          <SelectValue placeholder="اختر الطالب" />
                        </SelectTrigger>
                        <SelectContent dir="rtl">
                          {students.map(s => (
                            <SelectItem key={s.id} value={s.id}>{s.name} - {s.studentCode}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2 max-w-[200px] mr-0 ml-auto">
                    <label className="font-bold text-slate-700 text-sm">المبلغ المدفوع</label>
                    <div className="flex items-center gap-2 relative">
                      <div className="absolute right-3 top-3.5 text-slate-400 font-mono text-sm font-bold">ج.م</div>
                      <Input 
                        type="number" 
                        value={amount} 
                        onChange={(e) => setAmount(e.target.value)} 
                        placeholder="200" 
                        required 
                        min={1}
                        className="text-right h-12 border-slate-200 pr-12 focus-visible:ring-indigo-600 rounded-xl"
                      />
                    </div>
                  </div>
                  
                  <Button type="submit" disabled={loading} className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 text-white h-14 rounded-xl text-base font-bold">
                    تسجيل الدفع
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="statement">
            <Card className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
              <CardHeader className="bg-slate-50 border-b border-slate-100">
                <CardTitle className="text-lg text-slate-900 font-bold">تحديد الطالب لكشف الحساب</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 text-right dir-rtl">
                    <label className="font-bold text-slate-700 text-sm">اختر المجموعة</label>
                    <Select value={statementGroupId} onValueChange={setStatementGroupId} dir="rtl">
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
                    <label className="font-bold text-slate-700 text-sm">اختر الطالب</label>
                    <Select value={statementStudentId} onValueChange={setStatementStudentId} disabled={!statementGroupId} dir="rtl">
                      <SelectTrigger className="text-right flex flex-row-reverse justify-between h-12 border-slate-200 rounded-xl">
                        <SelectValue placeholder="اختر الطالب" />
                      </SelectTrigger>
                      <SelectContent dir="rtl">
                        {statementStudents.map(s => (
                          <SelectItem key={s.id} value={s.id}>{s.name} - {s.studentCode}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {statementStudentId && studentData && (
              <div className="text-right">
                <div className="flex justify-end mb-4">
                  <Button 
                    onClick={() => window.print()} 
                    variant="outline"
                    className="gap-2 text-indigo-600 border-indigo-200 hover:bg-indigo-50 font-bold"
                  >
                    <Printer className="w-5 h-5" />
                    طباعة كشف الحساب
                  </Button>
                </div>
                {/* Print Statement Area */}
                <div className="print-visible relative">
                  <Card className="rounded-2xl border-2 border-slate-200 shadow-sm overflow-hidden bg-white max-w-4xl mx-auto w-full">
                    <CardHeader className="bg-indigo-50 border-b border-indigo-100 p-8 flex flex-row justify-between items-center text-right">
                      <div>
                        <h2 className="text-2xl font-bold text-indigo-900 mb-1">كشف حساب مستر / أفق للبرمجيات</h2>
                        <span className="text-sm font-medium text-slate-500">بيان بمدفوعات الطالب</span>
                      </div>
                      <div className="w-16 h-16 bg-white border-2 border-indigo-100 rounded-xl flex items-center justify-center shadow-sm">
                        <div className="w-8 h-8 bg-indigo-600 rounded-sm rotate-45"></div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-8">
                      <div className="grid grid-cols-2 gap-6 mb-8 text-right bg-slate-50 p-6 rounded-xl border border-slate-100">
                        <div>
                          <p className="text-sm font-medium text-slate-500 mb-1">اسم الطالب</p>
                          <p className="text-lg font-bold text-slate-900">{studentData.name}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-500 mb-1">كود الطالب</p>
                          <p className="text-lg font-mono text-slate-900">{studentData.studentCode || '-'}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-500 mb-1">المجموعة</p>
                          <p className="text-lg font-bold text-slate-900">{groupData?.name || '-'}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-500 mb-1">تاريخ الكشف</p>
                          <p className="text-lg font-mono text-slate-900">{new Date().toISOString().split('T')[0]}</p>
                        </div>
                      </div>
                      
                      <div className="mb-6 relative">
                         <div className="overflow-hidden border border-slate-200 rounded-xl">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="bg-slate-100 text-slate-600 text-xs uppercase tracking-wider">
                                <th className="px-6 py-4 font-bold border-b border-slate-200 text-center w-16">#</th>
                                <th className="px-6 py-4 font-bold border-b border-slate-200 text-right">التاريخ</th>
                                <th className="px-6 py-4 font-bold border-b border-slate-200 text-right w-32">المبلغ المدفوع (ج.م)</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {loadingPayments ? (
                                <tr>
                                  <td colSpan={3} className="px-6 py-8 text-center text-slate-500">جاري التحميل...</td>
                                </tr>
                              ) : payments.length > 0 ? (
                                payments.map((p, index) => (
                                  <tr key={p.id} className="bg-white">
                                    <td className="px-6 py-4 font-mono text-center text-slate-400 font-bold">{payments.length - index}</td>
                                    <td className="px-6 py-4 font-mono text-slate-700 font-medium">{p.date}</td>
                                    <td className="px-6 py-4 font-bold text-indigo-700 font-mono text-right">{p.amount}</td>
                                  </tr>
                                ))
                              ) : (
                                <tr>
                                  <td colSpan={3} className="px-6 py-8 text-center text-slate-500">لا يوجد مدفوعات مسجلة</td>
                                </tr>
                              )}
                            </tbody>
                            <tfoot className="bg-slate-50 font-bold border-t border-slate-200">
                              <tr>
                                <td colSpan={2} className="px-6 py-4 text-left text-slate-600">الإجمالي:</td>
                                <td className="px-6 py-4 text-indigo-900 font-mono text-xl">{totalAmount}</td>
                              </tr>
                            </tfoot>
                          </table>
                         </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AppShell>
  );
}
