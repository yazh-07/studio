'use client';

import { useApp } from '@/contexts/app-context';
import { TaskList } from '@/components/planner/task-list';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

export default function PlannerPage() {
    const { tasks, toggleTask } = useApp();

    const completedTasks = tasks.filter(task => task.completed);
    const upcomingTasks = tasks.filter(task => !task.completed);

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold">Planner</h1>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
            <TaskList />
            <Card>
                <CardHeader>
                    <CardTitle>Completed Tasks</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-2">
                        {completedTasks.length > 0 ? (
                            completedTasks.map((task) => (
                            <div key={task.id} className="flex items-center gap-3 p-2 rounded-md bg-muted/50">
                                <Checkbox
                                id={`task-${task.id}`}
                                checked={task.completed}
                                onCheckedChange={() => toggleTask(task.id)}
                                />
                                <label
                                htmlFor={`task-${task.id}`}
                                className={cn('flex-1 text-sm font-medium leading-none cursor-pointer',
                                    'line-through text-muted-foreground'
                                )}
                                >
                                {task.content}
                                </label>
                                <span className="text-xs text-muted-foreground">{format(task.createdAt, 'MMM d')}</span>
                            </div>
                            ))
                        ) : (
                            <p className="text-sm text-center text-muted-foreground py-4">No completed tasks yet.</p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
