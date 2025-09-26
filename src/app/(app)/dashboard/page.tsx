'use client';

import { useApp } from '@/contexts/app-context';
import { ReflectionPrompt } from '@/components/dashboard/reflection-prompt';
import { NoteCard } from '@/components/notes/note-card';
import { TaskList } from '@/components/planner/task-list';

export default function DashboardPage() {
  const { notes } = useApp();
  const recentNotes = notes.slice(0, 3);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <ReflectionPrompt />
        <TaskList />
      </div>
      <div>
        <h2 className="text-2xl font-semibold mb-4">Recent Notes</h2>
        {recentNotes.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {recentNotes.map((note) => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        ) : (
            <div className="text-center py-8 px-4 border-2 border-dashed rounded-lg">
                <p className="text-muted-foreground">You haven&apos;t written any notes yet.</p>
                <p className="text-muted-foreground mt-1">Start by adding a new note!</p>
            </div>
        )}
      </div>
    </div>
  );
}
