'use client';

export default function FounderNote() {
  return (
    <section className="py-24 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 transition-colors duration-300">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Tag */}
        <p className="text-[10px] font-mono tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-8">
          03 / Context & Accountability
        </p>

        {/* The Letter Card */}
        <div className="border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/30 p-8 sm:p-12 relative">
          
          {/* Subtle Top Accent Line */}
          <div className="absolute top-0 left-0 w-16 h-[2px] bg-neutral-900 dark:bg-neutral-100" />

          <h2 className="text-2xl sm:text-3xl font-sans font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
            Built by someone from here, for here.
          </h2>

          <div className="mt-6 space-y-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-sans leading-relaxed">
            <p>
              Kortiv AI started with a simple frustration: artificial intelligence tools built in California or Delhi rarely understand Odisha's micro-climates, soil chemistry, agrarian dialects, or local governance structures.
            </p>
            <p>
              When global models attempt to detect crop diseases here, they frequently misclassify local variations because they lack regional training data. When language models process regional queries, they struggle with administrative Odia and local contexts.
            </p>
            <p>
              We are building this openly because local problems require dedicated, specialized focus. Rather than waiting for external companies to adapt their generic models to our context, we are building the data layers and fine-tuned models locally from the ground up.
            </p>
          </div>

          {/* Metadata Block & Signature */}
          <div className="mt-10 pt-6 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xs font-mono font-bold text-neutral-900 dark:text-neutral-100">
                — Founder, Kortiv AI
              </p>
              <p className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 mt-0.5">
                Independent AI Layer Initiative
              </p>
            </div>

            <div className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 uppercase tracking-widest bg-neutral-200/50 dark:bg-neutral-800/50 px-3 py-1.5 self-start sm:self-auto">
              Location: Odisha, India
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}