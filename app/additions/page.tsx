"use client";
import { AppShell } from "@/components/layout/app-shell";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useEffect, useRef } from "react";
import { addGroup, getGroups, addStudent, getStudents } from "@/lib/db";
import { toast } from "sonner";
import { Search, Printer } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

export default function AdditionsPage() {
  const [groups, setGroups] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  // Form states
  const [groupName, setGroupName] = useState("");
  const [groupTime, setGroupTime] = useState("");
  
  const [studentName, setStudentName] = useState("");
  const [studentCode, setStudentCode] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [printingStudent, setPrintingStudent] = useState<any>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const g = await getGroups();
      setGroups(g);
      const s = await getStudents();
      setStudents(s);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupName) return;
    setLoading(true);
    try {
      await addGroup(groupName, groupTime);
      toast.success("تمت إضافة المجموعة بنجاح");
      setGroupName("");
      setGroupTime("");
      loadData();
    } catch (e) {
      toast.error("حدث خطأ");
      console.error(e);
    }
    setLoading(false);
  };

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !selectedGroupId) return;
    setLoading(true);
    try {
      await addStudent({
        name: studentName,
        studentCode: studentCode || undefined,
        groupId: selectedGroupId,
        phone: studentPhone || undefined,
        parentPhone: parentPhone || undefined,
      });
      toast.success("تمت إضافة الطالب بنجاح");
      setStudentName("");
      setStudentCode("");
      setStudentPhone("");
      setParentPhone("");
      loadData();
    } catch (e) {
      toast.error("حدث خطأ");
      console.error(e);
    }
    setLoading(false);
  };

  const filteredStudents = students.filter(s => 
    s.name.includes(searchQuery) || 
    (s.studentCode && s.studentCode.includes(searchQuery))
  );

  return (
    <AppShell>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 text-right">الإضافات والبيانات الأساسية</h2>
          <span className="text-sm text-slate-500 font-medium">إضافة مجموعات وطلاب وبحث</span>
        </div>
        
        <Tabs defaultValue="students" className="w-full" dir="rtl">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-white border border-slate-200 h-14 rounded-xl p-1 shadow-sm">
            <TabsTrigger value="students" className="rounded-lg data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-700 data-[state=active]:shadow-none font-bold">إضافة طالب</TabsTrigger>
            <TabsTrigger value="groups" className="rounded-lg data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-700 data-[state=active]:shadow-none font-bold">إضافة مجموعة</TabsTrigger>
            <TabsTrigger value="search" className="rounded-lg data-[state=active]:bg-indigo-50 data-[state=active]:text-indigo-700 data-[state=active]:shadow-none font-bold">بحث شامل</TabsTrigger>
          </TabsList>
          
          <TabsContent value="students">
            <Card className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <CardHeader className="bg-slate-50 border-b border-slate-100 text-right">
                <CardTitle className="text-lg text-slate-900 font-bold">تسجيل طالب جديد</CardTitle>
                <CardDescription className="text-slate-500 font-medium">أدخل بيانات الطالب والمجموعة المراد التسكين بها.</CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleAddStudent} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-right">
                    <div className="space-y-2">
                      <Label htmlFor="studentName" className="font-bold text-slate-700">اسم الطالب</Label>
                      <Input id="studentName" value={studentName} onChange={v => setStudentName(v.target.value)} required className="h-12 border-slate-200 focus-visible:ring-indigo-600 rounded-xl" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="studentCode" className="font-bold text-slate-700">كود الطالب (اختياري)</Label>
                      <Input id="studentCode" value={studentCode} onChange={v => setStudentCode(v.target.value)} className="h-12 border-slate-200 focus-visible:ring-indigo-600 rounded-xl" />
                    </div>
                    <div className="space-y-2 text-right dir-rtl">
                      <Label htmlFor="groupSelect" className="font-bold text-slate-700">اختر المجموعة</Label>
                      <Select value={selectedGroupId} onValueChange={setSelectedGroupId} required dir="rtl">
                        <SelectTrigger className="text-right flex flex-row-reverse justify-between h-12 border-slate-200 rounded-xl">
                          <SelectValue placeholder="اختر..." />
                        </SelectTrigger>
                        <SelectContent dir="rtl">
                          {groups.map(g => (
                            <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="font-bold text-slate-700">رقم هاتف الطالب (اختياري)</Label>
                      <Input id="phone" value={studentPhone} onChange={v => setStudentPhone(v.target.value)} dir="ltr" className="h-12 border-slate-200 focus-visible:ring-indigo-600 rounded-xl text-left" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="parentPhone" className="font-bold text-slate-700">رقم هاتف ولي الأمر (اختياري)</Label>
                      <Input id="parentPhone" value={parentPhone} onChange={v => setParentPhone(v.target.value)} dir="ltr" className="h-12 border-slate-200 focus-visible:ring-indigo-600 rounded-xl text-left" />
                    </div>
                  </div>
                  <Button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-14 rounded-xl text-base font-bold">حفظ البيانات</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="groups">
            <Card className="rounded-2xl border border-slate-200 shadow-sm max-w-2xl mx-auto overflow-hidden">
              <CardHeader className="bg-slate-50 border-b border-slate-100 text-right">
                <CardTitle className="text-lg text-slate-900 font-bold">إضافة مجموعة جديدة</CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleAddGroup} className="space-y-6 text-right">
                  <div className="space-y-2">
                    <Label htmlFor="groupName" className="font-bold text-slate-700">اسم المجموعة</Label>
                    <Input id="groupName" value={groupName} onChange={e => setGroupName(e.target.value)} placeholder="مثال: مجموعة السبت أولى ثانوي" required className="h-12 border-slate-200 focus-visible:ring-indigo-600 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="groupTime" className="font-bold text-slate-700">الموعد (اختياري)</Label>
                    <Input id="groupTime" value={groupTime} onChange={e => setGroupTime(e.target.value)} placeholder="مثال: 04:00 عصراً" className="h-12 border-slate-200 focus-visible:ring-indigo-600 rounded-xl" />
                  </div>
                  <Button type="submit" disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-14 rounded-xl text-base font-bold">إضافة المجموعة</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="search">
            <Card className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <CardContent className="p-0">
                <div className="p-6 border-b border-slate-100 bg-white">
                  <div className="relative text-right max-w-md">
                    <Search className="absolute right-4 top-3.5 h-5 w-5 text-slate-400" />
                    <Input 
                      placeholder="ابحث بالاسم، الكود، الرقم..." 
                      className="pr-12 text-right h-12 border-slate-200 focus-visible:ring-indigo-600 rounded-xl bg-slate-50"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>

                <div className="overflow-x-auto text-right">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                        <th className="px-6 py-4 font-bold border-b border-slate-100">اسم الطالب</th>
                        <th className="px-6 py-4 font-bold border-b border-slate-100">الكود</th>
                        <th className="px-6 py-4 font-bold border-b border-slate-100">المجموعة</th>
                        <th className="px-6 py-4 font-bold border-b border-slate-100">رقم الهاتف</th>
                        <th className="px-6 py-4 font-bold border-b border-slate-100 text-center">طباعة</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredStudents.length > 0 ? (
                        filteredStudents.map(s => {
                          const grp = groups.find(g => g.id === s.groupId);
                          return (
                            <tr key={s.id} className="hover:bg-slate-50/50 bg-white">
                              <td className="px-6 py-4 font-bold text-slate-800">{s.name}</td>
                              <td className="px-6 py-4 font-mono text-slate-500">{s.studentCode || '-'}</td>
                              <td className="px-6 py-4 text-slate-700 mb-0"><span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold">{grp?.name || '-'}</span></td>
                              <td className="px-6 py-4 dir-ltr text-right text-slate-600">{s.phone || s.parentPhone || '-'}</td>
                              <td className="px-6 py-4 text-center">
                                <Button 
                                  variant="outline" 
                                  size="sm" 
                                  className="h-8 gap-2 text-indigo-600 border-indigo-200 hover:bg-indigo-50"
                                  onClick={() => setPrintingStudent({...s, groupName: grp?.name})}
                                >
                                  <Printer className="w-4 h-4" />
                                  طباعة الكارت
                                </Button>
                              </td>
                            </tr>
                          )
                        })
                      ) : (
                        <tr>
                          <td colSpan={5} className="px-6 py-12 text-center text-slate-500 font-medium">لا يوجد بيانات مطابقة للبحث</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={!!printingStudent} onOpenChange={(open) => !open && setPrintingStudent(null)}>
        <DialogContent className="sm:max-w-md text-right" dir="rtl">
          <DialogHeader>
            <DialogTitle>طباعة كارت الطالب</DialogTitle>
          </DialogHeader>
          <div className="flex justify-center py-6 bg-slate-50 rounded-xl">
            {printingStudent && (
              <>
                <style>{`
                  @media print {
                    @page {
                      size: 85.6mm 53.98mm;
                      margin: 0;
                    }
                  }
                `}</style>
                <div className="print-visible w-[85.6mm] h-[53.98mm] bg-white border-2 border-indigo-600 rounded-xl flex items-center justify-between p-4 overflow-hidden shadow-sm relative print:shadow-none print:border-indigo-600 print:rounded-none">
                  <div className="absolute top-0 right-0 w-full h-2 bg-indigo-600"></div>
                  <div className="absolute top-2 right-4 text-xs font-bold text-indigo-900 opacity-30">أفق للبرمجيات</div>
                  <div className="flex flex-col h-full justify-center w-2/3 items-start relative z-10 pt-2">
                    <h3 className="font-bold text-lg text-slate-900 leading-tight border-b-2 border-indigo-100 pb-1 mb-2 w-full text-right">{printingStudent.name}</h3>
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-slate-500"><span className="text-indigo-600 ml-1">الكود:</span><span className="font-mono text-black">{printingStudent.studentCode || '-'}</span></p>
                      <p className="text-xs font-medium text-slate-500 truncate w-[50mm]"><span className="text-indigo-600 ml-1">المجموعة:</span>{printingStudent.groupName || '-'}</p>
                      {printingStudent.phone && (
                        <p className="text-xs font-medium text-slate-500"><span className="text-indigo-600 ml-1">الهاتف:</span><span className="font-mono text-black">{printingStudent.phone}</span></p>
                      )}
                    </div>
                  </div>
                  <div className="w-1/3 flex items-center justify-end relative z-10 p-2 bg-white rounded-lg border-2 border-indigo-50 shrink-0">
                    <QRCodeSVG 
                      value={printingStudent.studentCode || printingStudent.id} 
                      size={64} 
                      level="Q" 
                      includeMargin={false}
                      className="w-full h-auto"
                    />
                  </div>
                </div>
              </>
            )}
          </div>
          <DialogFooter className="sm:justify-start flex-row-reverse gap-2">
            <Button type="button" onClick={() => window.print()} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6">
              <Printer className="w-4 h-4 ml-2" />
              طباعة الكارت
            </Button>
            <Button type="button" variant="ghost" onClick={() => setPrintingStudent(null)}>
              إلغاء
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AppShell>
  )
}
