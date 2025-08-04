import { Download } from 'lucide-react';
import { KeyTakeaways } from '@/components/key-takeaways';

const takeaways = [
  "This is a strategic, high-impact investment for the Qatar Investment Authority.",
  "The project promises exceptional financial returns and geopolitical value.",
  "It establishes a fully integrated, technology-driven food ecosystem.",
  "The Ark is prepared to lead this transformative project.",
];

export function ConclusionSection() {
  return (
    <section className="relative h-screen min-h-[800px] w-full bg-black text-white flex flex-col justify-center p-4 md:p-8">
      <KeyTakeaways takeaways={takeaways} className="absolute top-4 right-4 text-white/50 hover:text-white hover:bg-white/10" />
      
      <div className="container mx-auto">
        <div className="max-w-4xl text-left">
          <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-balance">
            Sowing the Future
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-white/70 text-balance">
            Project HEAVEN represents a singular opportunity to make a strategic, high-impact investment. The Ark is prepared to lead this transformative endeavor and deliver exceptional value to the Qatar Investment Authority.
          </p>
          
          <div className="mt-12 space-y-8">
            <a 
              href="/downloads/prospectus.pdf" 
              className="inline-flex items-center gap-3 text-white/80 hover:text-white transition-colors group"
            >
              <Download className="h-5 w-5" />
              <span className="font-code text-sm uppercase tracking-wider border-b border-transparent group-hover:border-white transition-all">Download Full Prospectus (PDF)</span>
            </a>

            <div className="flex items-center gap-8">
              <a 
                href="mailto:contact@the-ark.invest" 
                className="font-code text-3xl md:text-4xl tracking-widest text-accent uppercase hover:underline underline-offset-8"
              >
                Contact
              </a>
              <a 
                href="#" 
                className="font-code text-3xl md:text-4xl tracking-widest text-accent uppercase hover:underline underline-offset-8"
              >
                Proceed
              </a>
            </div>
          </div>
        </div>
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
