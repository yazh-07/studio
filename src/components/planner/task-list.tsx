'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/contexts/app-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Task } from '@/lib/types';

export function TaskList() {
  const { tasks, addTask, toggleTask } = useApp();
  const [newTaskContent, setNewTaskContent] = useState('');
  const [todayTasks, setTodayTasks] = useState<Task[]>([]);

  useEffect(() => {
    const today = new Date();
    const filteredTasks = tasks.filter(task => {
      const taskDate = new Date(task.createdAt);
      return taskDate.getDate() === today.getDate() &&
             taskDate.getMonth() === today.getMonth() &&
             taskDate.getFullYear() === today.getFullYear() &&
             !task.completed;
    });
    setTodayTasks(filteredTasks);
  }, [tasks]);

  const handleAddTask = () => {
    if (newTaskContent.trim()) {
      addTask(newTaskContent.trim());
      setNewTaskContent('');
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Today's Plan</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Add a new task..."
            value={newTaskContent}
            onChange={(e) => setNewTaskContent(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
          />
          <Button onClick={handleAddTask} size="icon" aria-label="Add task">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-2">
          {todayTasks.length > 0 ? (
            todayTasks.map((task) => (
              <div key={task.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-muted">
                <Checkbox
                  id={`task-${task.id}`}
                  checked={task.completed}
                  onCheckedChange={() => toggleTask(task.id)}
                />
                <label
                  htmlFor={`task-${task.id}`}
                  className={cn('flex-1 text-sm font-medium leading-none cursor-pointer',
                    task.completed ? 'line-through text-muted-foreground' : ''
                  )}
                >
                  {task.content}
                </label>
              </div>
            ))
          ) : (
            <p className="text-sm text-center text-muted-foreground py-4">No tasks for today. Add one!</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
