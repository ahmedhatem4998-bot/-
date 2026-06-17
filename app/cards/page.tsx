"use client";
import { AppShell } from "@/components/layout/app-shell";
import { useState, useEffect } from "react";
import { getGroups, getStudents } from "@/lib/db";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QRCodeSVG } from "qrcode.react";
import { Printer, Settings2, Users } from "lucide-react";

import { Group, Student } from "@/lib/types";

export default function CardsPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState("");
  const [showQR, setShowQR] = useState(true);
  const [showBackground, setShowBackground] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (selectedGroupId) {
      loadStudentsForGroup(selectedGroupId);
    } else {
      setStudents([]);
    }
  }, [selectedGroupId]);

  const loadData = async () => {
    const { data: g } = await getGroups();
    setGroups(g as Group[]);
  };

  const loadStudentsForGroup = async (gId: string) => {
    const s = await getStudents(gId, undefined, 500);
    setStudents((s.data as Student[]).map((st: Student) => ({...st, groupName: groups.find(x => x.id === gId)?.name})));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AppShell>
      <div className="max-w-6xl mx-auto space-y-6 text-right">
        <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm print:hidden">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">تصميم وطباعة البطاقات</h2>
            <p className="text-slate-500 font-medium mt-1">قم بتخصيص ومعاينة بطاقات الطلاب قبل الطباعة</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="gap-2 h-10 border-slate-200 font-bold text-slate-700">
              <Settings2 className="w-4 h-4" />
              إعدادات التصميم
            </Button>
            <Button onClick={handlePrint} className="gap-2 h-10 bg-blue-600 hover:bg-blue-700 text-white font-bold">
              <Printer className="w-4 h-4" />
              طباعة الآن
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 print:hidden">
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 overflow-hidden">
              <div className="flex items-center gap-3 mb-6">
                <Users className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-slate-900">تحديد الطلاب</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 text-right dir-rtl">
                  <label className="font-bold text-slate-700 text-sm">المجموعة</label>
                  <Select value={selectedGroupId} onValueChange={setSelectedGroupId} dir="rtl">
                    <SelectTrigger className="text-right flex flex-row-reverse justify-between h-12 border-slate-200 rounded-xl">
                      <SelectValue placeholder="سلة جميع المجموعات" />
                    </SelectTrigger>
                    <SelectContent dir="rtl">
                      {groups.map(g => (
                        <SelectItem key={g.id} value={g.id}>{g.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 text-right dir-rtl">
                  <label className="font-bold text-slate-700 text-sm">نوع البطاقة</label>
                  <Select defaultValue="pvc_h" dir="rtl">
                    <SelectTrigger className="text-right flex flex-row-reverse justify-between h-12 border-slate-200 rounded-xl bg-slate-50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent dir="rtl">
                      <SelectItem value="pvc_h">بطاقة PVC (أفقية)</SelectItem>
                      <SelectItem value="pvc_v">بطاقة PVC (عمودية)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between items-center bg-blue-50/50 p-4 rounded-xl">
                <Button variant="link" className="text-blue-600 font-bold px-0 h-auto">تعديل التحديد</Button>
                <p className="text-sm font-medium text-slate-600">الطلاب المحددين: <span className="font-bold text-blue-700 font-mono text-base">{students.length}</span> طالب</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 overflow-hidden sticky top-6">
              <div className="flex items-center gap-3 mb-6">
                <Settings2 className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-slate-900">إعدادات الطباعة</h3>
              </div>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <Switch checked={showQR} onCheckedChange={setShowQR} />
                  <span className="font-medium text-sm text-slate-700">إظهار الباركود (QR)</span>
                </div>
                <div className="flex items-center justify-between">
                  <Switch checked={showBackground} onCheckedChange={setShowBackground} />
                  <span className="font-medium text-sm text-slate-700">خلفية البطاقة</span>
                </div>
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <label className="font-medium text-sm text-slate-700 block">الهوامش (مم)</label>
                  <Input type="number" defaultValue="2" className="text-right h-10 border-slate-200 rounded-lg max-w-[100px] mr-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Print Preview Area */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 print:hidden justify-end">معاينة الطباعة (A4)</h3>
          
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm min-h-[500px] flex flex-wrap justify-center gap-[10mm] print:border-none print:shadow-none print:p-0 print:bg-transparent">
             <style>{`
                @media print {
                  @page {
                    size: A4;
                    margin: 0;
                  }
                  body * { visibility: hidden; }
                  .print-cards-container, .print-cards-container * { visibility: visible; }
                  .print-cards-container {
                    position: absolute;
                    left: 0;
                    top: 0;
                    width: 100%;
                    display: flex;
                    flex-wrap: wrap;
                    gap: 5mm;
                    padding: 10mm;
                  }
                  .print-card-wrapper {
                    page-break-inside: avoid;
                  }
                }
             `}</style>
             <div className="print-cards-container flex flex-wrap justify-center gap-6 print:gap-[5mm]">
               {students.length > 0 ? students.map((st, i) => (
                 <div key={st.id} className="print-card-wrapper w-[85.6mm] h-[53.98mm] bg-white border border-slate-300 rounded-[1mm] flex flex-row overflow-hidden relative print:border-slate-800 shadow-sm print:shadow-none">
                    {/* Visual Card Design */}
                    {showBackground && (
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-white opacity-40"></div>
                    )}
                    <div className="absolute top-0 right-0 w-full h-[6mm] bg-blue-600"></div>
                    
                    <div className="flex-1 flex flex-col justify-center items-end text-right px-4 z-10 pt-4">
                      <h4 className="font-bold text-lg text-slate-900 mb-1">{st.name}</h4>
                      <p className="text-[9px] font-medium text-slate-500 mb-2">{st.groupName || '-'}</p>
                      <div className="space-y-0.5">
                        <p className="text-[10px] font-medium text-slate-700 whitespace-nowrap"><span className="text-blue-600 ml-1">الكود:</span><span className="font-mono text-[11px]">{st.studentCode || '-'}</span></p>
                        {st.phone && <p className="text-[10px] font-medium text-slate-700 whitespace-nowrap"><span className="text-blue-600 ml-1">هاتف:</span><span className="font-mono text-[11px]">{st.phone}</span></p>}
                      </div>
                      <p className="text-[8px] text-slate-400 mt-2 mt-auto pb-2">صالح للعام الدراسي 2024</p>
                    </div>

                    <div className="w-[30mm] flex flex-col items-center justify-between py-3 border-r border-slate-100 bg-white z-10 shrink-0">
                      <div className="w-[22mm] h-[22mm] bg-slate-100 rounded-[2mm] overflow-hidden border border-slate-200 flex items-center justify-center">
                        <img src={`https://ui-avatars.com/api/?name=${st.name}&background=f1f5f9&color=64748b&size=128&font-size=0.33`} className="w-full h-full object-cover" />
                      </div>
                      {showQR && (
                        <div className="mt-2 p-1 bg-white rounded border border-slate-200">
                          <QRCodeSVG 
                            value={st.studentCode || st.id} 
                            size={32} 
                            level="M" 
                            includeMargin={false}
                          />
                        </div>
                      )}
                    </div>
                    
                 </div>
               )) : (
                 <div className="text-center py-20 text-slate-400 font-medium w-full print:hidden">الرجاء اختيار مجموعة لمعاينة البطاقات</div>
               )}
             </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
