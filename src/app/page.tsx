"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { getTradingIdeas } from '@/app/actions';
import type { GenerateTradingIdeasOutput } from '@/ai/schemas';
import { TradePrediction } from '@/components/trade-prediction';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { BacktestingReport } from '@/components/backtesting-report';
import { BrainCircuit, TrendingDown, TrendingUp, CircleSlash, LogOut, User } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';

const formSchema = z.object({
  asset: z.string({
    required_error: 'Please select an asset to display.',
  }),
});

const assets = [
  { value: 'BTC', label: 'Bitcoin (BTC)' },
  { value: 'ETH', label: 'Ethereum (ETH)' },
  { value: 'AAPL', label: 'Apple (AAPL)' },
  { value: 'S&P 500', label: 'S&P 500 Index' },
];

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<GenerateTradingIdeasOutput | null>(null);
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null);
  const { toast } = useToast();
  const { user, signOut } = useAuth();


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(data: z.infer<typeof formSchema>) {
    setLoading(true);
    setPrediction(null);
    setSelectedAsset(data.asset);
    try {
      const result = await getTradingIdeas(data.asset);
      setPrediction(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate predictions. Please try again.",
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const getIconForIdea = (idea: string) => {
    const lowercasedIdea = idea.toLowerCase();
    if (lowercasedIdea.includes('buy') || lowercasedIdea.includes('long') || lowercasedIdea.includes('bullish')) {
      return <TrendingUp className="h-6 w-6 text-accent" />;
    }
    if (lowercasedIdea.includes('sell') || lowercasedIdea.includes('short') || lowercasedIdea.includes('bearish')) {
      return <TrendingDown className="h-6 w-6 text-destructive" />;
    }
    return <CircleSlash className="h-6 w-6 text-muted-foreground" />;
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center">
          <div className="mr-4 flex items-center">
            <BrainCircuit className="h-8 w-8 mr-2 text-primary" />
            <h1 className="text-2xl font-bold">TradeSight AI</h1>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <ThemeToggle />
            {user ? (
              <>
                <Button variant="ghost" size="icon" onClick={signOut} aria-label="Sign out">
                  <LogOut />
                </Button>
              </>
            ) : (
              <Button asChild variant="ghost">
                <Link href="/auth/signin">Sign In</Link>
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="container py-8 md:py-12">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Smarter Trading, Simplified
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Welcome to TradeSight AI. We use artificial intelligence to give you clear, easy-to-understand ideas about what might happen in the market. No experience needed.
            </p>
          </div>
          
          { user ? (
            <>
              <Card className="mx-auto mt-10 max-w-2xl shadow-lg">
                <CardHeader>
                  <CardTitle>Get Trading Ideas</CardTitle>
                  <CardDescription>Pick an asset, and our AI will suggest what to look out for.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="asset"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Asset</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select an asset (e.g., Bitcoin)..." />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {assets.map((asset) => (
                                  <SelectItem key={asset.value} value={asset.value}>
                                    {asset.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Thinking...
                          </>
                        ) : (
                          'Get AI Insights'
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
              
              <div className="mt-12 mx-auto max-w-4xl">
                {loading && (
                  <div className="space-y-4">
                    <Card><CardHeader><Skeleton className="h-6 w-32" /></CardHeader><CardContent><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-3/4" /></CardContent></Card>
                    <Card><CardHeader><Skeleton className="h-6 w-32" /></CardHeader><CardContent><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" /></CardContent></Card>
                    <Card><CardHeader><Skeleton className="h-6 w-32" /></CardHeader><CardContent><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-2/3" /></CardContent></Card>
                  </div>
                )}

                {prediction && (
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-2xl font-bold">Trading Ideas for {form.getValues('asset')}</h3>
                    </div>
                    {prediction.tradingIdeas.map((idea, index) => (
                      <Card key={index} className="transition-all hover:shadow-lg">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                          <CardTitle className="text-lg font-medium">Idea {index + 1}</CardTitle>
                          {getIconForIdea(idea)}
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground">{idea}</p>
                        </CardContent>
                      </Card>
                    ))}
                    <Card className="bg-card/50 border-dashed">
                        <CardHeader>
                            <CardTitle className="text-lg">AI's Rationale</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground italic">{prediction.explanation}</p>
                        </CardContent>
                    </Card>
                  </div>
                )}
                
                {selectedAsset && !loading && <TradePrediction assetName={selectedAsset} />}

                {!loading && !prediction && !selectedAsset && (
                  <div className="text-center py-16 text-muted-foreground border-2 border-dashed rounded-lg mt-12">
                    <BrainCircuit className="mx-auto h-12 w-12" />
                    <p className="mt-4 text-lg font-medium">Your AI-generated ideas will appear here.</p>
                    <p className="text-sm">Select an asset above and click "Get AI Insights" to start.</p>
                  </div>
                )}
              </div>

              <div className="mt-16 mx-auto max-w-4xl">
                  <BacktestingReport />
              </div>
            </>
          ) : (
            <Card className="mx-auto mt-10 max-w-md text-center shadow-lg">
              <CardHeader>
                <CardTitle>Welcome!</CardTitle>
                <CardDescription>Please sign in to access your dashboard and AI insights.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Button asChild>
                  <Link href="/auth/signin">Sign In</Link>
                </Button>
                <Button asChild variant="outline">
                   <Link href="/auth/signup">Create an Account</Link>
                </Button>
              </CardContent>
            </Card>
          )}

        </div>
      </main>

      <footer className="py-6 md:px-8 md:py-0 border-t bg-background/50">
        <div className="container flex flex-col items-center justify-center gap-4 md:h-24 text-center">
            <p className="text-xs leading-loose text-muted-foreground">
              Built with Next.js and Genkit. The content is for informational purposes only, you should not construe any such information as legal, tax, investment, financial, or other advice.
            </p>
        </div>
      </footer>
    </div>
  );
}
