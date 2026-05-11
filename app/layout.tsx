"use client";
import "./globals.css";
import { TaskProvider } from "./context/TaskContext";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body className="h-screen bg-[#F2F2F7] dark:bg-black flex items-center justify-center transition-colors duration-500 overflow-hidden">
        <TaskProvider>
          {/* Card contenitore */}
          <div className="w-full max-w-[440px] h-[92vh] max-h-[820px] bg-white dark:bg-[#1C1C1E] rounded-[3.5rem] border border-gray-200 dark:border-white/5 flex flex-col relative transition-colors duration-500 shadow-2xl overflow-hidden">
            
            {/* MAIN con scrollbar stilizzata solo tramite classi Tailwind.
                - [&::-webkit-scrollbar]: larghezza della barra
                - [&::-webkit-scrollbar-track]: margini per non toccare i bordi arrotondati
                - [&::-webkit-scrollbar-thumb]: stile della barretta
            */}
            <main className="
              flex-1 
              overflow-y-auto 
              px-4 
              py-8
              
              /* STILE SCROLLBAR CON TAILWIND */
              [&::-webkit-scrollbar]:w-1.5
              [&::-webkit-scrollbar-track]:my-10
              [&::-webkit-scrollbar-track]:bg-transparent
              [&::-webkit-scrollbar-thumb]:rounded-full
              [&::-webkit-scrollbar-thumb]:bg-gray-200
              dark:[&::-webkit-scrollbar-thumb]:bg-white/10
              hover:[&::-webkit-scrollbar-thumb]:bg-gray-300 
              dark:hover:[&::-webkit-scrollbar-thumb]:bg-white/20
            ">
              {children}
            </main>

          </div>
        </TaskProvider>
      </body>
    </html>
  );
}