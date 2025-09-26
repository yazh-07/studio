'use client';

import { useState } from 'react';
import { PlusCircle, Loader2, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useApp } from '@/contexts/app-context';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

export function NewReminderDialog() {
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState('');
  const [reminderAt, setReminderAt] = useState<Date | undefined>();
  const [time, setTime] = useState('12:00');

  const { addReminder, loading } = useApp();

  const handleSubmit = async () => {
    if (!content.trim() || !reminderAt || !time) return;
    
    const [hours, minutes] = time.split(':').map(Number);
    const finalDate = new Date(reminderAt);
    finalDate.setHours(hours, minutes);

    await addReminder(content, finalDate);
    setContent('');
    setReminderAt(undefined);
    setTime('12:00');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Reminder
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Set a new reminder</DialogTitle>
          <DialogDescription>
            Let PinkAI give you a motivational boost for your tasks.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="reminder-content">Reminder</Label>
            <Input
              id="reminder-content"
              placeholder="e.g., Study for the big exam"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
           <div className="grid grid-cols-2 gap-4">
             <div className="grid gap-2">
                <Label htmlFor="reminder-date">Date</Label>
                 <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        variant={"outline"}
                        className={cn(
                        "justify-start text-left font-normal",
                        !reminderAt && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {reminderAt ? format(reminderAt, "PPP") : <span>Pick a date</span>}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                    <Calendar
                        mode="single"
                        selected={reminderAt}
                        onSelect={setReminderAt}
                        initialFocus
                    />
                    </PopoverContent>
                </Popover>
            </div>
            <div className="grid gap-2">
                <Label htmlFor="reminder-time">Time</Label>
                <Input
                id="reminder-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                />
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button
            onClick={handleSubmit}
            disabled={loading.addReminder || !content.trim() || !reminderAt}
          >
            {loading.addReminder ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            Set Reminder
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
