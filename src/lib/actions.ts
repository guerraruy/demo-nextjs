'use server';

import { revalidatePath, revalidateTag } from 'next/cache';

interface FormState {
  message: string;
  success: boolean;
}

export async function submitForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  // Basic validation
  if (!name || name.length < 2) {
    return {
      message: 'Name must be at least 2 characters long.',
      success: false,
    };
  }

  if (!email || !email.includes('@')) {
    return {
      message: 'Please enter a valid email address.',
      success: false,
    };
  }

  // Simulate successful submission
  console.log('Form submitted:', { name, email, message });

  return {
    message: `Thank you, ${name}! Your message has been received.`,
    success: true,
  };
}

export async function revalidateData(path: string): Promise<void> {
  revalidatePath(path);
}

export async function revalidateByTag(tag: string): Promise<void> {
  revalidateTag(tag);
}

export async function incrementCounter(currentValue: number): Promise<number> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return currentValue + 1;
}

export async function decrementCounter(currentValue: number): Promise<number> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  return currentValue - 1;
}
