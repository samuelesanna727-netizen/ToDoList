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
    <div className="flex flex-col space-y-7 pt-2">
      {/* HEADER CON SFUMATURA SUL TESTO */}
      <header className="px-2">
        <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.4em] mb-1">Overview</p>
        <h1 className="text-5xl font-[1000] tracking-tighter leading-none bg-gradient-to-r from-gray-900 via-gray-700 to-blue-600 bg-clip-text text-transparent">
          Il tuo <br /> Mondo.
        </h1>
      </header>

      {/* CARD PRINCIPALE: GRADIENT GLASS */}
      <section className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-[3rem] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
        <div className="relative bg-white rounded-[2.8rem] p-8 border border-blue-50 shadow-sm overflow-hidden">
          {/* Sfondo decorativo interno */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16" />
          
          <div className="flex justify-between items-start mb-8 relative z-10">
            <div>
              <span className="text-[11px] font-black text-blue-500/50 uppercase tracking-widest">Efficiency</span>
              <div className="text-7xl font-[1000] text-gray-900 tracking-tighter leading-none">
                {percentuale}<span className="text-blue-500 text-3xl">%</span>
              </div>
            </div>
            <div className="bg-blue-600 text-white px-4 py-2 rounded-2xl shadow-lg shadow-blue-500/30">
              <p className="text-xs font-black italic">{completati}/{totali} TASK</p>
            </div>
          </div>

          {/* BARRA COLORATA VIBRANTE */}
          <div className="h-4 w-full bg-gray-100 rounded-2xl p-1 mb-2">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-xl transition-all duration-1000 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
              style={{ width: `${percentuale}%` }}
            />
          </div>
        </div>
      </section>

      {/* STATS GRID: COLOR BLOCKING */}
      <div className="grid grid-cols-2 gap-5 px-1">
        {/* Card Attivi: Soft Blue */}
        <div className="bg-blue-50 p-7 rounded-[2.5rem] border border-blue-100 flex flex-col group active:scale-95 transition-transform">
          <div className="w-10 h-10 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="3"><path d="M12 2v20M2 12h20"/></svg>
          </div>
          <span className="text-4xl font-black text-blue-900 leading-none">{totali - completati}</span>
          <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest mt-2">Attivi</span>
        </div>

        {/* Card Scaduti: Soft Red/Orange */}
        <div className={`${inRitardo > 0 ? 'bg-red-50 border-red-100' : 'bg-orange-50 border-orange-100'} p-7 rounded-[2.5rem] border flex flex-col group active:scale-95 transition-transform`}>
          <div className="w-10 h-10 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 text-orange-500">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
          </div>
          <span className={`text-4xl font-black leading-none ${inRitardo > 0 ? 'text-red-600' : 'text-orange-900'}`}>{inRitardo}</span>
          <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest mt-2">Scaduti</span>
        </div>
      </div>

      {/* FOCUS BANNER: DARK & VIBRANT */}
      {taskFocus && (
        <Link href="/task" className="mx-1 bg-gray-900 p-6 rounded-[2.2rem] flex items-center gap-5 relative overflow-hidden group active:scale-[0.98] transition-all">
          <div className="absolute right-0 top-0 w-24 h-full bg-blue-600 skew-x-[20deg] translate-x-12 opacity-20" />
          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white shrink-0 shadow-lg">
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
          </div>
          <div className="flex-1 min-w-0 relative z-10">
            <p className="text-[9px] font-black text-blue-400 uppercase tracking-[0.3em] mb-1">Top Priority</p>
            <p className="text-base font-bold text-white truncate leading-tight">{taskFocus.text}</p>
          </div>
        </Link>
      )}

      {/* BOTTOM NAV: SOLID COLORS */}
      <nav className="flex gap-4 pt-2">
        <Link href="/task" className="flex-1 bg-white border border-gray-200 h-20 rounded-[2rem] flex items-center justify-center gap-3 shadow-sm hover:border-blue-200 transition-all active:scale-95">
          <span className="w-2 h-2 rounded-full bg-blue-600" />
          <span className="text-xs font-black uppercase tracking-widest text-gray-900">Archivio</span>
        </Link>
        <Link href="/new-task" className="flex-1 bg-blue-600 h-20 rounded-[2rem] flex items-center justify-center gap-3 shadow-xl shadow-blue-600/30 hover:bg-blue-700 transition-all active:scale-95">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          <span className="text-xs font-black uppercase tracking-widest text-white">Nuovo</span>
        </Link>
      </nav>
    </div>
  );
}