import { AiSummary } from '@/components/ai-summary';

const contentToSummarize = `
Project HEAVEN represents a singular opportunity for the Qatar Investment Authority to make a strategic, high-impact investment that offers exceptional financial returns and profound geopolitical value. This is more than an agricultural project; it is the creation of a fully integrated, technology-driven food ecosystem. By undertaking this venture, QIA will cement Qatar's role as a key enabler of regional stability, technological advancement, and sustainable economic growth.
`;

export function ConclusionSection() {
  return (
    <section className="relative h-screen min-h-[700px] w-full bg-black text-white flex flex-col items-center justify-center p-4">
      <AiSummary contentToSummarize={contentToSummarize} className="absolute top-4 right-4 text-white/50 hover:text-white hover:bg-white/10" />
      
      <div className="text-center">
        <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-balance">
          Sowing the Future
        </h1>
        <p className="mt-6 max-w-4xl text-lg md:text-xl text-white/70 mx-auto text-balance">
          Project HEAVEN represents a singular opportunity to make a strategic, high-impact investment. The Ark is prepared to lead this transformative endeavor and deliver exceptional value to the Qatar Investment Authority.
        </p>
        <h3 className="mt-12 font-code text-3xl md:text-5xl tracking-widest text-accent uppercase">
          CONTACT / PROCEED
        </h3>
      </div>
      
      <div className="font-code text-sm absolute bottom-4 left-4 md:bottom-8 md:left-8 uppercase tracking-widest text-white/70">
        THE ARK ©2025
      </div>
      <div className="font-code text-sm absolute bottom-4 right-4 md:bottom-8 md:right-8 uppercase tracking-widest text-white/70">
        TO: QATAR INVESTMENT AUTHORITY
      </div>
    </section>
  );
}
