import type { Note, Task } from './types';

export const initialNotes: Note[] = [
  {
    id: 'note-1',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    content: "Feeling really productive today! I managed to finish the main feature for the project. It's a huge relief and I'm proud of the work.",
    tags: ['work', 'project', 'achievement'],
    sentiment: {
      sentiment: 'Positive',
      score: 0.9,
      analysis: 'The user expresses strong positive emotions related to productivity and accomplishment.'
    }
  },
  {
    id: 'note-2',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    content: "A bit worried about the upcoming presentation. I need to make sure I'm well-prepared. Public speaking is always a challenge for me.",
    tags: ['work', 'anxiety'],
    sentiment: {
      sentiment: 'Negative',
      score: -0.6,
      analysis: 'The user expresses anxiety and concern about a future event.'
    }
  },
  {
    id: 'note-3',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    content: "Had a wonderful coffee with an old friend. It was great to catch up and reminisce about old times. Feeling grateful for these connections.",
    tags: ['personal', 'friends', 'gratitude'],
    sentiment: {
        sentiment: 'Positive',
        score: 0.95,
        analysis: 'The user expresses feelings of happiness, connection, and gratitude.'
    }
  }
];

export const initialTasks: Task[] = [
    {
        id: 'task-1',
        createdAt: new Date(),
        content: 'Prepare slides for presentation',
        completed: false
    },
    {
        id: 'task-2',
        createdAt: new Date(),
        content: 'Follow up with the design team',
        completed: false
    },
    {
        id: 'task-3',
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
        content: 'Review the latest user feedback',
        completed: true
    }
];
