"use client";
import { useTasks } from "./context/TaskContext";
import Link from "next/link";

export default function Home() {
  const { tasks } = useTasks();
  const today = new Date().toISOString().split('T')[0];

  const totali = tasks.length;
  const completati = tasks.filter(t => t.completed).length;
  const inRitardo = tasks.filter(t => t.date < today && !t.completed).length;
  const percentuale = totali > 0 ? Math.round((completati / totali) * 100) : 0;
  const taskFocus = tasks.find(t => !t.completed && t.priority === 'I');

  return (
    <div className="flex flex-col space-y-4 lg:space-y-8 pt-2 lg:pt-4 h-auto pb-6">
      
      {/* HEADER TECH */}
      <header className="px-2 flex flex-col items-center justify-center">
        <div className="flex flex-col items-center text-center">
          <p className="text-[8px] lg:text-[10px] font-black text-blue-600 uppercase tracking-[0.5em] mb-1 lg:mb-2">
            Stato_Sistema
          </p>
          <h1 className="text-5xl lg:text-6xl font-[1000] tracking-[-0.05em] leading-[0.85] text-gray-950 italic">
            Work Flow<span className="text-blue-600">.</span>
          </h1>
        </div>
      </header>

      {/* CARD EFFICIENZA */}
      <section className="relative group mx-1">
        <div className="absolute -inset-0.5 bg-gradient-to-br from-blue-500/20 to-transparent rounded-[2.5rem] lg:rounded-[3rem] blur-sm" />
        <div className="relative bg-white border border-gray-100 rounded-[2.3rem] lg:rounded-[2.8rem] p-6 lg:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.02)] overflow-hidden">
          
          <div className="flex justify-between items-start mb-6 lg:mb-10">
            <div className="space-y-0 lg:space-y-1">
              <span className="text-[8px] lg:text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Tasso_Efficienza</span>
              <div className="flex items-baseline gap-1">
                <span className="text-6xl lg:text-7xl font-[1000] text-gray-950 tracking-tighter">{percentuale}</span>
                <span className="text-xl lg:text-2xl font-black text-blue-600 italic">%</span>
              </div>
            </div>
            
            <div className="bg-gray-950/5 backdrop-blur-md border border-gray-100 px-3 lg:px-4 py-1.5 lg:py-2 rounded-xl lg:rounded-2xl flex items-center gap-2">
              <div className="w-1.5 lg:w-2 h-1.5 lg:h-2 bg-blue-600 rounded-full animate-pulse" />
              <span className="text-[9px] lg:text-[10px] font-black text-gray-950 uppercase tracking-widest">{completati}/{totali}</span>
            </div>
          </div>

          <div className="space-y-2 lg:space-y-3">
            <div className="h-2.5 lg:h-3 w-full bg-gray-50 rounded-full p-0.5 border border-gray-100">
              <div 
                className="h-full bg-gray-950 rounded-full transition-all duration-1000 relative"
                style={{ width: `${percentuale}%` }}
              >
                <div className="absolute right-0 top-0 w-8 h-full bg-white/20 skew-x-[20deg]" />
              </div>
            </div>
            <div className="flex justify-between px-1">
                <span className="text-[7px] lg:text-[8px] font-black text-gray-300 uppercase italic">0.0_Avvio</span>
                <span className="text-[7px] lg:text-[8px] font-black text-gray-300 uppercase italic">1.0_Pieno</span>
            </div>
          </div>
        </div>
      </section>

      {/* GRID STATISTICHE */}
      <div className="grid grid-cols-2 gap-3 lg:gap-4 px-1">
        <div className="bg-white border border-gray-100 p-5 lg:p-6 rounded-[2rem] lg:rounded-[2.5rem] flex flex-col relative overflow-hidden group active:scale-95 transition-all">
          <div className="absolute top-0 right-0 p-3 lg:p-4 opacity-10">
              <svg className="w-8 lg:w-10 h-8 lg:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M2 12h20"/></svg>
          </div>
          <span className="text-3xl lg:text-4xl font-[1000] text-gray-950 tracking-tighter italic">{totali - completati}</span>
          <span className="text-[8px] lg:text-[9px] font-black text-blue-600 uppercase tracking-[0.3em] mt-1">In Sospeso</span>
        </div>

        <div className="bg-white border border-gray-100 p-5 lg:p-6 rounded-[2rem] lg:rounded-[2.5rem] flex flex-col relative overflow-hidden group active:scale-95 transition-all">
          <div className={`absolute top-0 right-0 p-3 lg:p-4 opacity-10 ${inRitardo > 0 ? 'text-red-500' : 'text-gray-400'}`}>
              <svg className="w-8 lg:w-10 h-8 lg:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
          </div>
          <span className={`text-3xl lg:text-4xl font-[1000] tracking-tighter italic ${inRitardo > 0 ? 'text-red-600' : 'text-gray-950'}`}>{inRitardo}</span>
          <span className="text-[8px] lg:text-[9px] font-black text-gray-400 uppercase tracking-[0.3em] mt-1">In Ritardo</span>
        </div>
      </div>

      {/* BANNER FOCUS PRIORITÀ */}
      {taskFocus && (
        <Link href="/task" className="mx-1 bg-gray-950 p-5 lg:p-6 rounded-[2rem] lg:rounded-[2.5rem] flex items-center gap-4 lg:gap-5 relative overflow-hidden group active:scale-[0.98] transition-all shadow-xl shadow-gray-950/10">
          <div className="absolute right-0 top-0 w-32 h-full bg-blue-600/10 skew-x-[25deg] translate-x-16 group-hover:translate-x-12 transition-transform duration-700" />
          
          <div className="h-10 lg:h-12 w-10 lg:w-12 rounded-xl lg:rounded-2xl bg-blue-600 flex items-center justify-center text-white shrink-0 relative">
              <div className="absolute inset-0 bg-blue-400 animate-ping rounded-xl lg:rounded-2xl opacity-20" />
              <svg className="w-5 lg:w-6 h-5 lg:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          
          <div className="flex-1 min-w-0 relative z-10">
            <div className="flex items-center gap-2 mb-0.5 lg:mb-1">
               <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
               <p className="text-[8px] lg:text-[9px] font-black text-blue-400 uppercase tracking-[0.4em]">Focus_Critico</p>
            </div>
            <p className="text-sm lg:text-base font-bold text-white truncate">{taskFocus.text}</p>
          </div>
        </Link>
      )}

      {/* NAVIGAZIONE INFERIORE */}
      <nav className="flex gap-3 lg:gap-4 px-1 pt-1">
        <Link href="/task" className="flex-1 bg-white border border-gray-100 h-16 lg:h-20 rounded-[1.8rem] lg:rounded-[2.2rem] flex flex-col items-center justify-center gap-0.5 lg:gap-1 shadow-sm hover:border-blue-400 transition-all active:scale-95 group">
          <span className="text-[13px] lg:text-[15px] font-black uppercase tracking-[0.2em] text-gray-950">Archivio</span>
          <span className="text-[7px] lg:text-[8px] font-bold text-gray-300 group-hover:text-blue-500 transition-colors tracking-widest">Accesso_Dati</span>
        </Link>
        
        <Link href="/new-task" className="flex-1 bg-gray-950 h-16 lg:h-20 rounded-[1.8rem] lg:rounded-[2.2rem] flex items-center justify-center gap-3 lg:gap-4 shadow-2xl transition-all active:scale-95 relative overflow-hidden group">
          <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10 flex items-center gap-2 lg:gap-3 text-white">
            <svg className="w-4 lg:w-5 h-4 lg:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            <span className="text-[10px] lg:text-xs font-black uppercase tracking-widest">Nuovo</span>
          </div>
        </Link>
      </nav>
    </div>
  );
}