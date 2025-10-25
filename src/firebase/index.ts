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
        // Since getAppCheck(app) is not a direct import, we will re-initialize which is safe.
         appCheck = initializeAppCheck(firebaseApp, {
            provider: new ReCaptchaV3Provider('6Ldv8uopAAAAAH4kO3f5aG4jS3B5uC5l-xG5b-5F'),
            isTokenAutoRefreshEnabled: true
        });
      } catch (e) {
        // if it fails, it's ok, we just won't have app check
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
