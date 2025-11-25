// src/config/firebase.ts
import admin from 'firebase-admin';
import serviceAccount from '../../blackend-36a49-firebase-adminsdk-fbsvc-4756573d45.json';

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
  });
}

export const auth = admin.auth();
export type DecodedIdToken = admin.auth.DecodedIdToken;
