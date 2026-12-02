import type { Metadata } from "next";
import TaskList from "@/components/TaskList";

export const metadata: Metadata = { title: "Tasks" };

export default function TasksPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-3xl font-bold">Tasks</h1>
      <p className="mb-6 mt-1 text-sm text-slate-500">
        Project requirements for students.
      </p>
      <TaskList />
    </div>
  );
}