import { KeyTakeaways } from '@/components/key-takeaways';

const takeaways = [
  "This is a strategic, high-impact investment for the Qatar Investment Authority.",
  "The project promises exceptional financial returns and geopolitical value.",
  "It establishes a fully integrated, technology-driven food ecosystem.",
  "The Ark is prepared to lead this transformative project.",
];

export function ConclusionSection() {
  return (
    <section className="relative h-screen min-h-[700px] w-full bg-black text-white flex flex-col items-center justify-center p-4">
      <KeyTakeaways takeaways={takeaways} className="absolute top-4 right-4 text-white/50 hover:text-white hover:bg-white/10 animate-pulse-glow" />
      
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
