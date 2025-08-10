
import { Download } from 'lucide-react';
import { KeyTakeaways } from '@/components/key-takeaways';
import Image from 'next/image';
import { TextTyping } from '@/components/text-typing';

const takeaways = [
  "This is a strategic, high-impact investment for the Qatar Investment Authority.",
  "The project promises exceptional financial returns and geopolitical value.",
  "It establishes a fully integrated, technology-driven food ecosystem.",
  "The Ark is prepared to lead this transformative project.",
];

export function ConclusionSection() {
  return (
    <section className="relative h-screen min-h-[800px] w-full text-white flex flex-col p-4 md:p-8">
      <Image
        src="/images/conclusion-background.jpg?v=2"
        alt="A hopeful view of a modern agricultural project at sunrise"
        data-ai-hint="futuristic agriculture sunrise"
        fill
        className="object-cover z-0"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent z-10" />

      <div className="relative z-20 flex flex-col flex-grow h-full">
        <div className="flex-shrink-0">
          <KeyTakeaways takeaways={takeaways} className="absolute top-4 right-4 text-white/50 hover:text-white hover:bg-white/10" />
        </div>
        
        <div className="flex-grow flex items-center justify-start">
            <div className="container mx-auto">
                <div className="max-w-4xl text-left">
                    <div className="mt-6 max-w-3xl font-code text-xl md:text-2xl text-white/90 text-balance">
                      <TextTyping 
                        text="Project HEAVEN represents a singular opportunity to make a strategic, high-impact investment. The Ark is prepared to lead this transformative endeavor and deliver exceptional value to the Qatar Investment Authority."
                        typingSpeed={20}
                      />
                    </div>

                    <div className="mt-16 border-t border-white/10 pt-8">
                    <div className="flex items-center gap-6">
                        <span className="font-headline text-lg font-bold uppercase tracking-wider">HEAVEN</span>
                        <span className="h-6 w-px bg-white/20"></span>
                        <span className="font-headline text-lg font-bold uppercase tracking-wider">THE ARK</span>
                    </div>
                    <p className="mt-4 font-code text-base uppercase tracking-widest text-yellow-400">
                        HIS EXCELLENCY SHEIKH JABR BIN JASIM BIN THANI AL THANI
                    </p>
                    </div>
                </div>
            </div>
        </div>
        
        <div className="flex-shrink-0 w-full font-code text-sm uppercase tracking-widest text-white/70">
            <div className="container mx-auto flex justify-between items-center">
                <span>THE ARK ©2025</span>
                <span>TO: QATAR INVESTMENT AUTHORITY</span>
            </div>
        </div>
      </div>
    </section>
  );
}
