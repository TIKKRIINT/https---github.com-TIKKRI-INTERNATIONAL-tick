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

  if (getApps().length === 0) {
    firebaseApp = initializeApp(firebaseConfig);
  } else {
    firebaseApp = getApp();
  }

  if (typeof window !== 'undefined') {
    // This is the correct way to enable debug mode for App Check locally.
    // It must be set on the window object BEFORE initializeAppCheck is called.
    if (process.env.NODE_ENV === 'development') {
      (window as any).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
    }

    // Initialize App Check
    appCheck = initializeAppCheck(firebaseApp, {
      // TODO: Replace with your reCAPTCHA v3 site key from the Firebase console.
      provider: new ReCaptchaV3Provider('6Ldv8uopAAAAAH4kO3f5aG4jS3B5uC5l-xG5b-5F'),
      isTokenAutoRefreshEnabled: true
    });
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