// src/app/campus/[id]/actions.ts
'use server';

import { revalidatePath } from 'next/cache';

// Note: This is a mock action. In a real application, you would save the post to a database.
export async function createPost(formData: FormData) {
  const content = formData.get('content') as string;
  const campusId = formData.get('campusId') as string;

  if (!content || !campusId) {
    return {
      error: 'Content and campus ID are required.',
    };
  }

  console.log('New Post:', { content, campusId });

  // In a real app, you would add the new post to the `campuses` data here.
  // Since we are using mock data, we'll just revalidate the path to simulate a refresh.
  revalidatePath(`/campus/${campusId}`);
  return { success: true };
}
