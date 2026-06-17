import { db, auth } from "@/lib/firebase";
import { collection, doc, setDoc, serverTimestamp } from "firebase/firestore";

export async function addAuditLog<T = unknown>(action: string, collectionName: string, documentId: string, previousData: T | null, newData: T | null) {
  if (!auth.currentUser) return;
  const auditRef = doc(collection(db, "auditLogs"));
  await setDoc(auditRef, {
    action,
    collectionName,
    documentId,
    previousData: previousData || null,
    newData: newData || null,
    userId: auth.currentUser.uid,
    timestamp: serverTimestamp()
  });
}
