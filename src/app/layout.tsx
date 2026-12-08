import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";
import { getUser } from "@/lib/supabase/server";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

export const metadata: Metadata = {
  title: "HUR Digital Scripter",
  description: "AI content creation and automation workspace.",
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getUser();
  return (
    <html lang="en" className={sora.variable}>
      <body className="font-sans antialiased">
        <AppShell email={user?.email ?? null}>{children}</AppShell>
      </body>
    </html>
  );
}
