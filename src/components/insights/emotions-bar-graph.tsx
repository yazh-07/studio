'use client';

import { Bar, BarChart, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from '@/components/ui/chart';
import { useApp } from '@/contexts/app-context';

const chartConfig = {
  emotions: {
    label: 'Emotions',
  },
  positive: {
    label: 'Positive',
    color: 'hsl(var(--chart-2))',
  },
  negative: {
    label: 'Negative',
    color: 'hsl(var(--destructive))',
  },
  neutral: {
    label: 'Neutral',
    color: 'hsl(var(--chart-3))',
  },
} satisfies ChartConfig;

export function EmotionsBarGraph() {
  const { notes } = useApp();

  const emotionCounts = notes.reduce(
    (acc, note) => {
      const sentiment = note.sentiment?.sentiment?.toLowerCase() || 'neutral';
      if (sentiment in acc) {
        acc[sentiment as keyof typeof acc]++;
      }
      return acc;
    },
    { positive: 0, negative: 0, neutral: 0 }
  );
  
  const chartData = [
    { emotion: 'Positive', count: emotionCounts.positive, fill: 'var(--color-positive)' },
    { emotion: 'Negative', count: emotionCounts.negative, fill: 'var(--color-negative)' },
    { emotion: 'Neutral', count: emotionCounts.neutral, fill: 'var(--color-neutral)' },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Emotion Distribution</CardTitle>
        <CardDescription>A summary of the sentiments in your notes.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <BarChart accessibilityLayer data={chartData} layout="vertical" margin={{ left: 10 }}>
            <XAxis type="number" hide />
            <YAxis
              dataKey="emotion"
              type="category"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={80}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="count" name="Notes" radius={5} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
