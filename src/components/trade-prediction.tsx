"use client";

import { useState, useEffect } from 'react';
import { getNextTradePrediction } from '@/app/actions';
import type { PredictNextTradeOutput } from '@/ai/schemas';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { TrendingUp, TrendingDown, CircleSlash, Gauge, Bot } from 'lucide-react';

interface TradePredictionProps {
  assetName: string;
}

const timeframes = ['minute', 'hour', 'week'] as const;
type Timeframe = typeof timeframes[number];

export function TradePrediction({ assetName }: TradePredictionProps) {
  const [predictions, setPredictions] = useState<Record<Timeframe, PredictNextTradeOutput | null>>({
    minute: null,
    hour: null,
    week: null,
  });
  const [loading, setLoading] = useState<Record<Timeframe, boolean>>({
    minute: true,
    hour: true,
    week: true,
  });

  useEffect(() => {
    async function fetchPredictions() {
      for (const timeframe of timeframes) {
        try {
          setLoading(prev => ({ ...prev, [timeframe]: true }));
          const result = await getNextTradePrediction({ assetName, timeframe });
          setPredictions(prev => ({ ...prev, [timeframe]: result }));
        } catch (error) {
          console.error(`Failed to get prediction for ${timeframe}:`, error);
          setPredictions(prev => ({ ...prev, [timeframe]: null }));
        } finally {
          setLoading(prev => ({ ...prev, [timeframe]: false }));
        }
      }
    }
    fetchPredictions();
  }, [assetName]);

  const getIconForAction = (action: 'buy' | 'sell' | 'hold') => {
    switch (action) {
      case 'buy': return <TrendingUp className="h-6 w-6 text-accent" />;
      case 'sell': return <TrendingDown className="h-6 w-6 text-destructive" />;
      case 'hold': return <CircleSlash className="h-6 w-6 text-muted-foreground" />;
      default: return null;
    }
  };
  
  const renderPrediction = (timeframe: Timeframe) => {
    if (loading[timeframe]) {
      return (
        <div className="space-y-4 pt-4">
          <Skeleton className="h-6 w-1/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <div className="flex items-center gap-4">
             <Skeleton className="h-8 w-8 rounded-full" />
             <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      );
    }

    const prediction = predictions[timeframe];

    if (!prediction) {
      return <p className="text-destructive pt-4">Failed to load prediction for this timeframe.</p>;
    }

    return (
      <div className="space-y-4 pt-4">
        <div className="flex justify-between items-start">
            <div>
                <h3 className="text-xl font-semibold">{prediction.suggestedAction.charAt(0).toUpperCase() + prediction.suggestedAction.slice(1)}</h3>
                <p className="text-muted-foreground">{prediction.prediction}</p>
            </div>
            {getIconForAction(prediction.suggestedAction)}
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Gauge className="h-4 w-4" />
            <span>Confidence: </span>
            <span className="font-bold text-foreground">{Math.round(prediction.confidence * 100)}%</span>
        </div>
      </div>
    );
  };

  return (
    <Card className="mt-8 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Bot />
            Short-Term Trade Predictions for {assetName}
        </CardTitle>
        <CardDescription>
          AI-powered forecast for the next minute, hour, and week.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="minute">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="minute">Next Minute</TabsTrigger>
            <TabsTrigger value="hour">Next Hour</TabsTrigger>
            <TabsTrigger value="week">Next Week</TabsTrigger>
          </TabsList>
          <TabsContent value="minute">
            {renderPrediction('minute')}
          </TabsContent>
          <TabsContent value="hour">
            {renderPrediction('hour')}
          </TabsContent>
          <TabsContent value="week">
            {renderPrediction('week')}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
