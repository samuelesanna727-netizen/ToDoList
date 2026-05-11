"use client";
import { useTasks, Priority } from "../context/TaskContext";
import { useState } from "react";
import Link from "next/link";

export default function TaskPage() {
  const { tasks, toggleTask, deleteTask, updateTask } = useTasks();
  
  const [editId, setEditId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [val, setVal] = useState("");
  const [error, setError] = useState(false);
  const [searchDate, setSearchDate] = useState("");
  
  const MAX_CHARS = 150;
  const today = new Date().toISOString().split('T')[0];

  const filteredTasks = tasks.filter(t => searchDate === "" || t.date === searchDate);

  const sortPriority = (arr: any[]) => {
    const priorityMap = { 'I': 1, 'II': 2, 'III': 3 };
    return [...arr].sort((a, b) => priorityMap[a.priority as Priority] - priorityMap[b.priority as Priority]);
  };

  const attivi = sortPriority(filteredTasks.filter(t => !t.completed));
  const completati = filteredTasks.filter(t => t.completed);

  const getPriorityStyle = (p: Priority) => {
    switch(p) {
      case 'I': return "bg-red-50 text-red-600 border-red-100";
      case 'II': return "bg-orange-50 text-orange-600 border-orange-100";
      case 'III': return "bg-blue-50 text-blue-600 border-blue-100";
      default: return "bg-gray-50 text-gray-500 border-gray-100";
    }
  };

  const handleTextClick = (t: any) => {
    setVal(t.text);
    if (t.text.length > 25) {
      setExpandedId(t.id);
    } else {
      setEditId(t.id);
    }
  };

  return (
    <div className="flex flex-col pb-10 pt-2 relative min-h-screen px-4 max-w-md mx-auto">
      
      {/* MODALITÀ FOCUS (OVERLAY) */}
      {expandedId && (
        <div className="fixed inset-0 z-[100] flex flex-col p-8 animate-in fade-in zoom-in-95 duration-300">
          <div className="absolute inset-0 bg-white/90 backdrop-blur-3xl" onClick={() => { setExpandedId(null); setError(false); }} />
          <div className="relative flex-1 flex flex-col justify-center max-w-lg mx-auto w-full">
            <div className={`absolute top-0 left-0 right-0 transition-all duration-500 transform ${error ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
              <div className="bg-red-600 text-white text-[10px] font-black uppercase tracking-[0.2em] py-4 px-6 rounded-2xl shadow-2xl text-center">
                Limite di {MAX_CHARS} caratteri raggiunto
              </div>
            </div>
            <header className="mb-12">
               <p className="text-[10px] font-black text-blue-600 uppercase tracking-[0.6em] mb-2">Modalità Focus</p>
               <div className="h-1.5 w-12 bg-blue-600 rounded-full" />
            </header>
            <textarea
              className={`text-4xl font-[1000] w-full outline-none bg-transparent resize-none leading-[1.1] tracking-tighter transition-colors duration-300 ${error ? 'text-red-500' : 'text-gray-950'}`}
              value={val}
              maxLength={MAX_CHARS}
              onChange={(e) => {
                setVal(e.target.value);
                if (e.target.value.length >= MAX_CHARS) {
                  setError(true);
                  setTimeout(() => setError(false), 3000);
                } else {
                  setError(false);
                }
              }}
              rows={8}
              autoFocus
            />
            <footer className="mt-12 flex items-center justify-between">
              <div className="flex flex-col">
                 <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Capacità</span>
                 <div className="flex items-baseline gap-1">
                    <span className={`text-xl font-bold ${val.length >= MAX_CHARS ? 'text-red-500' : 'text-gray-950'}`}>{val.length}</span>
                    <span className="text-xs text-gray-300">/ {MAX_CHARS}</span>
                 </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => { setExpandedId(null); setError(false); }} className="px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest text-gray-400">Esci</button>
                <button onClick={() => { updateTask(expandedId, val); setExpandedId(null); setError(false); }} className="bg-gray-950 text-white px-8 py-4 rounded-[1.5rem] font-black text-[10px] uppercase tracking-widest shadow-xl">Aggiorna</button>
              </div>
            </footer>
          </div>
        </div>
      )}

      {/* HEADER E RICERCA */}
      <header className="mt-4 mb-8 space-y-6">
        <div className="flex justify-between items-start px-2">
          <div className="flex flex-col gap-4">
            <Link 
              href="/" 
              className="group h-11 w-11 bg-gray-950 border border-white/10 rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-1 left-2 w-3 h-1.5 bg-white/10 rounded-full rotate-[-15deg] blur-[2px] pointer-events-none"></div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" className="transition-transform group-hover:-translate-x-0.5">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
            </Link>

            <h2 className="text-6xl font-[1000] tracking-tighter text-gray-950 leading-none italic">Task<span className="text-blue-600">.</span></h2>
          </div>
          
          {/* BADGE CONTATORE GLASSMORPHISM (COERENTE CON HOME) */}
          <div className="flex flex-col items-end gap-1.5">
            <div className="relative group">
              <div className="absolute inset-0 bg-blue-400/10 blur-2xl rounded-full" />
              <div className="relative bg-white/60 backdrop-blur-xl px-5 py-2.5 rounded-[1.4rem] border border-gray-200 flex items-center gap-3.5 shadow-sm transition-all duration-300">
                <div className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-[16px] font-[1000] text-gray-950 tracking-tighter italic">
                    {filteredTasks.length}
                  </span>
                  <span className="text-[7px] font-black text-blue-600 uppercase tracking-[0.2em] -mt-0.5">
                    Record
                  </span>
                </div>
              </div>
            </div>
            <span className="text-[8px] font-bold text-gray-300 uppercase tracking-widest mr-1.5">
              Output_Filtro
            </span>
          </div>
        </div>

        {/* BARRA RICERCA / DATA */}
        <div className="px-2">
           <div className="relative flex items-center group">
              <div className="absolute left-6 text-gray-400 group-focus-within:text-blue-600 transition-colors">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
              </div>
              <input 
                type="date" 
                value={searchDate}
                onChange={(e) => setSearchDate(e.target.value)}
                className="w-full bg-white border border-gray-100 rounded-[1.8rem] pl-14 pr-6 py-4 text-sm font-black text-gray-950 outline-none shadow-sm focus:ring-4 focus:ring-blue-500/5 transition-all appearance-none"
              />
              {searchDate && (
                <button onClick={() => setSearchDate("")} className="absolute right-4 bg-gray-100 p-1.5 rounded-full hover:bg-gray-200 transition-colors">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4"><path d="M18 6L6 18M6 6l12 12"></path></svg>
                </button>
              )}
           </div>
        </div>
      </header>

      {/* SEZIONE ATTIVI */}
      <section className="mb-12">
        <div className="flex items-center gap-4 mb-6 ml-4">
          <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.4em]">In Corso</h3>
          <div className="h-[1px] flex-1 bg-gray-100/50"></div>
        </div>
        
        <div className="space-y-4">
          {attivi.length === 0 && (
            <div className="py-14 flex flex-col items-center justify-center border-2 border-dashed border-gray-100 rounded-[3rem] bg-gray-50/30">
               <h4 className="text-2xl font-[1000] text-gray-950 tracking-tighter uppercase italic">SISTEMA_VUOTO</h4>
               <p className="text-[9px] font-bold text-gray-300 uppercase tracking-[0.3em] mt-2">Nessun record rilevato.</p>
            </div>
          )}
          {attivi.map(t => renderTaskCard(t))}
        </div>
      </section>

      {/* SEZIONE COMPLETATI */}
      {completati.length > 0 && (
        <section>
          <div className="flex items-center gap-4 mb-4 ml-4">
            <h3 className="text-[11px] font-black text-gray-300 uppercase tracking-[0.4em]">Archivio</h3>
            <div className="h-[1px] flex-1 bg-gray-100/30"></div>
          </div>
          <div className="space-y-3 opacity-50 grayscale-[0.8]">
            {completati.map(t => renderTaskCard(t))}
          </div>
        </section>
      )}

      {/* TASTO FLUTTUANTE NUOVO TASK */}
{/* FLOATING BUTTON DENTRO LA CARD */}
      <div className="absolute -bottom-6 left-0 right-0 flex justify-center pointer-events-none">
        <Link
          href="/new-task"
          className="pointer-events-auto group relative h-12 w-12 rounded-full bg-gray-950 flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden border-2 border-white"
        >
          <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            className="relative z-10"
          >
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </Link>
      </div>

    </div>
  );

  function renderTaskCard(t: any) {
    const isOverdue = t.date < today && !t.completed;
    let statusColor = t.completed ? "bg-green-500" : (isOverdue ? "bg-red-500" : "bg-blue-600");

    return (
      <div key={t.id} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm relative group flex items-center justify-between transition-all duration-500 hover:shadow-lg hover:border-blue-100">
        <div className="flex items-center gap-5 flex-1 min-w-0">
          <button 
            onClick={() => toggleTask(t.id)}
            className={`w-7 h-7 rounded-xl border-2 transition-all duration-300 flex items-center justify-center shrink-0 ${t.completed ? 'bg-gray-950 border-gray-950 shadow-md' : 'border-gray-200 hover:border-blue-500'}`}
          >
            {t.completed && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4"><polyline points="20 6 9 17 4 12"></polyline></svg>}
          </button>

          <div className="flex-1 min-w-0 pr-4">
            <div className="flex items-center gap-3 mb-1.5">
               <span className={`px-2 py-0.5 rounded-lg border text-[9px] font-black tracking-tighter ${getPriorityStyle(t.priority as Priority)}`}>LIV_{t.priority}</span>
               <p className={`text-[9px] font-black uppercase tracking-widest ${isOverdue ? 'text-red-600' : 'text-gray-300'}`}>
                 {t.date.split('-').reverse().join('.')}
               </p>
            </div>

            {editId === t.id ? (
              <input 
                className="text-base font-black w-full outline-none border-b-2 border-blue-600 bg-transparent py-1 text-gray-950" 
                value={val} 
                maxLength={MAX_CHARS}
                onChange={(e)=>setVal(e.target.value)} 
                onBlur={()=>{updateTask(t.id, val); setEditId(null)}} 
                autoFocus 
              />
            ) : (
              <p 
                onClick={() => handleTextClick(t)} 
                className={`text-base font-bold truncate cursor-text transition-all duration-300 ${t.completed ? 'text-gray-300 line-through' : 'text-gray-950'}`}
              >
                {t.text}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={() => deleteTask(t.id)} className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-all p-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
          <div className="w-1.5 h-8 flex items-center">
            <div className={`h-full w-full rounded-full ${statusColor} shadow-sm`} />
          </div>
        </div>
      </div>
    );
  }
}