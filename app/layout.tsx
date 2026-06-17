import type {Metadata} from 'next';
import './globals.css';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Toaster } from 'sonner';

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: 'YAFA Student Management',
  description: 'Management System for Teachers',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="ar" className={cn("font-sans bg-[#F8FAFC]", geist.variable)} dir="rtl">
      <body suppressHydrationWarning>
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
