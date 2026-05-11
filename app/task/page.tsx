"use client";
import { useTasks, Priority } from "../context/TaskContext";
import { useState } from "react";
import Link from "next/link";

export default function TaskPage() {
  const { tasks, toggleTask, deleteTask, updateTask } = useTasks();
  const [editId, setEditId] = useState<string | null>(null);
  const [val, setVal] = useState("");
  const today = new Date().toISOString().split('T')[0];

  // Ordinamento per priorità: I > II > III
  const sortPriority = (arr: any[]) => {
    const priorityMap = { 'I': 1, 'II': 2, 'III': 3 };
    return [...arr].sort((a, b) => priorityMap[a.priority as Priority] - priorityMap[b.priority as Priority]);
  };

  // Dividiamo i task in due liste separate
  const attivi = sortPriority(tasks.filter(t => !t.completed));
  const completati = tasks.filter(t => t.completed);

  // Helper colori Badge Priorità
  const getPriorityStyle = (p: Priority) => {
    switch(p) {
      case 'I': return "bg-red-50 text-red-500 border-red-100";
      case 'II': return "bg-orange-50 text-orange-500 border-orange-100";
      case 'III': return "bg-blue-50 text-blue-500 border-blue-100";
      default: return "bg-gray-50 text-gray-500 border-gray-100";
    }
  };

  return (
    <div className="flex flex-col pb-20">
      <header className="flex justify-between items-end mb-12 px-2">
        <div className="space-y-1">
          <Link href="/" className="text-blue-500 font-bold text-[10px] uppercase tracking-[0.2em] hover:opacity-70 transition-opacity">
            ← Dashboard
          </Link>
          <h2 className="text-4xl font-black tracking-tight text-gray-900">Task.</h2>
        </div>
        <div className="bg-blue-50 px-4 py-2 rounded-2xl border border-blue-100">
           <span className="text-[10px] font-black text-blue-500">{tasks.length} TOTALI</span>
        </div>
      </header>

      {/* SEZIONE 1: TASK ATTIVI (DA FARE) */}
      <section className="mb-12">
        <h3 className="text-[11px] font-black text-gray-300 uppercase tracking-[0.3em] mb-6 ml-4">In corso</h3>
        <div className="space-y-4">
          {attivi.length === 0 && (
            <div className="bg-gray-50/50 border-2 border-dashed border-gray-100 rounded-[2.5rem] p-10 text-center">
              <p className="text-gray-300 text-sm font-bold italic tracking-tight">Tutto fatto! Goditi il relax. ☕️</p>
            </div>
          )}
          {attivi.map(t => renderTaskCard(t))}
        </div>
      </section>

      {/* SEZIONE 2: TASK COMPLETATI (ARCHIVIO) */}
      {completati.length > 0 && (
        <section>
          <div className="flex items-center gap-4 mb-6 ml-4">
            <h3 className="text-[11px] font-black text-gray-300 uppercase tracking-[0.3em]">Completati</h3>
            <div className="h-[1px] flex-1 bg-gray-100"></div>
          </div>
          <div className="space-y-3 opacity-60 grayscale-[0.5]">
            {completati.map(t => renderTaskCard(t))}
          </div>
        </section>
      )}
    </div>
  );

  // Funzione helper per la Card del Task
  function renderTaskCard(t: any) {
    const isOverdue = t.date < today && !t.completed;
    let statusColor = t.completed ? "bg-green-500" : (isOverdue ? "bg-red-500" : "bg-orange-400");

    return (
      <div key={t.id} className="bg-white p-6 rounded-[2.5rem] border border-gray-100 shadow-sm relative group flex items-center justify-between transition-all duration-500 hover:shadow-md">
        
        <div className="flex items-center gap-5 flex-1 min-w-0">
          {/* Checkbox rotondo */}
          <button 
            onClick={() => toggleTask(t.id)}
            className={`w-7 h-7 rounded-full border-2 transition-all duration-300 flex items-center justify-center shrink-0 ${t.completed ? 'bg-blue-500 border-blue-500 shadow-lg shadow-blue-500/20' : 'border-gray-200 hover:border-blue-400'}`}
          >
            {t.completed && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
          </button>

          <div className="flex-1 min-w-0 pr-4">
            <div className="flex items-center gap-3 mb-1">
               <span className={`px-2 py-0.5 rounded-lg border text-[9px] font-black tracking-tighter ${getPriorityStyle(t.priority as Priority)}`}>
                  LIV {t.priority}
               </span>
               <p className={`text-[9px] font-black uppercase tracking-widest ${isOverdue ? 'text-red-500' : 'text-gray-300'}`}>
                  {t.date.split('-').reverse().join('/')}
               </p>
            </div>

            {editId === t.id ? (
              <input 
                className="text-base font-bold w-full outline-none border-b-2 border-blue-500 bg-transparent py-1" 
                value={val} 
                onChange={(e)=>setVal(e.target.value)} 
                onBlur={()=>{updateTask(t.id, val); setEditId(null)}} 
                autoFocus 
              />
            ) : (
              <p 
                onClick={()=>{setEditId(t.id); setVal(t.text)}} 
                className={`text-base font-bold truncate cursor-text transition-all duration-500 ${t.completed ? 'text-gray-300 line-through' : 'text-gray-800'}`}
              >
                {t.text}
              </p>
            )}
          </div>
        </div>

        {/* Azioni e Pillola */}
        <div className="flex items-center gap-5">
          <button 
            onClick={() => deleteTask(t.id)} 
            className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 transition-all p-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
          
          <div className="w-1.5 h-10 flex items-center">
            <div className={`h-full w-full rounded-full ${statusColor} transition-all duration-500 shadow-sm`} />
          </div>
        </div>
      </div>
    );
  }
}