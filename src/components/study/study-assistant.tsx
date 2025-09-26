'use client';

import { useState } from 'react';
import type { Note } from '@/lib/types';
import { studyAssistant } from '@/ai/flows/study-assistant';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, Send, Book, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface StudyAssistantProps {
  notes: Note[];
}

export function StudyAssistant({ notes }: StudyAssistantProps) {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleQuery = async (userQuery: string) => {
    if (!userQuery.trim() || !notes.length) return;

    setIsLoading(true);
    setResponse('');
    
    try {
      const context = notes.map(note => note.content).join('\n\n---\n\n');
      const result = await studyAssistant({ context, query: userQuery });
      setResponse(result.response);
    } catch (error) {
      console.error('Study assistant error:', error);
      setResponse('Sorry, I had trouble processing that. Please try again.');
    } finally {
      setIsLoading(false);
      setQuery('');
    }
  };
  
  const handleSummarize = () => {
    handleQuery('Please provide a concise summary of these notes.');
  };

  const hasActiveSession = notes.length > 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
            <Bot className="w-8 h-8 text-primary" />
            <div>
                <CardTitle>PinkAI Study Assistant</CardTitle>
                <CardDescription>
                    Ask questions or get summaries of your session notes.
                </CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        {!hasActiveSession ? (
             <div className="text-center py-10">
                <p className="text-muted-foreground">Start a study session to activate the assistant.</p>
            </div>
        ) : (
            <div className="flex flex-col h-[280px]">
                <ScrollArea className="flex-1 pr-4 -mr-4 mb-4">
                    {isLoading ? (
                         <div className="space-y-2">
                            <Skeleton className="h-4 w-12" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-4/5" />
                         </div>
                    ) : response ? (
                        <div>
                            <h4 className="font-semibold mb-2">PinkAI says:</h4>
                            <p className="text-sm whitespace-pre-wrap">{response}</p>
                        </div>
                    ) : (
                        <div className="text-center text-muted-foreground pt-12">
                            <p>Ask a question about your notes below!</p>
                        </div>
                    )}
                </ScrollArea>
                <div className="mt-auto space-y-2">
                     <div className="flex gap-2">
                        <Input
                            placeholder="Ask a question..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleQuery(query)}
                            disabled={isLoading}
                        />
                        <Button onClick={() => handleQuery(query)} disabled={isLoading || !query.trim()} size="icon" aria-label="Send question">
                             {isLoading && !query ? <Loader2 className="animate-spin" /> : <Send />}
                        </Button>
                    </div>
                     <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={handleSummarize}
                        disabled={isLoading}
                    >
                         {isLoading ? <Loader2 className="animate-spin mr-2" /> : <Book className="mr-2" />}
                        Summarize Notes
                    </Button>
                </div>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
