'use client';

import { getFirebase } from './config';
import { FirebaseProvider } from './provider';

// This is a singleton that ensures Firebase is initialized only once.
const { app, auth, firestore } = getFirebase();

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
  return (
    <FirebaseProvider app={app} auth={auth} firestore={firestore}>
      {children}
    </FirebaseProvider>
  );
}
