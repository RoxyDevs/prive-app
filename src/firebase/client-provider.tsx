'use client';

import { useEffect, useState } from 'react';
import type { FirebaseProviderProps } from './provider';
import { FirebaseProvider } from './provider';
import { getFirebase } from './config';
import type { FirebaseOptions } from 'firebase/app';

/**
 * A client-side provider that initializes Firebase and provides it to the
 * application.
 *
 * This provider should be used at the root of the application to ensure
 * that Firebase is available on all pages.
 *
 * @param {{ children: React.ReactNode, config: FirebaseOptions | null }} props
 * @returns {React.ReactElement}
 */
export function FirebaseClientProvider({
  children,
  config,
}: {
  children: React.ReactNode;
  config: FirebaseOptions | null;
}) {
  const [firebaseInstances, setFirebaseInstances] = useState<
    Omit<FirebaseProviderProps, 'children'> | undefined
  >(undefined);

  useEffect(() => {
    if (config) {
      const { app, auth, firestore } = getFirebase(config);
      setFirebaseInstances({ app, auth, firestore });
    } else {
      console.error("Firebase config not provided to FirebaseClientProvider.");
    }
  }, [config]);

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
