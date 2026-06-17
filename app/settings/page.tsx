"use client";
import { AppShell } from "@/components/layout/app-shell";
import { Settings, Save, Bell, Shield, Database, School } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-8 text-right">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 leading-tight mb-1">إعدادات النظام</h2>
          <p className="text-slate-500 font-medium text-sm">إدارة تفضيلات وتكوينات المركز التعليمي</p>
        </div>

        <div className="grid gap-8">
          {/* General info */}
          <Card className="rounded-2xl border-slate-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50 border-b border-slate-100 text-right space-y-1">
              <CardTitle className="flex items-center justify-end gap-2 text-lg font-bold">
                تكوين المركز <School className="w-5 h-5 text-blue-600"/>
              </CardTitle>
              <CardDescription className="font-medium text-slate-500">اسم المركز والشعار والمعلومات الأساسية</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                <div className="space-y-2 text-right dir-rtl">
                  <label className="font-bold text-slate-700 text-sm">رقم الهاتف الأساسي</label>
                  <Input defaultValue="01012345678" dir="rtl" className="text-right h-11" />
                </div>
                <div className="space-y-2 text-right dir-rtl">
                  <label className="font-bold text-slate-700 text-sm">اسم المركز التعليمي</label>
                  <Input defaultValue="مركز التفوق التعليمي" dir="rtl" className="text-right h-11 font-bold" />
                </div>
              </div>
              <div className="space-y-2 text-right dir-rtl">
                <label className="font-bold text-slate-700 text-sm">العنوان</label>
                <Input defaultValue="القاهرة، مدينة نصر" dir="rtl" className="text-right h-11" />
              </div>
            </CardContent>
          </Card>

          {/* Preferences */}
          <Card className="rounded-2xl border-slate-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50 border-b border-slate-100 text-right space-y-1">
              <CardTitle className="flex items-center justify-end gap-2 text-lg font-bold">
                الخيارات والتنبيهات <Bell className="w-5 h-5 text-blue-600"/>
              </CardTitle>
              <CardDescription className="font-medium text-slate-500">إدارة الإشعارات والرسائل المتأخرة</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between py-2">
                <div className="text-right">
                  <h4 className="font-bold text-slate-800">إرسال رسائل غياب تلقائية</h4>
                  <p className="text-sm text-slate-500 font-medium">واتساب أو SMS لولي الأمر عند غياب الطالب</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-2 border-t border-slate-100">
                <div className="text-right">
                  <h4 className="font-bold text-slate-800">تنبيهات استحقاق الدفع</h4>
                  <p className="text-sm text-slate-500 font-medium">إشعار للمدير والطلاب بالدفعات المتأخرة يوم 1 في الشهر</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          {/* Security */}
          <Card className="rounded-2xl border-slate-200 shadow-sm overflow-hidden">
            <CardHeader className="bg-slate-50 border-b border-slate-100 text-right space-y-1">
              <CardTitle className="flex items-center justify-end gap-2 text-lg font-bold text-rose-600">
                الأمان والنسخ الاحتياطي <Shield className="w-5 h-5"/>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between py-2">
                <Button variant="outline" className="font-bold border-slate-200 text-slate-700">تغيير كلمة المرور</Button>
                <div className="text-right">
                  <h4 className="font-bold text-slate-800">كلمة المرور وصلاحيات الدخول</h4>
                  <p className="text-sm text-slate-500 font-medium">تحديث أمان الحساب الخاص بالمدير</p>
                </div>
              </div>
              <div className="flex items-center justify-between py-2 border-t border-slate-100">
                <Button className="font-bold bg-slate-900 text-white hover:bg-slate-800 gap-2"><Database className="w-4 h-4"/> إنشاء نسخة احتياطية</Button>
                <div className="text-right">
                  <h4 className="font-bold text-slate-800">نسخ البيانات احتياطياً</h4>
                  <p className="text-sm text-slate-500 font-medium">الاحتفاظ بنسخة من قوائم الطلاب والمصروفات</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end pt-4 pb-12">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white font-bold h-12 px-10 rounded-xl gap-2 text-lg">
            <Save className="w-5 h-5" />
            حفظ التعديلات
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
