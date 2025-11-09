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
      const { app, auth, firestore } = getFirebase();
      setFirebaseInstances({ app, auth, firestore });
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
