"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { logger } from "@/lib/logger";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logger.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6 w-full">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl border border-red-100 shadow-xl text-center space-y-6">
        <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-100">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-slate-800">حدث خطأ في النظام</h2>
        <p className="text-slate-500 font-medium text-sm leading-relaxed">
          نحن نعمل على إصلاح المشكلة. يرجى إعادة تحميل الصفحة أو المحاولة لاحقاً.
        </p>
        <div className="flex gap-4 w-full">
          <Button 
            onClick={() => window.location.reload()}
            variant="outline"
            className="w-1/2 h-12 rounded-xl font-bold text-slate-700 bg-white hover:bg-slate-50 border-slate-200"
          >
            تحديث الصفحة
          </Button>
          <Button 
            onClick={() => reset()}
            className="w-1/2 bg-red-600 hover:bg-red-700 h-12 rounded-xl font-bold text-white shadow-sm"
          >
            إعادة المحاولة
          </Button>
        </div>
      </div>
    </div>
  );
}
