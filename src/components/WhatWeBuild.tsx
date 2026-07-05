'use client';

export default function WhatWeBuild() {
  const crops = [
    { name: 'Cashew (Kaju)', status: 'Active collection', progress: 45, count: '1,240 images' },
    { name: 'Betel Vine (Pana)', status: 'Active collection', progress: 30, count: '820 images' },
    { name: 'Kandhamal Turmeric (Haladi)', status: 'Queued', progress: 10, count: '150 images' },
    { name: 'Cotton (Kapa)', status: 'Planning', progress: 0, count: '0 images' },
  ];

  return (
    <section id="what-we-build" className="py-24 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Tag */}
        <p className="text-[10px] font-mono tracking-widest text-neutral-500 dark:text-neutral-500 uppercase mb-4">
          01 / Flagship Project
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Context & Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-neutral-900 dark:text-neutral-50 leading-tight">
                Global plant-AI doesn't know Odisha's crops.
              </h2>
              
              <p className="mt-6 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
                Most agricultural disease-detection models are trained on datasets from other continents — featuring different climates, soil chemistry, and disease vectors. 
              </p>
              
              <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
                We are building directly on top of open-source vision foundations, but fine-tuning them with datasets native to Odisha. Our goal is to provide local farmers and agricultural extensions with diagnostic accuracy tailored specifically for our fields.
              </p>
            </div>

            {/* Live Progress Label */}
            <div className="mt-8 pt-8 border-t border-neutral-100 dark:border-neutral-900">
              <div className="inline-flex items-center space-x-2 bg-neutral-100 dark:bg-neutral-900 px-3 py-1.5 rounded">
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                  Status: Dataset Collection In Progress
                </span>
              </div>
              <p className="mt-3 text-xs font-mono text-neutral-500 dark:text-neutral-500 leading-relaxed max-w-lg">
                We are physically documenting, photographing, and classifying crop disease symptoms directly from local farms. No synthetic data, no shortcuts.
              </p>
            </div>
          </div>

          {/* Right Column: Dataset Pipeline Tracker */}
          <div className="lg:col-span-5 border border-neutral-200 dark:border-neutral-800 p-6 bg-neutral-50 dark:bg-neutral-900/40 rounded-none flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-neutral-200 dark:border-neutral-800">
                <h3 className="text-xs font-mono tracking-widest text-neutral-900 dark:text-neutral-50 font-bold uppercase">
                  Data Pipeline Status
                </h3>
                <span className="text-[10px] font-mono text-neutral-500">
                  v0.1-raw
                </span>
              </div>

              {/* Progress Tracker Cards */}
              <div className="mt-6 space-y-6">
                {crops.map((crop) => (
                  <div key={crop.name} className="group">
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-xs font-mono font-bold text-neutral-800 dark:text-neutral-200">
                        {crop.name}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-500">
                        {crop.count}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-neutral-200 dark:bg-neutral-800 h-1.5 rounded-none overflow-hidden">
                      <div 
                        className="bg-neutral-900 dark:bg-neutral-50 h-full transition-all duration-500" 
                        style={{ width: `${crop.progress}%` }}
                      />
                    </div>

                    <div className="flex justify-between items-center mt-1.5">
                      <span className="text-[9px] font-mono text-neutral-400 dark:text-neutral-500 uppercase tracking-tight">
                        {crop.status}
                      </span>
                      <span className="text-[9px] font-mono text-neutral-500 dark:text-neutral-400">
                        {crop.progress}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contribution Call */}
            <div className="mt-8 pt-6 border-t border-dashed border-neutral-200 dark:border-neutral-800">
              <p className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400 leading-normal">
                Are you an agricultural researcher, botanist, or farmer in Odisha with leaf disease imagery? 
                <a href="#contact" className="ml-1 underline text-neutral-900 dark:text-neutral-200 hover:text-neutral-500 transition-colors">
                  Contribute your dataset.
                </a>
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}