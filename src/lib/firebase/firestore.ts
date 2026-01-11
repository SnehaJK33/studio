"use server";

import { collection, addDoc, query, where, getDocs, Timestamp, orderBy } from "firebase/firestore";
import { db } from "./config";
import { JournalEntry } from "../types";

export async function addJournalEntry(userId: string, content: string) {
  try {
    const docRef = await addDoc(collection(db, "journals"), {
      userId,
      content,
      createdAt: Timestamp.now(),
    });
    return { success: true, id: docRef.id };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getJournalEntries(userId: string): Promise<{ success: boolean; entries?: JournalEntry[]; error?: string }> {
  try {
    const q = query(
      collection(db, "journals"),
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );
    const querySnapshot = await getDocs(q);
    const entries: JournalEntry[] = [];
    querySnapshot.forEach((doc) => {
      entries.push({ id: doc.id, ...doc.data() } as JournalEntry);
    });
    return { success: true, entries };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
