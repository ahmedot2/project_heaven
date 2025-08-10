
'use client'

import { useRef, useState } from 'react';
import { FinancialsChart } from '@/components/financials-chart';
import { AnimatedCounter } from '@/components/animated-counter';
import { KeyTakeaways } from '@/components/key-takeaways';
import { cn } from '@/lib/utils';
import { useOnScreen } from '@/hooks/use-on-screen';

const takeaways = [
  "The project is a $1 Billion USD investment.",
  "Revenue comes from strategic crops, premium produce, and processed goods.",
  "Projected payback period is 7-9 years.",
  "Estimated annual ROI is 12-15% at full capacity.",
];

const chartData = [
  { pillar: "Land & Farming", value: 400, percentage: 40, description: "Acquisition & development of 500,000+ acres for strategic crops.", color: "hsl(var(--chart-1))", id: "01" },
  { pillar: "Agritech & Vertical Farming", value: 300, percentage: 30, description: "Pioneering a state-of-the-art agritech ecosystem.", color: "hsl(var(--chart-2))", id: "02" },
  { pillar: "Processing & Export", value: 300, percentage: 30, description: "High-value product transformation for global markets.", color: "hsl(var(--chart-3))", id: "03" },
]

export function FinancialsSection() {
  const [activePillar, setActivePillar] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <section 
      ref={ref} 
      className={cn(
        "relative min-h-screen bg-black text-white flex items-center justify-center py-24 md:py-32 transition-opacity duration-1000",
        isVisible ? "opacity-100" : "opacity-0"
      )}
    >
      <KeyTakeaways takeaways={takeaways} className="absolute top-4 right-4 text-white/50 hover:text-white hover:bg-white/10" />
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Text Content & Legend */}
          <div className="text-left">
            <p className="mt-6 text-xl md:text-2xl text-white/80 max-w-lg text-balance">
              We project a full payback period of{' '}
              <span className="text-accent font-bold">
                <AnimatedCounter targetValue={7} duration={isVisible ? 1500 : 0} />-<AnimatedCounter targetValue={9} duration={isVisible ? 2000 : 0} /> years
              </span> with an annual ROI of{' '}
              <span className="text-accent font-bold">
                <AnimatedCounter targetValue={12} duration={isVisible ? 2200 : 0} />-<AnimatedCounter targetValue={15} duration={isVisible ? 2500 : 0} />%
              </span>.
            </p>

            <div className="mt-12 space-y-2" onMouseLeave={() => setActivePillar(null)}>
              {chartData.map((item) => (
                <div 
                  key={item.id} 
                  className="border-t border-white/10 p-4 transition-colors duration-300 rounded-lg hover:bg-white/5"
                  onMouseEnter={() => setActivePillar(item.pillar)}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-baseline gap-4">
                      <span className="font-code text-sm text-accent">{item.id}</span>
                      <h3 className="font-semibold text-lg">{item.pillar}</h3>
                    </div>
                    <span className="font-code text-lg text-white font-bold">
                      $<AnimatedCounter targetValue={item.value} duration={isVisible ? 1500 : 0} />M
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Column: Chart */}
          <div className="flex items-center justify-center lg:justify-end">
            <FinancialsChart data={chartData} activePillar={activePillar} setActivePillar={setActivePillar} />
          </div>
        </div>
      </div>
    </section>
  );
}
