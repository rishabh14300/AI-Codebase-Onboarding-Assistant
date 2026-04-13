import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/global.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Codebase Onboarding Assistant",
  description: "Connect your repository and get a codebase brain with AI architecture mapping and RAG-based chat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(inter.className, "min-h-screen bg-background text-foreground antialiased")}>
        {children}
      </body>
    </html>
  );
}
