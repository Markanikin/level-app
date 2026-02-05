import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { UserProvider } from "@/context/UserContext";
import Sidebar from "@/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Level App",
  description: "Learn with AI",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <body className={`${inter.className} bg-[#09090b] text-white`}>
        <UserProvider>
          <div className="flex min-h-screen">
            <Sidebar />

            <main className="flex-1 md:pl-72 w-full">
              {children}
            </main>
          </div>
        </UserProvider>
      </body>
    </html>
  );
}