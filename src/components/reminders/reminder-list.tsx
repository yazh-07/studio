'use client';

import { useApp } from '@/contexts/app-context';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BellRing, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export function ReminderList() {
  const { reminders } = useApp();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upcoming Reminders</CardTitle>
        <CardDescription>
          PinkAI will send you a motivational nudge at the scheduled time.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {reminders.length > 0 ? (
          <div className="space-y-4">
            {reminders.map((reminder) => (
              <div key={reminder.id} className="flex items-start gap-4 p-3 rounded-lg bg-muted/50">
                <BellRing className="h-6 w-6 text-primary mt-1" />
                <div className="flex-1">
                  <p className="font-semibold">{reminder.motivationalText}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {format(reminder.reminderAt, "PPP 'at' p")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-4 border-2 border-dashed rounded-lg">
            <h2 className="text-xl font-semibold">No reminders yet</h2>
            <p className="text-muted-foreground mt-2">
              Click &quot;New Reminder&quot; to schedule a motivational boost.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
