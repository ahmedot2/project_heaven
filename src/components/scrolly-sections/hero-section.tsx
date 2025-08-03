import { ArrowDown } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="h-screen min-h-[600px] w-full bg-black text-white flex flex-col relative overflow-hidden">
      <video
        src="/hero-background-video.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-1/2 left-1/2 w-full h-full min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 z-0"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
      
      <div className="font-code text-sm absolute top-4 left-4 md:top-8 md:left-8 uppercase tracking-widest text-white/70">
        THE ARK / 2025
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center flex-grow text-center px-4">
        <h1 className="flex items-center justify-center gap-x-1 md:gap-x-2">
          <span className="font-body text-lg md:text-2xl text-white/60 uppercase tracking-widest relative -top-2 md:-top-4">Project</span>
          <span className="font-headline text-5xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter">HEAVEN</span>
        </h1>
        <h2 className="mt-4 max-w-2xl font-body text-lg md:text-2xl text-white/80 text-balance">
          A $1 Billion Strategic Investment in Egypt&apos;s Agricultural Future
        </h2>
      </div>

      <div className="relative z-10 flex justify-center items-center p-8">
        <div className="absolute bottom-8 animate-bounce">
          <ArrowDown className="h-8 w-8 text-white/50" />
        </div>
      </div>
    </section>
  );
}
