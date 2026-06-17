import { Timestamp } from "firebase/firestore";

export interface Group {
  id: string;
  name: string;
  time: string;
  userId: string;
  createdAt: Timestamp;
}

export interface Student {
  id: string;
  name: string;
  studentCode?: string;
  phone?: string;
  parentPhone?: string;
  groupId: string;
  groupName?: string;
  userId: string;
  createdAt: Timestamp;
}

export interface Payment {
  id: string;
  studentId: string;
  groupId: string;
  amount: number;
  date: string;
  userId: string;
  createdAt: Timestamp;
}

export interface Attendance {
  id: string;
  studentId: string;
  groupId: string;
  date: string;
  status: 'present' | 'absent';
  userId: string;
  createdAt: Timestamp;
}

export interface Grade {
  id: string;
  studentId: string;
  groupId: string;
  title: string;
  score: number;
  maxScore: number;
  date: string;
  userId: string;
  createdAt: Timestamp;
}
