import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Orion Logistics | Dashboard",
  description: "Global Raw Materials Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Inter:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-surface font-body-md selection:bg-primary/30 antialiased overflow-hidden flex h-screen">
        <Sidebar />
        <main className="ml-[280px] flex-1 flex flex-col h-screen overflow-hidden bg-background">
          <Header />
          <div className="flex-1 overflow-y-auto custom-scrollbar p-margin-desktop space-y-xl">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
