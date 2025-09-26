'use client';

import { SentimentChart } from '@/components/insights/sentiment-chart';
import { ProductivityOverview } from '@/components/insights/productivity-overview';
import { EmotionsBarGraph } from '@/components/insights/emotions-bar-graph';

export default function InsightsPage() {
  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold">Insights</h1>
        <div className="grid gap-6 lg:grid-cols-2">
            <SentimentChart />
            <ProductivityOverview />
        </div>
        <div>
          <EmotionsBarGraph />
        </div>
    </div>
  );
}
