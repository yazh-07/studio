'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useApp } from '@/contexts/app-context';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { BookOpenCheck } from 'lucide-react';
import { format } from 'date-fns';

const formSchema = z.object({
  goal: z.string().min(3, { message: 'Goal must be at least 3 characters long.' }),
  duration: z.coerce.number().min(5, { message: 'Duration must be at least 5 minutes.' }),
  noteIds: z.array(z.string()).min(1, { message: 'Please select at least one note to study.' }),
});

export function SessionPlanner() {
  const { notes, addStudySession } = useApp();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      goal: '',
      duration: 30,
      noteIds: [],
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    addStudySession(values);
    form.reset();
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <div className="flex items-center gap-3">
            <BookOpenCheck className="w-8 h-8 text-primary" />
            <div>
                <CardTitle>Study Session Planner</CardTitle>
                <CardDescription>
                Plan a focused learning session.
                </CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="goal"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Study Goal</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Review concepts for chemistry exam" {...field} />
                  </FormControl>
                  <FormDescription>
                    What do you want to accomplish in this session?
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Duration (minutes)</FormLabel>
                   <Select onValueChange={(value) => field.onChange(parseInt(value, 10))} defaultValue={String(field.value)}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a duration" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="15">15 minutes</SelectItem>
                      <SelectItem value="30">30 minutes</SelectItem>
                      <SelectItem value="45">45 minutes</SelectItem>
                      <SelectItem value="60">60 minutes</SelectItem>
                      <SelectItem value="90">90 minutes</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="noteIds"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel className="text-base">Select Notes</FormLabel>
                    <FormDescription>
                      Choose the notes you want to focus on during this session.
                    </FormDescription>
                  </div>
                  <ScrollArea className="h-48 rounded-md border p-4">
                    {notes.map((note) => (
                      <FormField
                        key={note.id}
                        control={form.control}
                        name="noteIds"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={note.id}
                              className="flex flex-row items-start space-x-3 space-y-0 mb-3"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(note.id)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, note.id])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== note.id
                                          )
                                        )
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal w-full cursor-pointer">
                                <div className="flex justify-between items-start">
                                    <p className="line-clamp-2 pr-4">{note.content}</p>
                                    <span className="text-xs text-muted-foreground whitespace-nowrap">{format(note.createdAt, 'MMM d')}</span>
                                </div>
                              </FormLabel>
                            </FormItem>
                          )
                        }}
                      />
                    ))}
                  </ScrollArea>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Start Study Session</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
