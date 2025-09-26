'use client';

import { useApp } from '@/contexts/app-context';
import { NoteCard } from '@/components/notes/note-card';
import { NewNoteDialog } from '@/components/notes/new-note-dialog';
import { SentimentChart } from '@/components/insights/sentiment-chart';
import { EmotionsBarGraph } from '@/components/insights/emotions-bar-graph';

export default function NotesPage() {
  const { notes } = useApp();

  return (
    <div className="space-y-6">
       <div className="grid gap-6 lg:grid-cols-2 mb-6">
          <SentimentChart />
          <EmotionsBarGraph />
        </div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Notes</h1>
        <NewNoteDialog />
      </div>
      {notes.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-4 border-2 border-dashed rounded-lg">
            <h2 className="text-xl font-semibold">No notes yet</h2>
            <p className="text-muted-foreground mt-2">Click &quot;New Note&quot; to start your journey of reflection.</p>
        </div>
      )}
    </div>
  );
}
