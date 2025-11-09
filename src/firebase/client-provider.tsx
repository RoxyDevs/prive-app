'use client';

import { useEffect, useState } from 'react';
import { getFirebase } from './config';
import { FirebaseProvider, type FirebaseProviderProps } from './provider';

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
    // Initialize Firebase on the client side
    const { app, auth, firestore } = getFirebase();
    setFirebaseInstances({ app, auth, firestore });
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
