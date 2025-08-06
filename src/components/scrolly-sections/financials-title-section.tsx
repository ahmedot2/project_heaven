export function FinancialsTitleSection() {
  return (
    <section className="h-screen min-h-[600px] w-full bg-black text-white flex flex-col items-center justify-center relative overflow-hidden">
      {/* Video Background Layer */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <video
          src="/videos/financials-background.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
      </div>
      
      {/* UI and Text Content Layer */}
      <div className="relative z-20 container mx-auto px-4 h-full flex flex-col items-start justify-center text-left">
        <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter text-neutral-100 max-w-4xl">
          Investment & Revenue
        </h1>
      </div>
    </section>
  );
}
