'use client';

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center bg-grid border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-300">
      {/* Subtle top light overlay */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-40 bg-gradient-to-b from-neutral-100/50 to-transparent dark:from-neutral-900/20 pointer-events-none" />

      <div className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        
        {/* State Tag */}
        <div className="inline-flex items-center space-x-2 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 px-3 py-1 rounded-full mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neutral-400 dark:bg-neutral-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-neutral-500 dark:bg-neutral-400"></span>
          </span>
          <span className="text-[10px] font-mono tracking-widest text-neutral-600 dark:text-neutral-400 uppercase">
            Build Phase: 01 (Pre-Alpha)
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-bold tracking-tight max-w-4xl text-neutral-900 dark:text-neutral-50 leading-[1.1]">
          Building Odisha's first{' '}
          <span className="text-neutral-400 dark:text-neutral-600">AI layer, in public.</span>
        </h1>

        {/* Hero Description */}
        <p className="mt-6 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl font-mono leading-relaxed">
          Kortiv AI is an independent project adapting existing AI models for Odisha's real problems — starting with cash crop disease detection.
        </p>

        {/* Dynamic Status/Subline */}
        <p className="mt-4 text-xs font-mono text-neutral-400 dark:text-neutral-600 italic">
          No polish yet. Just the work. 🌾
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#what-we-build"
            className="px-6 py-3 bg-neutral-900 hover:bg-neutral-800 text-neutral-50 dark:bg-neutral-50 dark:hover:bg-neutral-200 dark:text-neutral-950 font-mono text-xs tracking-wider transition-colors duration-200 border border-transparent"
          >
            VIEW CURRENT BUILD ↓
          </a>
          <a
            href="mailto:support@kortivai.in"
            className="px-6 py-3 bg-transparent hover:bg-neutral-50 dark:hover:bg-neutral-900 text-neutral-900 dark:text-neutral-50 font-mono text-xs tracking-wider transition-colors duration-200 border border-neutral-200 dark:border-neutral-800"
          >
            GET IN TOUCH
          </a>
        </div>
      </div>
    </section>
  );
}