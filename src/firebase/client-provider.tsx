'use client';

import { useEffect, useState } from 'react';
import type { FirebaseProviderProps } from './provider';
import { FirebaseProvider } from './provider';
import { getFirebase } from './config';

/**
 * A client-side provider that initializes Firebase and provides it to the
 * application.
 *
 * This provider should be used at the root of the application to ensure
 * that Firebase is available on all pages.
 *
 * @param {{ children: React.ReactNode }} props
 * @returns {React.ReactElement}
 */
export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [firebaseInstances, setFirebaseInstances] = useState<
    Omit<FirebaseProviderProps, 'children'> | undefined
  >(undefined);

  useEffect(() => {
    // This check ensures that Firebase is only initialized on the client-side.
    if (typeof window !== 'undefined') {
      const firebaseConfigStr = process.env.NEXT_PUBLIC_FIREBASE_CONFIG;
      if (firebaseConfigStr) {
          try {
            const firebaseConfig = JSON.parse(firebaseConfigStr);
            const { app, auth, firestore } = getFirebase(firebaseConfig);
            setFirebaseInstances({ app, auth, firestore });
          } catch(e) {
            console.error("Failed to parse Firebase config:", e);
          }
      } else {
        console.error("Firebase config not found in environment variables.");
      }
    }
  }, []);

  if (!firebaseInstances) {
    // You can render a loading spinner or null here.
    // Returning null prevents children from rendering prematurely.
    return null;
  }

  return (
    <FirebaseProvider
      app={firebaseInstances.app}
      auth={firebaseInstances.auth}
      firestore={firebaseInstances.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
