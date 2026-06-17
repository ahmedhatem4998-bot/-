"use client";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, User } from "firebase/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Dashboard from "./dashboard/page";
import { Loader2 } from "lucide-react";
import { logger } from "@/lib/logger";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (e) {
      logger.error(e);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F8FAFC]">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#F8FAFC]">
        <Card className="w-[400px] border-slate-200 shadow-sm rounded-2xl">
          <CardHeader className="text-center pt-8">
            <div className="mx-auto w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mb-4">
              <div className="w-6 h-6 bg-white rounded-sm rotate-45"></div>
            </div>
            <CardTitle className="text-2xl font-bold text-indigo-900">أفق للبرمجيات</CardTitle>
            <CardDescription className="text-slate-500 text-sm mt-2">تسجيل الدخول للنظام</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center pb-8 pt-4">
            <Button onClick={loginWithGoogle} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl h-12">
              تسجيل الدخول باستخدام جوجل
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Redirect or show dashboard
  return <Dashboard />;
}
