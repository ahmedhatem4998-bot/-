import { db, auth } from "./firebase";
import { collection, doc, setDoc, updateDoc, getDocs, getDoc, query, where, orderBy, limit, deleteDoc, serverTimestamp, writeBatch, startAfter, DocumentData, QueryDocumentSnapshot } from "firebase/firestore";

export async function addGroup(name: string, time: string) {
  if (!auth.currentUser) throw new Error("Not authenticated");
  const newRef = doc(collection(db, "groups"));
  await setDoc(newRef, {
    name,
    time,
    userId: auth.currentUser.uid,
    createdAt: serverTimestamp(),
    isDeleted: false,
    deletedAt: null
  });
  return newRef.id;
}

export async function deleteGroup(groupId: string) {
  if (!auth.currentUser) throw new Error("Not authenticated");
  
  const refsToUpdate = [];
  refsToUpdate.push(doc(db, "groups", groupId));

  const collectionsToCascade = ["students", "payments", "grades", "attendance"];
  
  for (const coll of collectionsToCascade) {
    const q = query(collection(db, coll), where("groupId", "==", groupId), where("userId", "==", auth.currentUser.uid));
    const snap = await getDocs(q);
    snap.docs.forEach(d => refsToUpdate.push(d.ref));
  }

  for (let i = 0; i < refsToUpdate.length; i += 500) {
    const batch = writeBatch(db);
    const chunk = refsToUpdate.slice(i, i + 500);
    chunk.forEach(ref => {
      batch.update(ref, {
        isDeleted: true,
        deletedAt: serverTimestamp()
      });
    });
    await batch.commit();
  }
}

export async function getGroups(lastDoc?: QueryDocumentSnapshot<DocumentData>, pageSize: number = 50) {
  if (!auth.currentUser) return { data: [], lastDoc: undefined };
  let q = query(
    collection(db, "groups"),
    where("userId", "==", auth.currentUser.uid),
    where("isDeleted", "==", false),
    orderBy("createdAt", "desc"),
    limit(pageSize)
  );

  if (lastDoc) {
    q = query(q, startAfter(lastDoc));
  }

  const snap = await getDocs(q);
  const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  return { 
    data, 
    lastDoc: snap.docs[snap.docs.length - 1] 
  };
}

export async function addStudent(data: { name: string; studentCode?: string; phone?: string; parentPhone?: string; groupId: string; }) {
  if (!auth.currentUser) throw new Error("Not authenticated");
  const newRef = doc(collection(db, "students"));
  await setDoc(newRef, {
    ...data,
    userId: auth.currentUser.uid,
    createdAt: serverTimestamp(),
    isDeleted: false,
    deletedAt: null
  });
  return newRef.id;
}

export async function deleteStudent(studentId: string) {
  if (!auth.currentUser) throw new Error("Not authenticated");
  const refsToUpdate = [];
  refsToUpdate.push(doc(db, "students", studentId));

  const collectionsToCascade = ["payments", "grades", "attendance"];
  
  for (const coll of collectionsToCascade) {
    const q = query(collection(db, coll), where("studentId", "==", studentId), where("userId", "==", auth.currentUser.uid));
    const snap = await getDocs(q);
    snap.docs.forEach(d => refsToUpdate.push(d.ref));
  }

  for (let i = 0; i < refsToUpdate.length; i += 500) {
    const batch = writeBatch(db);
    const chunk = refsToUpdate.slice(i, i + 500);
    chunk.forEach(ref => {
      batch.update(ref, {
        isDeleted: true,
        deletedAt: serverTimestamp()
      });
    });
    await batch.commit();
  }
}

export async function getStudents(groupId?: string, lastDoc?: QueryDocumentSnapshot<DocumentData>, pageSize: number = 50) {
  if (!auth.currentUser) return { data: [], lastDoc: undefined };
  let q = query(
    collection(db, "students"), 
    where("userId", "==", auth.currentUser.uid),
    where("isDeleted", "==", false),
    orderBy("createdAt", "desc"),
    limit(pageSize)
  );
  if (groupId) {
    q = query(
      collection(db, "students"), 
      where("userId", "==", auth.currentUser.uid), 
      where("groupId", "==", groupId),
      where("isDeleted", "==", false),
      orderBy("createdAt", "desc"),
      limit(pageSize)
    );
  }
  
  if (lastDoc) {
     q = query(q, startAfter(lastDoc));
  }
  
  const snap = await getDocs(q);
  const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  return { 
    data, 
    lastDoc: snap.docs[snap.docs.length - 1] 
  };
}

export async function getStudentPayments(studentId: string, lastDoc?: QueryDocumentSnapshot<DocumentData>, pageSize: number = 50) {
  if (!auth.currentUser) return { data: [], lastDoc: undefined };
  let q = query(
    collection(db, "payments"),
    where("studentId", "==", studentId),
    where("userId", "==", auth.currentUser.uid),
    where("isDeleted", "==", false),
    orderBy("date", "desc"),
    limit(pageSize)
  );
  
  if (lastDoc) {
     q = query(q, startAfter(lastDoc));
  }

  const snap = await getDocs(q);
  const payments = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  return { 
    data: payments, 
    lastDoc: snap.docs[snap.docs.length - 1] 
  };
}

export async function saveGradesBatch(groupId: string, examTitle: string, examDate: string, maxScore: number, gradesMap: Record<string, string>) {
  if (!auth.currentUser) throw new Error("Not authenticated");
  const batch = writeBatch(db);
  for (const [studentId, scoreStr] of Object.entries(gradesMap)) {
    if (scoreStr !== undefined && scoreStr !== "") {
      const newRef = doc(collection(db, "grades"));
      batch.set(newRef, {
        studentId,
        groupId,
        title: examTitle,
        score: Number(scoreStr),
        maxScore,
        date: examDate,
        userId: auth.currentUser.uid,
        createdAt: serverTimestamp(),
        isDeleted: false,
        deletedAt: null
      });
    }
  }
  await batch.commit();
}

export async function registerAttendanceBatch(groupId: string, date: string, attendanceMap: Record<string, 'present'|'absent'>) {
  if (!auth.currentUser) throw new Error("Not authenticated");
  const batch = writeBatch(db);
  
  for (const [studentId, status] of Object.entries(attendanceMap)) {
    const newRef = doc(db, "attendance", `${studentId}_${date}`);
    batch.set(newRef, {
      studentId,
      groupId,
      date,
      status,
      userId: auth.currentUser.uid,
      createdAt: serverTimestamp(),
      isDeleted: false,
      deletedAt: null
    });
  }
  
  await batch.commit();
}

export async function registerAttendance(studentId: string, groupId: string, date: string, status: 'present'|'absent') {
  if (!auth.currentUser) throw new Error("Not authenticated");
  const newRef = doc(db, "attendance", `${studentId}_${date}`);
  await setDoc(newRef, {
    studentId,
    groupId,
    date,
    status,
    userId: auth.currentUser.uid,
    createdAt: serverTimestamp(),
    isDeleted: false,
    deletedAt: null
  });
}
