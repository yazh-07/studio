'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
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
import { format, subDays } from 'date-fns';

const chartConfig = {
  sentiment: {
    label: 'Sentiment Score',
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

export function SentimentChart() {
  const { notes } = useApp();

  const last7Days = Array.from({ length: 7 }, (_, i) => subDays(new Date(), i)).reverse();

  const chartData = last7Days.map(date => {
    const notesOnDate = notes.filter(note => format(note.createdAt, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd'));
    
    let totalScore = 0;
    if (notesOnDate.length > 0) {
      totalScore = notesOnDate.reduce((acc, note) => acc + (note.sentiment?.score || 0), 0) / notesOnDate.length;
    }

    return {
      date: format(date, 'MMM d'),
      sentiment: totalScore,
      fill: totalScore > 0.1 ? 'var(--color-positive)' : totalScore < -0.1 ? 'var(--color-negative)' : 'var(--color-neutral)',
    };
  });


  return (
    <Card>
      <CardHeader>
        <CardTitle>Sentiment Over Time</CardTitle>
        <CardDescription>Average sentiment of your notes from the last 7 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <BarChart accessibilityLayer data={chartData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
             <YAxis
              domain={[-1, 1]}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Bar dataKey="sentiment" radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
