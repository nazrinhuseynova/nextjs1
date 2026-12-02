"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const initial = [
  { id: 1, title: "Create Next.js project with App Router", done: true },
  { id: 2, title: "Implement pages: Home, Products, Product Detail", done: true },
  { id: 3, title: "Add Comments and Rating system", done: false },
  { id: 4, title: "Create Tasks, About and Contact pages", done: false },
  { id: 5, title: "Add responsive and modern UI (e.g., Tailwind CSS)", done: false },
  { id: 6, title: "Deploy the project (Vercel recommended)", done: false },
];

export default function TaskList() {
  const [tasks, setTasks] = useState(initial);
  const [text, setText] = useState("");

  const doneCount = tasks.filter((t) => t.done).length;
  const percent = Math.round((doneCount / tasks.length) * 100);

  function toggle(id: number) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  function add(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim()) return;
    setTasks((prev) => [...prev, { id: Date.now(), title: text.trim(), done: false }]);
    setText("");
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <div className="mb-4">
        <div className="mb-1 flex justify-between text-xs text-slate-500">
          <span>
            {doneCount} / {tasks.length} completed
          </span>
          <span>{percent}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full bg-blue-600 transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      <ul className="space-y-2">
        {tasks.map((t) => (
          <li key={t.id}>
            <button
              type="button"
              onClick={() => toggle(t.id)}
              className="flex w-full items-center gap-3 rounded-lg border border-slate-200 px-3 py-2.5 text-left text-sm hover:bg-slate-50"
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded border ${
                  t.done ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300"
                }`}
              >
                {t.done && <Check size={14} />}
              </span>
              <span className={t.done ? "text-slate-400 line-through" : ""}>
                {t.title}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={add} className="mt-4 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Add
        </button>
      </form>
    </div>
  );
}