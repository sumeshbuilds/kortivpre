'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'other',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Prepare email parameters
    const recipient = 'support@kortivai.in';
    const subject = encodeURIComponent(`Kortiv AI Contact: ${formData.name} (${formData.role})`);
    
    // Format the email body cleanly
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Role: ${formData.role}\n\n` +
      `Message:\n${formData.message}`
    );

    // Open mail client
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <footer id="contact" className="bg-white dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-800 transition-colors duration-300 pb-0 mb-0 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-24 pb-0">
        
        {/* Contact/Action Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-neutral-200 dark:border-neutral-800">
          
          {/* Left Block: Narrative CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[10px] font-mono tracking-widest text-neutral-400 dark:text-neutral-500 uppercase mb-4">
                05 / Connection
              </p>
              <h2 className="text-3xl font-sans font-bold tracking-tight text-neutral-900 dark:text-neutral-50 leading-tight">
                Got local crop data, ideas, or want to contribute?
              </h2>
              <p className="mt-6 text-sm text-neutral-600 dark:text-neutral-400 font-sans leading-relaxed">
                We are actively seeking collaborations with agricultural researchers, botanists, local government extensions, and farmers in Odisha. If you have crop imagery or want to help document local symptoms, please get in touch.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              <div>
                <p className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">
                  Direct Channel
                </p>
                <a 
                  href="mailto:support@kortivai.in" 
                  className="text-sm font-mono text-neutral-900 dark:text-neutral-50 hover:underline mt-1 block"
                >
                  support@kortivai.in
                </a>
              </div>

              <div>
                <p className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">
                  Follow the Build
                </p>
                <a 
                  href="https://x.com/kortivai" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-mono text-neutral-900 dark:text-neutral-50 hover:underline mt-1 block"
                >
                  @kortivai
                </a>
              </div>
            </div>
          </div>

          {/* Right Block: Message Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 p-8 flex flex-col justify-center min-h-[300px]">
                <h3 className="text-base font-bold font-mono text-neutral-900 dark:text-neutral-50">
                  Mail Client Triggered
                </h3>
                <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400 font-mono leading-normal">
                  We generated your email draft. If your mail app did not open automatically, please send your message directly to support@kortivai.in.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-6 self-start text-xs font-mono underline text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-50"
                >
                  Edit message details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
                      Your Name
                    </label>
                    <input 
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-4 py-3 text-xs font-mono text-neutral-950 dark:text-neutral-50 rounded-none focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-50 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
                      Email Address
                    </label>
                    <input 
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-4 py-3 text-xs font-mono text-neutral-950 dark:text-neutral-50 rounded-none focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-50 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
                    Who are you?
                  </label>
                  <select 
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-4 py-3 text-xs font-mono text-neutral-950 dark:text-neutral-50 rounded-none focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-50 transition-colors"
                  >
                    <option value="farmer">Odisha-based Farmer / Agri-Org</option>
                    <option value="researcher">Agricultural Researcher / Botanist</option>
                    <option value="developer">Developer / ML Engineer</option>
                    <option value="other">Interested Individual</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
                    Message
                  </label>
                  <textarea 
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-4 py-3 text-xs font-sans text-neutral-950 dark:text-neutral-50 rounded-none focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-50 transition-colors resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3 bg-neutral-900 hover:bg-neutral-800 text-neutral-50 dark:bg-neutral-50 dark:hover:bg-neutral-200 dark:text-neutral-950 font-mono text-xs tracking-wider transition-colors duration-200 border border-transparent"
                >
                  DISPATCH TO EMAIL
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Footer Sub-Links & Legal Disclaimer */}
        <div className="mt-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
          <div className="space-y-1">
            <p className="text-[10px] font-mono text-neutral-500 dark:text-neutral-500">
              © {new Date().getFullYear()} Kortiv AI. All rights reserved.
            </p>
            <p className="text-[9px] font-mono text-neutral-400 dark:text-neutral-600 max-w-md">
              Kortiv AI is an independent, unregistered project fine-tuning algorithms for local context. Not associated with any official state body.
            </p>
          </div>

          <div className="text-[9px] font-mono text-neutral-400 dark:text-neutral-600 uppercase tracking-widest">
            domain: kortivai.in
          </div>
        </div>

      </div>

      {/* Large Ground-Touching Brand Typography */}
      <div className="w-full select-none pointer-events-none mt-16 leading-none overflow-hidden h-[11vw] flex items-end">
        <h1 className="w-full text-[15vw] font-sans font-black tracking-tighter text-neutral-100 dark:text-neutral-900/40 text-center leading-[0.8] uppercase translate-y-[8%]">
          KORTIV AI
        </h1>
      </div>
    </footer>
  );
}