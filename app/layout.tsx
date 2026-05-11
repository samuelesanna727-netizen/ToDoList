"use client";
import "./globals.css";
import { TaskProvider } from "./context/TaskContext";

// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      {/* bg-white per light, dark:bg-black per dark */}
      <body className="h-screen bg-[#F2F2F7] dark:bg-black flex items-center justify-center transition-colors duration-500">
        <TaskProvider>
          {/* Il contenitore del "telefono" deve cambiare colore */}
          <div className="w-full max-w-[440px] h-[820px] bg-white dark:bg-[#1C1C1E] rounded-[3.5rem] border border-gray-200 dark:border-white/5 flex flex-col relative transition-colors duration-500 overflow-hidden shadow-2xl">
            <main className="flex-1 overflow-y-auto px-8 py-14">
              {children}
            </main>
          </div>
        </TaskProvider>
      </body>
    </html>
  );
}