export function PitchSection() {
  return (
    <section className="h-screen min-h-[800px] w-full bg-black text-white flex flex-col items-center justify-center p-4 md:p-8">
      <div className="container mx-auto text-center">
        <h2 className="font-headline text-5xl md:text-7xl font-black uppercase tracking-tighter mb-12">
          The Pitch
        </h2>
        <div className="relative aspect-video max-w-4xl mx-auto bg-black border border-accent/20 rounded-lg overflow-hidden shadow-2xl shadow-accent/10">
          <video
            src="/videos/pitch-video.mp4"
            controls
            playsInline
            className="w-full h-full object-contain"
          >
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
}
