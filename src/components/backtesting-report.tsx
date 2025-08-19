"use client"

import { useState } from "react"
import { Bar, BarChart, Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Zap, Bot, Newspaper, BarChart2 } from "lucide-react"

const initialChartData = [
  { month: "Jan", portfolioValue: 10000 },
  { month: "Feb", portfolioValue: 10500 },
  { month: "Mar", portfolioValue: 10200 },
  { month: "Apr", portfolioValue: 11000 },
  { month: "May", portfolioValue: 11500 },
  { month: "Jun", portfolioValue: 12200 },
]

const autoTradeChartData = [
    { month: "Jan", portfolioValue: 10000 },
    { month: "Feb", portfolioValue: 10800 },
    { month: "Mar", portfolioValue: 11200 },
    { month: "Apr", portfolioValue: 12500 },
    { month: "May", portfolioValue: 13100 },
    { month: "Jun", portfolioValue: 14500 },
]

const chartConfig = {
  portfolioValue: {
    label: "Portfolio Value",
    color: "hsl(var(--primary))",
  },
  trades: {
    label: "Trades",
    color: "hsl(var(--accent))",
  }
} satisfies ChartConfig

const initialMetrics = [
  { metric: "Model Accuracy", value: "82.5%", description: "How often the AI's predictions were correct." },
  { metric: "Profit Factor", value: "2.15", description: "Gross profit divided by gross loss." },
  { metric: "Sharpe Ratio", value: "1.78", description: "A measure of risk-adjusted return." },
  { metric: "Max Drawdown", value: "-12.3%", description: "The largest drop from a peak to a trough." },
]

const autoTradeMetrics = [
    { metric: "Trades Won vs. Lost", value: "112 / 38", description: "Number of profitable vs. unprofitable trades." },
    { metric: "Profit Factor", value: "3.50", description: "Shows higher profit for every dollar at risk." },
    { metric: "Risk/Reward Ratio", value: "1 : 2.8", description: "Average potential reward for every dollar risked." },
    { metric: "Max Drawdown", value: "-8.5%", description: "The portfolio experienced smaller dips." },
]

const advancedAnalysis = [
    {
        icon: Newspaper,
        title: "Sentiment Analysis",
        description: "The AI analyzed 50+ news articles and social media posts, detecting a strong positive sentiment which influenced its 'buy' signals.",
    },
    {
        icon: BarChart2,
        title: "Alternative Data Integration",
        description: "Satellite data showing increased shipping activity was used as a leading indicator for a commodities asset, confirming the bullish trend.",
    },
    {
        icon: Bot,
        title: "Dynamic Strategy Optimization",
        description: "The model detected increasing market volatility and automatically shifted from a high-frequency strategy to a more conservative swing-trading approach.",
    }
]


export function BacktestingReport() {
  const [isAutoTradeActive, setIsAutoTradeActive] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(true);

  const chartData = isAutoTradeActive ? autoTradeChartData : initialChartData;
  const backtestMetrics = isAutoTradeActive ? autoTradeMetrics : initialMetrics;
  
  const handleToggleAutoTrade = (isActive: boolean) => {
    setIsAutoTradeActive(isActive);
    if(isActive) {
      setShowDisclaimer(true);
    }
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
                <CardTitle>AI Performance & Auto-Trading</CardTitle>
                <CardDescription>
                Test our AI's performance on historical data and simulate auto-trading on a demo account.
                </CardDescription>
            </div>
            <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                <Switch 
                    id="auto-trade-mode" 
                    checked={isAutoTradeActive}
                    onCheckedChange={handleToggleAutoTrade}
                    aria-label="Toggle auto-trade simulation"
                />
                <Label htmlFor="auto-trade-mode" className="font-semibold">Enable Auto-Trade Demo</Label>
            </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-y-12 gap-x-8">

        {isAutoTradeActive && showDisclaimer && (
            <Alert>
                <Zap className="h-4 w-4" />
                <AlertTitle>This is a Simulation!</AlertTitle>
                <AlertDescription>
                    Auto-trading is running in demo mode. No real trades are being executed. This simulation shows how the AI would have performed based on historical data.
                    <Button variant="link" size="sm" className="p-0 h-auto ml-2" onClick={() => setShowDisclaimer(false)}>Dismiss</Button>
                </AlertDescription>
            </Alert>
        )}

        <div className="grid md:grid-cols-2 gap-8">
            <div className="flex flex-col">
              <h3 className="text-lg font-semibold mb-4 text-center md:text-left">Simulated Portfolio Growth</h3>
              <div className="flex-1">
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart
                    data={chartData}
                    margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                    accessibilityLayer
                  >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                      tickFormatter={(value) => `$${Number(value) / 1000}k`}
                    />
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent indicator="dot" />}
                    />
                    <Line
                      dataKey="portfolioValue"
                      type="monotone"
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      dot={{
                        r: 5,
                        fill: "hsl(var(--primary))",
                        stroke: "var(--background)"
                      }}
                      animationDuration={300}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="flex flex-col">
              <h3 className="text-lg font-semibold mb-4 text-center md:text-left">Key Performance Metrics</h3>
              <div className="flex-1 rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Metric</TableHead>
                      <TableHead className="text-right">Value</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {backtestMetrics.map((item) => (
                       <TableRow key={item.metric}>
                        <TableCell>
                          <p className="font-medium">{item.metric}</p>
                          <p className="text-xs text-muted-foreground">{item.description}</p>
                        </TableCell>
                        <TableCell className="text-right font-mono text-lg">{item.value}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
        </div>

        {isAutoTradeActive && (
          <div>
            <h3 className="text-lg font-semibold mb-4 text-center">Advanced Analysis Simulation (2025)</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {advancedAnalysis.map((item, index) => (
                <Card key={index} className="bg-card/50">
                    <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                        <div className="bg-primary/10 p-2 rounded-full">
                           <item.icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="text-base font-semibold">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                    </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
