'use client';

import type { ReactNode } from 'react';
import { createContext, useContext, useState, useCallback } from 'react';
import { useToast } from "@/hooks/use-toast";
import type { Note, Task, StudySession, StudyGoal } from '@/lib/types';
import { initialNotes, initialTasks } from '@/lib/data';
import { analyzeNoteSentiment } from '@/ai/flows/sentiment-analysis-for-notes';
import { generateReflectionPrompt } from '@/ai/flows/ai-powered-reflection-prompts';

interface AppContextType {
  notes: Note[];
  tasks: Task[];
  studySessions: StudySession[];
  studyGoals: StudyGoal[];
  addNote: (content: string, tags: string[]) => Promise<void>;
  addTask: (content: string) => void;
  toggleTask: (id: string) => void;
  addStudySession: (session: Omit<StudySession, 'id' | 'startTime' | 'completed'>) => void;
  addStudyGoal: (title: string) => void;
  toggleStudyGoal: (id: string) => void;
  removeStudyGoal: (id: string) => void;
  getReflectionPrompt: () => Promise<string>;
  loading: {
    addNote: boolean;
    getReflectionPrompt: boolean;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [studySessions, setStudySessions] = useState<StudySession[]>([]);
  const [studyGoals, setStudyGoals] = useState<StudyGoal[]>([]);
  const [loading, setLoading] = useState({
    addNote: false,
    getReflectionPrompt: false,
  });
  const { toast } = useToast();

  const addNote = useCallback(async (content: string, tags: string[]) => {
    setLoading(prev => ({ ...prev, addNote: true }));
    try {
      const sentiment = await analyzeNoteSentiment({ noteContent: content });
      const newNote: Note = {
        id: `note-${Date.now()}`,
        createdAt: new Date(),
        content,
        tags,
        sentiment,
      };
      setNotes(prev => [newNote, ...prev]);
    } catch (error) {
      console.error("Failed to add note:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not analyze and save the note. Please try again.",
      });
    } finally {
      setLoading(prev => ({ ...prev, addNote: false }));
    }
  }, [toast]);

  const addTask = useCallback((content: string) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      createdAt: new Date(),
      content,
      completed: false,
    };
    setTasks(prev => [newTask, ...prev]);
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);
  
  const addStudySession = useCallback((session: Omit<StudySession, 'id' | 'startTime' | 'completed'>) => {
    const newSession: StudySession = {
        ...session,
        id: `session-${Date.now()}`,
        startTime: new Date(),
        completed: false,
    };
    setStudySessions(prev => [newSession, ...prev]);
  }, []);

  const addStudyGoal = useCallback((title: string) => {
    const newGoal: StudyGoal = {
        id: `goal-${Date.now()}`,
        title,
        completed: false,
    };
    setStudyGoals(prev => [newGoal, ...prev]);
  }, []);

  const toggleStudyGoal = useCallback((id: string) => {
    setStudyGoals(prev =>
      prev.map(goal =>
        goal.id === id ? { ...goal, completed: !goal.completed } : goal
      )
    );
  }, []);

  const removeStudyGoal = useCallback((id: string) => {
    setStudyGoals(prev => prev.filter(goal => goal.id !== id));
  }, []);

  const getReflectionPrompt = useCallback(async () => {
    setLoading(prev => ({ ...prev, getReflectionPrompt: true }));
    try {
      const userContext = notes
        .slice(0, 5)
        .map(note => note.content)
        .join('\n\n');
      const { prompt } = await generateReflectionPrompt({ userContext: userContext || "The user has not written any notes yet. Please provide a general reflection prompt." });
      return prompt;
    } catch (error) {
      console.error("Failed to get reflection prompt:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not get a reflection prompt. Please try again.",
      });
      return "There was an error generating a prompt. What's on your mind today?";
    } finally {
      setLoading(prev => ({ ...prev, getReflectionPrompt: false }));
    }
  }, [notes, toast]);

  return (
    <AppContext.Provider value={{ notes, tasks, studySessions, studyGoals, addNote, addTask, toggleTask, addStudySession, addStudyGoal, toggleStudyGoal, removeStudyGoal, getReflectionPrompt, loading }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppContextProvider');
  }
  return context;
}
