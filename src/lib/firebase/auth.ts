"use server";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "./config";
import { z } from "zod";

const AuthSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type AuthInput = z.infer<typeof AuthSchema>;

export async function signUpWithEmail(data: AuthInput) {
  try {
    const validation = AuthSchema.safeParse(data);
    if (!validation.success) {
      return { success: false, error: "Invalid input." };
    }
    const { email, password } = validation.data;
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    return { success: true, userId: userCredential.user.uid };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function signInWithEmail(data: AuthInput) {
  try {
    const validation = AuthSchema.safeParse(data);
    if (!validation.success) {
      return { success: false, error: "Invalid input." };
    }
    const { email, password } = validation.data;
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    return { success: true, userId: userCredential.user.uid };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function signOutUser() {
  try {
    await signOut(auth);
    return { success: true, error: null };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}
