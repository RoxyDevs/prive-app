import type { Metadata } from "next";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Toaster } from "@/components/ui/toaster";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Privé",
  description: "Red Social Premium para Adultos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const firebaseConfig = process.env.NEXT_PUBLIC_FIREBASE_CONFIG;

  return (
    <html lang="es" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
        {firebaseConfig ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `window.__FIREBASE_CONFIG__ = ${firebaseConfig};`,
            }}
          />
        ) : null}
      </head>
      <body className="font-body antialiased">
        <FirebaseClientProvider>
          <DashboardLayout>{children}</DashboardLayout>
        </FirebaseClientProvider>
        <Toaster />
      </body>
    </html>
  );
}
