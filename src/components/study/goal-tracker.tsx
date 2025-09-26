'use client';

import { useState } from 'react';
import { useApp } from '@/contexts/app-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { Plus, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function GoalTracker() {
  const { studyGoals, addStudyGoal, toggleStudyGoal, removeStudyGoal } = useApp();
  const [newGoal, setNewGoal] = useState('');

  const handleAddGoal = () => {
    if (newGoal.trim()) {
      addStudyGoal(newGoal.trim());
      setNewGoal('');
    }
  };

  const completedGoals = studyGoals.filter(goal => goal.completed).length;
  const totalGoals = studyGoals.length;
  const completionPercentage = totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Study Goal Tracker</CardTitle>
        <CardDescription>Define and track your long-term academic objectives.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 mb-4">
          <Input
            placeholder="e.g., Master organic chemistry"
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddGoal()}
          />
          <Button onClick={handleAddGoal} size="icon" aria-label="Add goal">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-4">
            <div>
                <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium">Overall Goal Progress</span>
                    <span className="text-sm text-muted-foreground">{completedGoals} of {totalGoals} goals completed</span>
                </div>
                <Progress value={completionPercentage} />
            </div>
            <div className="space-y-2">
            {studyGoals.length > 0 ? (
                studyGoals.map((goal) => (
                <div key={goal.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-muted group">
                    <Checkbox
                        id={`goal-${goal.id}`}
                        checked={goal.completed}
                        onCheckedChange={() => toggleStudyGoal(goal.id)}
                    />
                    <label
                        htmlFor={`goal-${goal.id}`}
                        className={cn('flex-1 text-sm font-medium leading-none cursor-pointer',
                            goal.completed ? 'line-through text-muted-foreground' : ''
                        )}
                    >
                    {goal.title}
                    </label>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 opacity-0 group-hover:opacity-100"
                        onClick={() => removeStudyGoal(goal.id)}
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
                ))
            ) : (
                <p className="text-sm text-center text-muted-foreground py-4">No study goals yet. Add one to get started!</p>
            )}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
