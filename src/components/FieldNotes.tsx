'use client';

export default function FieldNotes() {
  const notes = [
    {
      date: '2026-06-28',
      tag: 'Dataset Collection',
      title: 'Moisture Distortion in Ganjam Cashew Farms',
      content: 'Collected 350+ raw cashew leaf samples. High ambient humidity in coastal Ganjam alters leaf sheen, which causes vision models to flag false glares. Adjusting training filter parameters to neutralize glare distortions.',
      status: 'Resolved',
    },
    {
      date: '2026-06-15',
      tag: 'Infrastructure',
      title: 'Local Workstation over Cloud API',
      content: 'Provisioned basic localized fine-tuning hardware. Decided against cloud-based APIs to keep building costs sustainable. Local model runs are slower but allow us to maintain 100% control over dataset pipeline storage.',
      status: 'Active',
    },
    {
      date: '2026-06-02',
      tag: 'Model Testing',
      title: 'Baseline Accuracy Drop on Local Crops',
      content: 'Tested standard open-source vision classification baseline. Accuracy dropped by nearly 34% when encountering wild-type, unmanaged betel vines from Puri farms compared to pristine standard academic datasets. Local training is confirmed essential.',
      status: 'Archived',
    },
  ];

  return (
    <section id="notes" className="py-24 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/10 transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase mb-4">
            04 / Build Log
          </p>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
            Field Notes & Development Log
          </h2>
          <p className="mt-4 text-sm font-mono text-neutral-500 dark:text-neutral-400">
            No polished press releases. Just a chronological stream of the actual progress, data pipeline issues, model failures, and physical farming insight we gather along the way.
          </p>
        </div>

        {/* Chronological List */}
        <div className="relative border-l border-neutral-200 dark:border-neutral-800 ml-4 pl-6 sm:pl-8 space-y-12">
          {notes.map((note) => (
            <div key={note.title} className="relative group">
              
              {/* Timeline Bullet */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1 h-3 w-3 rounded-full bg-neutral-300 dark:bg-neutral-700 border-2 border-neutral-50 dark:border-neutral-950 group-hover:bg-neutral-900 dark:group-hover:bg-neutral-50 transition-colors duration-200" />
              
              {/* Content Card */}
              <div className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 rounded-none shadow-none transition-colors duration-300">
                
                {/* Meta Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 dark:border-neutral-900 pb-3 mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-mono text-neutral-400 dark:text-neutral-500">
                      {note.date}
                    </span>
                    <span className="text-[9px] font-mono uppercase tracking-widest bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 px-2 py-0.5 border border-neutral-200 dark:border-neutral-800">
                      {note.tag}
                    </span>
                  </div>
                  
                  <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500">
                    ID: {note.status}
                  </span>
                </div>

                {/* Log Text */}
                <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-50">
                  {note.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
                  {note.content}
                </p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}