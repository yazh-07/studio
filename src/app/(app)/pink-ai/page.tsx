'use client';

import { useState } from 'react';
import { useApp } from '@/contexts/app-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles, Loader2, Bot } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import type { PinkAICheerOutput } from '@/ai/flows/pink-ai-cheer-up';
import { getPinkAICheer } from '@/ai/flows/pink-ai-cheer-up';

export default function PinkAIPage() {
  const { notes } = useApp();
  const [aiResponse, setAiResponse] = useState<PinkAICheerOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGetCheer = async () => {
    setIsLoading(true);
    setAiResponse(null);
    try {
      const userContext = notes
        .slice(0, 5)
        .map(note => note.content)
        .join('\n\n');
      
      const response = await getPinkAICheer({ userContext: userContext || "The user has not written any notes yet. Please provide a general uplifting message." });
      setAiResponse(response);
    } catch (error) {
      console.error('Failed to get PinkAI cheer:', error);
      // Handle error state in UI if desired
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">PinkAI Assistant</h1>
      </div>
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <Bot className="w-16 h-16 text-primary" />
            </div>
          <CardTitle>Your Personal Cheerleader</CardTitle>
          <CardDescription>
            PinkAI analyzes your recent notes to give you a personalized boost of encouragement. Feeling down or proud? Let PinkAI cheer you on!
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Button onClick={handleGetCheer} disabled={isLoading} size="lg">
            {isLoading ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-5 w-5" />
            )}
            {isLoading ? 'Thinking...' : 'Uplift Me!'}
          </Button>

          {isLoading && (
             <div className="mt-8 space-y-4">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-3/4 mx-auto" />
                <Skeleton className="h-12 w-full mt-4" />
             </div>
          )}

          {aiResponse && (
            <div className="mt-8 text-left p-4 border rounded-lg bg-muted/50">
              <p className="text-lg mb-4">{aiResponse.text}</p>
              {aiResponse.audioDataUri && (
                <audio controls className="w-full">
                  <source src={aiResponse.audioDataUri} type="audio/wav" />
                  Your browser does not support the audio element.
                </audio>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
