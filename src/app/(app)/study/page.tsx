'use client';

import { SessionPlanner } from '@/components/study/session-planner';
import { useApp } from '@/contexts/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { BrainCircuit, Clock, CheckCircle, Target } from 'lucide-react';
import { format } from 'date-fns';
import { StudyTimer } from '@/components/study/study-timer';
import { GoalTracker } from '@/components/study/goal-tracker';
import { StudyAssistant } from '@/components/study/study-assistant';

export default function StudyPage() {
    const { notes, studySessions } = useApp();
    const activeSession = studySessions.length > 0 ? studySessions[0] : null;

    const getNoteById = (id: string) => notes.find(note => note.id === id);

    const activeSessionNotes = activeSession
    ? activeSession.noteIds.map(getNoteById).filter((note): note is NonNullable<typeof note> => note !== undefined)
    : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Study Mode</h1>
      </div>
       <div className="grid gap-6 lg:grid-cols-2">
        <SessionPlanner />
        <Card>
            <CardHeader>
                <div className="flex items-center gap-3">
                    <BrainCircuit className="w-8 h-8 text-primary" />
                    <div>
                        <CardTitle>Current Session</CardTitle>
                        <CardDescription>Your active or most recent study session.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                {activeSession ? (
                    <div className="space-y-4">
                        <StudyTimer duration={activeSession.duration} />
                        <div>
                            <h3 className="font-semibold flex items-center gap-2"><Target className="w-4 h-4" /> Goal</h3>
                            <p className="text-muted-foreground pl-6">{activeSession.goal}</p>
                        </div>
                         <div>
                            <h3 className="font-semibold flex items-center gap-2"><Clock className="w-4 h-4" /> Duration</h3>
                            <p className="text-muted-foreground pl-6">{activeSession.duration} minutes</p>
                        </div>
                        <div>
                            <h3 className="font-semibold flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Status</h3>
                            <p className="text-muted-foreground pl-6">{activeSession.completed ? 'Completed' : 'In Progress'}</p>
                        </div>
                        <div>
                            <h3 className="font-semibold">Study Materials</h3>
                             <ScrollArea className="h-40 mt-2">
                                <div className="space-y-2 pr-4">
                                {activeSession.noteIds.map(noteId => {
                                    const note = getNoteById(noteId);
                                    if (!note) return null;
                                    return (
                                        <div key={note.id} className="p-2 border rounded-md">
                                            <p className="text-sm line-clamp-2">{note.content}</p>
                                            <div className="flex justify-between items-center mt-1">
                                                <div className="flex flex-wrap gap-1">
                                                    {note.tags.map(tag => <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>)}
                                                </div>
                                                <span className="text-xs text-muted-foreground whitespace-nowrap">{format(note.createdAt, 'MMM d')}</span>
                                            </div>
                                        </div>
                                    )
                                })}
                                </div>
                            </ScrollArea>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-16 px-4 border-2 border-dashed rounded-lg">
                        <h2 className="text-xl font-semibold">No active session</h2>
                        <p className="text-muted-foreground mt-2">Use the planner to start a new study session!</p>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <GoalTracker />
        <StudyAssistant notes={activeSessionNotes} />
      </div>
    </div>
  );
}
