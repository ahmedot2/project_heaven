"use client"

import * as React from "react"
import { Pie, PieChart, Cell } from "recharts"
import { TrendingUp } from "lucide-react"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useOnScreen } from "@/hooks/use-on-screen"

const chartData = [
  { pillar: "Land & Farming", value: 400, color: "hsl(var(--chart-1))" },
  { pillar: "Agritech & Vertical Farming", value: 300, color: "hsl(var(--chart-2))" },
  { pillar: "Processing & Export", value: 300, color: "hsl(var(--chart-3))" },
]

const chartConfig = {
  value: {
    label: "Value (in millions USD)",
  },
  "Land & Farming": {
    label: "Land & Farming",
    color: "hsl(var(--chart-1))",
  },
  "Agritech & Vertical Farming": {
    label: "Agritech & Vertical Farming",
    color: "hsl(var(--chart-2))",
  },
  "Processing & Export": {
    label: "Processing & Export",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig

export function FinancialsChart() {
  const ref = React.useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);
  
  return (
    <Card ref={ref} className="flex flex-col bg-transparent border-0 shadow-none text-white max-w-sm mx-auto">
      <CardHeader className="items-center pb-0">
        <CardTitle className="text-3xl font-headline uppercase tracking-tighter">Fund Allocation</CardTitle>
        <CardDescription className="text-white/70">$1 Billion USD</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent 
                hideLabel 
                formatter={(value, name) => [`$${value}M`, name]}
              />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="pillar"
              innerRadius={60}
              strokeWidth={5}
              outerRadius={isVisible ? 100 : 0}
              animationDuration={1500}
              animationEasing="ease-out"
            >
               {chartData.map((entry) => (
                <Cell key={`cell-${entry.pillar}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center font-medium leading-none text-white/80">
          Projected 12-15% annual ROI <TrendingUp className="h-4 w-4 ml-2" />
        </div>
        <div className="leading-none text-white/60">
          Payback period of 7-9 years
        </div>
      </CardFooter>
    </Card>
  )
}
