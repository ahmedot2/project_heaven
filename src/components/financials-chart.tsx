
"use client"

import * as React from "react"
import { Pie, PieChart, Cell, Label } from "recharts"

import {
  ChartConfig,
  ChartContainer,
} from "@/components/ui/chart"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useOnScreen } from "@/hooks/use-on-screen"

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

const mutedColor = "hsl(137 6% 30%)"; 
const highlightColor = "hsl(var(--accent))";

interface FinancialsChartProps {
  data: any[];
  activePillar: string | null;
}

export function FinancialsChart({ data, activePillar }: FinancialsChartProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  const activeData = activePillar ? data.find(item => item.pillar === activePillar) : null;
  const totalValue = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card ref={ref} className="flex flex-col bg-transparent border-0 shadow-none text-white w-[350px] h-[350px]">
      <CardHeader className="items-center pb-0 z-10">
        <CardTitle className="text-2xl font-headline uppercase tracking-tighter">Fund Allocation</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-[300px]"
        >
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="pillar"
              innerRadius={80}
              outerRadius={isVisible ? 120 : 0}
              strokeWidth={5}
              stroke="hsl(var(--background))"
              animationDuration={1500}
              animationEasing="ease-out"
            >
              {data.map((entry) => (
                <Cell 
                  key={`cell-${entry.pillar}`} 
                  fill={activePillar === entry.pillar ? highlightColor : mutedColor} 
                  className="transition-colors duration-300"
                />
              ))}
               <Label
                  value={activeData ? activeData.pillar : `$${totalValue} Million`}
                  position="center"
                  dy={activeData ? -10 : -10}
                  className="fill-white text-lg font-semibold"
                />
                <Label
                  value={activeData ? `$${activeData.value}M (${activeData.percentage}%)` : 'USD'}
                  position="center"
                  dy={activeData ? 10 : 10}
                  className="fill-white/80 text-sm"
                />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
