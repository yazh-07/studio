'use client';

import { useApp } from '@/contexts/app-context';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export function ProductivityOverview() {
    const { tasks } = useApp();

    const completedTasks = tasks.filter(task => task.completed).length;
    const totalTasks = tasks.length;
    const completionPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

    return (
        <Card>
            <CardHeader>
                <CardTitle>Productivity Overview</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div>
                        <div className="flex justify-between mb-1">
                            <span className="text-sm font-medium">Overall Progress</span>
                            <span className="text-sm text-muted-foreground">{completedTasks} of {totalTasks} tasks completed</span>
                        </div>
                        <Progress value={completionPercentage} aria-label={`${completionPercentage.toFixed(0)}% complete`} />
                    </div>
                     <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                            <p className="text-2xl font-bold">{totalTasks}</p>
                            <p className="text-sm text-muted-foreground">Total Tasks</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold">{completedTasks}</p>
                            <p className="text-sm text-muted-foreground">Completed</p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
