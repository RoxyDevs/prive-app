import 'server-only';
import type { FirebaseOptions } from 'firebase/app';

export function getFirebaseConfig(): FirebaseOptions | null {
  const firebaseConfigStr = process.env.NEXT_PUBLIC_FIREBASE_CONFIG;
  if (!firebaseConfigStr) {
    console.error("Firebase config not found in environment variables.");
    return null;
  }
  try {
    return JSON.parse(firebaseConfigStr);
  } catch (e) {
    console.error("Failed to parse Firebase config:", e);
    return null;
  }
}
