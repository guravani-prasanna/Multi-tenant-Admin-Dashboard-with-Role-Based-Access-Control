import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Nexus Admin | Multi-tenant Dashboard",
  description: "Secure, multi-tenant administration dashboard with role-based access control.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
        <Toaster 
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e1e28',
              color: '#f0f0f5',
              border: '1px solid rgba(255, 255, 255, 0.06)',
            },
          }}
        />
      </body>
    </html>
  );
}
