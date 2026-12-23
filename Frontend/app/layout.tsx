import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "../context/AuthContext";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ChameleonIMS",
  description: "Inventory Management System",
  manifest: "/site.webmanifest",
};

const secret =  Uint8Array.from(atob(process.env.JWT_SECRET!), (c) => c.charCodeAt(0));

async function getAuthStatus() {

  const cookieStore = await cookies();
  const token = cookieStore.get("AUTH_TOKEN")?.value;

  if (!token) {
    return { isSignedIn: false};
  }

  try {
    
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ['HS256'],
    });

    return {
      isSignedIn: true
    }
  
  } catch (err) {

    return { isSignedIn: false }

  }

}

export default async function RootLayout({children}: Readonly<{children: React.ReactNode;}>) {

  const auth = await getAuthStatus();

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <AuthProvider isSignedIn={auth.isSignedIn}>
          {children}
        </AuthProvider>
      </body>
    </html>
  );

  
}
