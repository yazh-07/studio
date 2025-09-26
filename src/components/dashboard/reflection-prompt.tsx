'use client';

import { useState } from 'react';
import { Wand2, RefreshCw } from 'lucide-react';
import { useApp } from '@/contexts/app-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '../ui/skeleton';

export function ReflectionPrompt() {
  const [prompt, setPrompt] = useState<string>('');
  const { getReflectionPrompt, loading } = useApp();

  const handleGetPrompt = async () => {
    const newPrompt = await getReflectionPrompt();
    setPrompt(newPrompt);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-base font-medium">Reflection Prompt</CardTitle>
        <Wand2 className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="min-h-[6rem] text-lg font-semibold text-primary">
          {loading.getReflectionPrompt ? (
            <div className="space-y-2">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-3/4" />
            </div>
          ) : (
            prompt || 'Click the button to get a personalized reflection prompt.'
          )}
        </div>
        <Button
          onClick={handleGetPrompt}
          disabled={loading.getReflectionPrompt}
          className="mt-4"
        >
          <RefreshCw className={`mr-2 h-4 w-4 ${loading.getReflectionPrompt ? 'animate-spin' : ''}`} />
          {prompt ? 'New Prompt' : 'Get Prompt'}
        </Button>
      </CardContent>
    </Card>
  );
}
