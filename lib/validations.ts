import { z } from "zod";

export const addGroupSchema = z.object({
  name: z.string().min(1, "اسم المجموعة مطلوب"),
  time: z.string().min(1, "وقت المجموعة مطلوب"),
});

export const addStudentSchema = z.object({
  name: z.string().min(1, "اسم الطالب مطلوب"),
  studentCode: z.string().optional(),
  phone: z.string().optional(),
  parentPhone: z.string().optional(),
  groupId: z.string().min(1, "يجب اختيار المجموعة"),
});

export const paymentSchema = z.object({
  studentId: z.string().min(1, "الطالب مطلوب"),
  groupId: z.string().min(1, "المجموعة مطلوبة"),
  amount: z.number().min(1, "المبلغ المدفوع يجب أن يكون أكبر من 0"),
  date: z.string().min(1, "تاريخ الدفع مطلوب"),
});

export const saveGradesSchema = z.object({
  groupId: z.string().min(1, "المجموعة مطلوبة"),
  examTitle: z.string().min(1, "اسم الاختبار مطلوب"),
  examDate: z.string().min(1, "تاريخ الاختبار مطلوب"),
  maxScore: z.number().min(1, "الدرجة النهائية يجب أن تكون أكبر من 0"),
  gradesMap: z.record(z.string(), z.string()).optional(),
});
