"use client";

import { useState, useEffect } from 'react';
import { getNextTradePrediction } from '@/app/actions';
import type { PredictNextTradeOutput } from '@/ai/schemas';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { TrendingUp, TrendingDown, CircleSlash, Gauge, Bot } from 'lucide-react';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"


interface TradePredictionProps {
  assetName: string;
}

const timeframes = ['minute', 'hour', 'week'] as const;
type Timeframe = typeof timeframes[number];

const chartConfig = {
  price: {
    label: "Price",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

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
      // Reset state when asset changes
      setPredictions({ minute: null, hour: null, week: null });
      setLoading({ minute: true, hour: true, week: true });

      for (const timeframe of timeframes) {
        try {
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
    if (assetName) {
      fetchPredictions();
    }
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <div className="flex items-center gap-4">
                  <Skeleton className="h-8 w-8 rounded-full" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
            </div>
            <div>
              <Skeleton className="h-[200px] w-full" />
            </div>
          </div>
        </div>
      );
    }

    const prediction = predictions[timeframe];

    if (!prediction) {
      return <p className="text-destructive pt-4">Could not get a prediction for this timeframe. Please try again later.</p>;
    }

    return (
      <div className="space-y-4 pt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-xl font-semibold capitalize">{prediction.suggestedAction}</h3>
                        <p className="text-muted-foreground">{prediction.prediction}</p>
                    </div>
                    {getIconForAction(prediction.suggestedAction)}
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Gauge className="h-4 w-4" />
                    <span>AI Confidence: </span>
                    <span className="font-bold text-foreground">{Math.round(prediction.confidence * 100)}%</span>
                </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-2 text-center text-muted-foreground">Predicted Price Path</h4>
               <ChartContainer config={chartConfig} className="h-[200px] w-full">
                  <LineChart data={prediction.chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }} accessibilityLayer>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                      <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(value) => `$${value}`} domain={['dataMin', 'dataMax']} fontSize={12} />
                      <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                      <Line dataKey="price" type="monotone" stroke="var(--color-price)" strokeWidth={2} dot={{ r: 4, fill: "var(--color-price)", stroke: "var(--background)" }} />
                  </LineChart>
              </ChartContainer>
            </div>
        </div>
      </div>
    );
  };

  return (
    <Card className="mt-8 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Bot />
            AI Price Forecast for {assetName}
        </CardTitle>
        <CardDescription>
          Our AI's guess for what might happen next. Remember, this is not financial advice.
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
