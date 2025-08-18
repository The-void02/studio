"use client"

import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import type { ChartConfig } from "@/components/ui/chart"

const chartData = [
  { month: "Jan", portfolioValue: 10000 },
  { month: "Feb", portfolioValue: 10500 },
  { month: "Mar", portfolioValue: 10200 },
  { month: "Apr", portfolioValue: 11000 },
  { month: "May", portfolioValue: 11500 },
  { month: "Jun", portfolioValue: 12200 },
]

const chartConfig = {
  portfolioValue: {
    label: "Portfolio Value",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

const backtestMetrics = [
  { metric: "Model Accuracy", value: "82.5%", description: "How often the AI's predictions were correct." },
  { metric: "Profit Factor", value: "2.15", description: "How much profit was made for every dollar lost." },
  { metric: "Sharpe Ratio", value: "1.78", description: "A measure of risk-adjusted return. Higher is better." },
  { metric: "Max Drawdown", value: "-12.3%", description: "The largest drop from a peak to a trough in portfolio value." },
]

export function BacktestingReport() {
  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle>Our AI's Performance</CardTitle>
        <CardDescription>
          We tested our AI model on historical data from the last 6 months to see how it would have performed. 
          This is not a guarantee of future results, but it helps us understand its strengths.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-y-12 gap-x-8 md:grid-cols-2">
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold mb-4">Simulated Growth Chart</h3>
          <div className="flex-1">
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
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
                  stroke="var(--color-portfolioValue)"
                  strokeWidth={2}
                  dot={{
                    r: 4,
                    fill: "var(--color-portfolioValue)",
                    stroke: "var(--background)"
                  }}
                />
              </LineChart>
            </ChartContainer>
          </div>
        </div>
        <div className="flex flex-col">
          <h3 className="text-lg font-semibold mb-4">Key Performance Metrics</h3>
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
                    <TableCell className="text-right font-mono">{item.value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
