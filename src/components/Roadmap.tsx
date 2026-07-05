'use client';

export default function Roadmap() {
  const roadmapItems = [
    {
      phase: '01',
      title: 'Cash Crop Disease Detection',
      description: 'Adapting computer vision systems for local crops like Cashew and Betel Vine to bypass external dataset bias.',
      status: 'In Progress',
      statusType: 'active',
    },
    {
      phase: '02',
      title: 'Odia-first LLM (Shiva-Alpha)',
      description: 'Fine-tuning small, efficient language models trained specifically to understand administrative Odia, local dialects, and agrarian vocabulary.',
      status: 'Early Fine-Tuning',
      statusType: 'tuning',
    },
    {
      phase: '03',
      title: 'Climate & Disaster Prediction Models',
      description: 'Adapting meteorological models to local micro-climates, focusing heavily on predicting cyclone impacts on coastal farm belts.',
      status: 'Planned',
      statusType: 'planned',
    },
    {
      phase: '04',
      title: 'Governance & Policy Automation',
      description: 'Parsing regional state documents, local schemes, and land registry records to translate complex legalities into accessible plain speech.',
      status: 'Planned',
      statusType: 'planned',
    },
  ];

  return (
    <section id="roadmap" className="py-24 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/10 transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase mb-4">
            02 / Horizon
          </p>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
            This is layer one. Here is where we are headed.
          </h2>
          <p className="mt-4 text-sm font-mono text-neutral-500 dark:text-neutral-400">
            Faking completeness does not help. We are framing these as future roadmap items, ensuring transparency on what is live versus what is planned.
          </p>
        </div>

        {/* Roadmap List */}
        <div className="border-t border-neutral-200 dark:border-neutral-800 divide-y divide-neutral-200 dark:divide-neutral-800">
          {roadmapItems.map((item) => (
            <div 
              key={item.phase} 
              className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 group items-start hover:bg-neutral-100/30 dark:hover:bg-neutral-900/20 transition-all px-2 -mx-2"
            >
              {/* Phase Column */}
              <div className="md:col-span-1 text-sm font-mono text-neutral-400 dark:text-neutral-600">
                [{item.phase}]
              </div>

              {/* Title & Description Column */}
              <div className="md:col-span-7">
                <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-50">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 font-sans leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Status Badge Column */}
              <div className="md:col-span-4 md:text-right flex items-center md:justify-end">
                {item.statusType === 'active' && (
                  <span className="inline-flex items-center space-x-2 border border-neutral-900 dark:border-neutral-50 bg-neutral-900 dark:bg-neutral-50 px-2.5 py-1 text-[9px] font-mono tracking-widest text-neutral-50 dark:text-neutral-950 uppercase font-bold">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neutral-100 dark:bg-neutral-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-neutral-200 dark:bg-neutral-500"></span>
                    </span>
                    <span>{item.status}</span>
                  </span>
                )}

                {item.statusType === 'tuning' && (
                  <span className="inline-flex items-center border border-neutral-400 dark:border-neutral-600 bg-transparent px-2.5 py-1 text-[9px] font-mono tracking-widest text-neutral-600 dark:text-neutral-400 uppercase font-bold">
                    {item.status}
                  </span>
                )}

                {item.statusType === 'planned' && (
                  <span className="inline-flex items-center border border-dashed border-neutral-300 dark:border-neutral-800 bg-transparent px-2.5 py-1 text-[9px] font-mono tracking-widest text-neutral-400 dark:text-neutral-500 uppercase">
                    {item.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}