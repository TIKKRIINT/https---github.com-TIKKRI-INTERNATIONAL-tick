'use server';

import { z } from 'zod';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { getApp, getApps, initializeApp, cert } from 'firebase-admin/app';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { config } from 'dotenv';

config();

// Helper function to initialize Firebase Admin SDK safely.
// It ensures initialization happens only once.
const initializeAdminApp = () => {
  if (getApps().length > 0) {
    return getApp();
  }

  const firebaseAdminConfig = {
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  };
  
  if (!firebaseAdminConfig.projectId || !firebaseAdminConfig.clientEmail || !firebaseAdminConfig.privateKey) {
    throw new Error('Firebase Admin SDK configuration is missing. Make sure environment variables are set.');
  }

  return initializeApp({
    credential: cert({
        project_id: firebaseAdminConfig.projectId,
        client_email: firebaseAdminConfig.clientEmail,
        private_key: firebaseAdminConfig.privateKey,
    })
  });
};


const ProfileSchema = z.object({
  firstName: z.string().min(1, 'First name is required.'),
  lastName: z.string().min(1, 'Last name is required.'),
});

export type FormState = {
  message: string | null;
  errors: {
    firstName?: string[];
    lastName?: string[];
    _form?: string[];
  } | null;
};

export async function updateProfile(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const sessionCookie = cookies().get('__session')?.value || '';

  if (!sessionCookie) {
    // This is an unlikely case if the user is on the profile page,
    // but it's good practice to check.
    return {
      message: 'Not authenticated.',
      errors: { _form: ['You must be logged in to update your profile.'] },
    };
  }

  const validatedFields = ProfileSchema.safeParse({
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Validation failed.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    // Initialize the app here, right before it's needed.
    initializeAdminApp();
    const { firstName, lastName } = validatedFields.data;
    
    const decodedToken = await getAuth().verifySessionCookie(sessionCookie, true);
    const uid = decodedToken.uid;

    // Update Firebase Auth display name
    await getAuth().updateUser(uid, {
      displayName: `${firstName} ${lastName}`,
    });

    // Update Firestore user document
    const userRef = getFirestore().collection('users').doc(uid);
    await userRef.update({
      firstName,
      lastName,
    });
    
    // Revalidate paths to reflect changes immediately
    revalidatePath('/(app)/profile', 'page');
    revalidatePath('/(app)/layout', 'layout');


    return {
      message: 'Profile updated successfully!',
      errors: null,
    };
  } catch (error) {
    console.error('Error updating profile:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'An unknown error occurred.';
    return {
      message: 'Failed to update profile.',
      errors: { _form: [errorMessage] },
    };
  }
}
