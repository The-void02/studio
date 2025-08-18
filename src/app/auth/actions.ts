'use server';

import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { z } from 'zod';
import { redirect } from 'next/navigation';

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters long"),
});

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export async function signUp(prevState: any, formData: FormData) {
  const result = signUpSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!result.success) {
    return { error: result.error.flatten().fieldErrors };
  }

  try {
    await createUserWithEmailAndPassword(auth, result.data.email, result.data.password);
  } catch (error: any) {
    return { error: { _form: [error.message] } };
  }

  redirect('/');
}

export async function signIn(prevState: any, formData: FormData) {
  const result = signInSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!result.success) {
    return { error: result.error.flatten().fieldErrors };
  }

  try {
    await signInWithEmailAndPassword(auth, result.data.email, result.data.password);
  } catch (error: any) {
     if (error.code === 'auth/invalid-credential') {
      return { error: { _form: ['Invalid email or password.'] } };
    }
    return { error: { _form: [error.message] } };
  }

  redirect('/');
}
