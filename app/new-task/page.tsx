"use client";

import { useState } from "react";
import { useTasks, Priority } from "../context/TaskContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function NewTaskPage() {
  const [text, setText] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [priority, setPriority] = useState<Priority>("III");

  // Stato per il messaggio di errore
  const [error, setError] = useState("");

  const { addTask } = useTasks();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Controllo input vuoto
    if (!text.trim()) {
      setError("Impossible creare il task. Inserisci un testo valido.");
      return;
    }

    // Reset errore se tutto ok
    setError("");

    addTask(text, date, priority);
    router.push("/task");
  };

  return (
    <div className="flex flex-col h-full py-4">
      <header className="flex justify-between items-center mb-10 px-2">
        <h2 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white leading-none">
          New Idea.
        </h2>

        <Link
          href="/task"
          className="w-10 h-10 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center text-gray-400"
        >
          ✕
        </Link>
      </header>

      <form onSubmit={handleSubmit} className="space-y-8 px-2">
        <div>
          <textarea
            className={`w-full bg-gray-50 dark:bg-white/5 p-6 rounded-[2.5rem] text-xl font-bold outline-none border-2 transition-all min-h-[160px] resize-none text-gray-900 dark:text-white
            ${
              error
                ? "border-red-500 bg-red-50 dark:bg-red-500/10"
                : "border-transparent focus:bg-white dark:focus:bg-[#2C2C2E] focus:border-blue-500/20"
            }`}
            value={text}
            onChange={(e) => {
              setText(e.target.value);

              // Rimuove errore mentre scrivi
              if (error) setError("");
            }}
            placeholder="Cosa devi fare?"
            autoFocus
          />

          {/* Messaggio errore */}
          {error && (
            <p className="mt-3 ml-3 text-sm font-semibold text-red-500">
              {error}
            </p>
          )}
        </div>

        <div className="space-y-3">
          <label className="text-[10px] font-black uppercase text-gray-400 dark:text-gray-500 tracking-widest ml-4">
            Priority
          </label>

          <div className="bg-gray-100 dark:bg-white/5 p-1.5 rounded-[2.2rem] flex gap-1">
            {(["I", "II", "III"] as Priority[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                className={`flex-1 py-4 rounded-[1.8rem] font-black text-xs transition-all ${
                  priority === p
                    ? "bg-white dark:bg-blue-500 shadow-sm text-gray-900 dark:text-white scale-[1.02]"
                    : "text-gray-400 dark:text-gray-600"
                }`}
              >
                Level {p}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-[2.2rem] flex items-center justify-between">
          <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest ml-2">
            Deadline
          </span>

          <input
            type="date"
            className="bg-transparent font-bold text-sm outline-none text-blue-500 text-right"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-6 rounded-[2.5rem] font-black text-lg shadow-xl shadow-blue-500/20 active:scale-95 transition-all"
        >
          Save Goal
        </button>
      </form>
    </div>
  );
}