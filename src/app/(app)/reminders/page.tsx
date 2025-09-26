'use client';

import { ReminderList } from '@/components/reminders/reminder-list';
import { NewReminderDialog } from '@/components/reminders/new-reminder-dialog';

export default function RemindersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Reminders</h1>
        <NewReminderDialog />
      </div>
      <ReminderList />
    </div>
  );
}
