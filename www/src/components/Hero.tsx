import React from "react";

interface HeroProps {
  onCtaClick: () => void;
  isAuthenticated: boolean;
}

export default function Hero({ onCtaClick, isAuthenticated }: HeroProps) {
  return (
    <section className="relative pt-20 pb-20 md:pt-32 md:pb-28 overflow-hidden bg-[#090b11]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(99,102,241,0.07),transparent)]"></div>
      
      <div className="relative mx-auto max-w-7xl px-6 text-center">
        {/* Dynamic status chip */}
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-slate-900/60 px-4 py-1 text-xs text-slate-400 tracking-wide mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-indigo-400">Secure Release v1.0.4</span>
        </div>

        {/* High-end minimalist headline & subhead */}
        <h1 className="font-serif text-4xl font-normal tracking-tight sm:text-6xl text-white max-w-3xl mx-auto leading-[1.1]">
          The minimalist canvas for <span className="italic text-slate-400">exquisite planners</span>
        </h1>
        
        <p className="mt-6 text-base md:text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
          An elegant digital space to organize personal projects, list essential actions, and keep notes completely isolated using PostgreSQL Row-Level-Security.
        </p>

        {/* Actions */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button 
            onClick={onCtaClick}
            className="rounded-lg bg-white text-slate-950 px-6 py-3 text-xs font-bold tracking-wider uppercase hover:bg-slate-100 transition-all duration-150 shadow-lg shadow-white/5"
          >
            {isAuthenticated ? "Enter Workspace" : "Access Personal Workspace"}
          </button>
          <a 
            href="#features" 
            className="rounded-lg border border-slate-800 bg-slate-900/40 text-slate-300 px-6 py-3 text-xs font-mono uppercase tracking-wider hover:bg-slate-900 transition-all duration-150"
          >
            See Core Philosophy
          </a>
        </div>

        {/* Live Mockup / Visual Canvas */}
        <div className="mt-20 mx-auto max-w-5xl rounded-xl border border-slate-800 bg-slate-950 p-4 shadow-2xl shadow-black/90">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3 px-3 mb-6">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1e293b]"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#1e293b]"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#1e293b]"></span>
              <span className="ml-4 font-mono text-[10px] tracking-widest text-slate-500 uppercase">PREVIEW_SANDBOX // RAW_MODEL</span>
            </div>
            <span className="rounded bg-indigo-500/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-indigo-400">Interactive</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <div className="rounded-lg border border-slate-900 bg-slate-900/10 p-5 hover:border-slate-800 transition duration-150">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono tracking-wider text-amber-500 uppercase">Backlog</span>
                <span className="rounded bg-amber-500/10 text-amber-500 px-1.5 py-0.5 text-[9px] font-mono uppercase">High</span>
              </div>
              <h4 className="text-sm font-semibold text-slate-100 font-sans">Finalize structural brand asset integration</h4>
              <p className="text-xs text-slate-400 mt-2 font-light leading-relaxed">
                Connect the premium vector SVG asset inside the central viewports.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-900/50 flex justify-between items-center text-[10px] text-slate-500">
                <span>01 Apr</span>
                <span>ID: px-09</span>
              </div>
            </div>

            <div className="rounded-lg border border-slate-900 bg-slate-900/10 p-5 hover:border-slate-800 transition duration-150">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono tracking-wider text-indigo-400 uppercase">In Progress</span>
                <span className="rounded bg-indigo-500/10 text-indigo-400 px-1.5 py-0.5 text-[9px] font-mono uppercase">Critical</span>
              </div>
              <h4 className="text-sm font-semibold text-slate-100 font-sans">Verify local postgres RLS rules</h4>
              <p className="text-xs text-slate-400 mt-2 font-light leading-relaxed">
                Check database rules with auth.uid() scoping variables.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-900/50 flex justify-between items-center text-[10px] text-slate-500">
                <span>Today</span>
                <span>ID: rls-11</span>
              </div>
            </div>

            <div className="rounded-lg border border-slate-900 bg-slate-900/10 p-5 hover:border-slate-800 transition duration-150">
              <div className="flex justify-between items-center mb-3">
                <span className="text-[10px] font-mono tracking-wider text-emerald-500 uppercase">Completed</span>
                <span className="rounded bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 text-[9px] font-mono uppercase">Low</span>
              </div>
              <h4 className="text-sm font-semibold text-slate-100 font-sans">Map high contrast palette variables</h4>
              <p className="text-xs text-slate-400 mt-2 font-light leading-relaxed">
                Ensure perfect premium accessibility compliance across screens.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-900/50 flex justify-between items-center text-[10px] text-slate-500">
                <span>Yesterday</span>
                <span>ID: col-04</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}