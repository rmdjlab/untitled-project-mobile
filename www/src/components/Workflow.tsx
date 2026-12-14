import React, { useState } from "react";
import { ListTodo, RefreshCw, Archive } from "lucide-react";

export default function Workflow() {
  const [activeStep, setActiveStep] = useState<0 | 1 | 2>(0);

  const steps = [
    {
      label: "01 // LOG TARGETS",
      title: "Write clear titles and concise context notes",
      description: "Quickly record complex backend challenges, frontend styles, or conceptual architectural ideas into simple projects.",
      element: (
        <div className="space-y-3">
          <div className="rounded border border-slate-800 bg-slate-950 p-3 text-xs">
            <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest block mb-1">Target Card</span>
            <div className="font-semibold text-white">Deploy migration_001.sql</div>
            <div className="text-slate-500 mt-1">Contains active table schemas, triggers, and precise policy parameters.</div>
          </div>
        </div>
      )
    },
    {
      label: "02 // PIPELINE FLUIDITY",
      title: "Switch states as development naturally advances",
      description: "Progress cards continuously. Swap status markers between Backlog, In Progress, and Completed instantly.",
      element: (
        <div className="space-y-3">
          <div className="rounded border border-indigo-500/20 bg-indigo-950/20 p-3 text-xs">
            <span className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest block mb-1">Status Shift</span>
            <div className="font-semibold text-slate-200">State: <span className="text-indigo-400 font-mono">In Progress</span></div>
            <div className="text-slate-500 mt-1">Live updates broadcast to the global state immediately.</div>
          </div>
        </div>
      )
    },
    {
      label: "03 // CLEAN RETENTION",
      title: "Clear completed items once finalized",
      description: "Keep your digital canvas focused only on the direct, present goals. Instantly drop and delete elements with one gesture.",
      element: (
        <div className="space-y-3">
          <div className="rounded border border-emerald-500/20 bg-emerald-950/10 p-3 text-xs">
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block mb-1">Archived Target</span>
            <div className="font-semibold text-slate-300">Workspace clean-up finished</div>
            <p className="text-slate-500 mt-1">All obsolete database profiles and legacy data are archived.</p>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="workflow" className="py-24 border-t border-slate-900 bg-[#06080c]">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-widest text-indigo-400 uppercase">Operational Execution</span>
          <h2 className="font-serif text-3xl text-white font-normal mt-2">Pragmatic workspace design</h2>
          <p className="mt-4 text-xs md:text-sm text-slate-400 font-light">
            We prioritize continuous work, minimizing sidebars and layout weight. Learn how the workspace loop performs.
          </p>
        </div>

        {/* Tab Header Buttons */}
        <div className="flex border-b border-slate-900 bg-slate-950/40 rounded-t-xl overflow-hidden">
          {steps.map((step, idx) => (
            <button
              key={idx}
              onClick={() => setActiveStep(idx as 0 | 1 | 2)}
              className={`flex-1 py-4 text-center text-[10px] md:text-xs font-mono tracking-wider uppercase border-r last:border-r-0 border-slate-900 transition-all ${
                activeStep === idx 
                  ? "bg-slate-900 text-white border-b-2 border-b-indigo-500" 
                  : "text-slate-500 hover:text-slate-300 bg-transparent"
              }`}
            >
              {step.label}
            </button>
          ))}
        </div>

        {/* Active step contents */}
        <div className="rounded-b-xl border border-t-0 border-slate-900 bg-slate-950/20 p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-lg font-serif text-white font-normal mb-3">{steps[activeStep].title}</h3>
            <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed mb-4">
              {steps[activeStep].description}
            </p>
          </div>
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-900/60 shadow-inner">
            {steps[activeStep].element}
          </div>
        </div>
      </div>
    </section>
  );
}