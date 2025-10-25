'use client';

import { firebaseConfig } from '@/firebase/config';
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { initializeAppCheck, ReCaptchaV3Provider, AppCheck } from 'firebase/app-check';

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
  let firebaseApp: FirebaseApp;
  let appCheck: AppCheck | null = null;

  // This is a special variable that Vite/Next.js makes available to client-side code.
  // It's 'development' when running `next dev` and 'production' when running `next build`.
  // It allows using a debug token for App Check in development.
  if (process.env.NODE_ENV === 'development' && typeof window !== 'undefined') {
    // @ts-ignore
    window.FIREBASE_APPCHECK_DEBUG_TOKEN = '01234567-89AB-CDEF-0123-456789ABCDEF';
  }

  if (getApps().length === 0) {
    firebaseApp = initializeApp(firebaseConfig);
    
    if (typeof window !== 'undefined') {
      // Initialize App Check
      appCheck = initializeAppCheck(firebaseApp, {
        provider: new ReCaptchaV3Provider('6Ldv8uopAAAAAH4kO3f5aG4jS3B5uC5l-xG5b-5F'),
        isTokenAutoRefreshEnabled: true
      });
    }
  } else {
    firebaseApp = getApp();
    if (typeof window !== 'undefined') {
      // It's possible App Check was already initialized.
      // We retrieve the existing instance.
      try {
        // This is a bit of a workaround to get the app check instance
        // without having a dedicated getAppCheck function.
        appCheck = initializeAppCheck(firebaseApp, {
            provider: new ReCaptchaV3Provider('6Ldv8uopAAAAAH4kO3f5aG4jS3B5uC5l-xG5b-5F'),
            isTokenAutoRefreshEnabled: true
        });
      } catch (e) {
        // Initialize if it has not been.
        appCheck = initializeAppCheck(firebaseApp, {
            provider: new ReCaptchaV3Provider('6Ldv8uopAAAAAH4kO3f5aG4jS3B5uC5l-xG5b-5F'),
            isTokenAutoRefreshEnabled: true
        });
      }
    }
  }

  return getSdks(firebaseApp, appCheck);
}

export function getSdks(firebaseApp: FirebaseApp, appCheck: AppCheck | null) {
  return {
    firebaseApp,
    auth: getAuth(firebaseApp),
    firestore: getFirestore(firebaseApp),
    appCheck
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
