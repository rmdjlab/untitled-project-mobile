import React from "react";
import { Server, ShieldCheck, Zap, Layers } from "lucide-react";

export default function Features() {
  return (
    <section id="features" className="py-24 border-t border-slate-900 bg-[#090b11]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Asymmetric Composition Left: Narrative Core */}
          <div className="lg:col-span-5 sticky top-28">
            <span className="text-xs font-mono tracking-widest text-indigo-400 uppercase block mb-4">Core Principles</span>
            <h2 className="font-serif text-3xl md:text-4xl text-white font-normal leading-tight">
              An uncompromised framework engineered for absolute clarity.
            </h2>
            <p className="mt-6 text-slate-400 text-sm md:text-base font-light leading-relaxed">
              We reject chaotic boards with countless inputs. Untitled Project offers a sleek single-layer system where your data flows exactly where it needs to.
            </p>
            
            <div className="mt-8 pt-8 border-t border-slate-900 space-y-6">
              <div className="flex gap-4">
                <div className="rounded-lg bg-slate-950 border border-slate-800 p-2 text-indigo-400 h-10 w-10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">Zero Public Access</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">Every row is checked directly against your Supabase Auth user ID. Your notes are physically unreachable by other authenticated sessions.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="rounded-lg bg-slate-950 border border-slate-800 p-2 text-indigo-400 h-10 w-10 flex items-center justify-center shrink-0">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-200">Real-Time Sync Engine</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">Mutations immediately propagate, ensuring accurate local caching when you manage statuses and delete obsolete cards.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Asymmetric Composition Right: Editorial detail grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <div className="rounded-xl border border-slate-900 bg-slate-950 p-8 hover:border-slate-800 transition duration-150">
              <span className="text-xs font-mono text-slate-600 block mb-6">FEATURE_01</span>
              <h3 className="text-lg font-serif text-white font-normal">Minimalist UI</h3>
              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                Quiet colors, generous paddings, and deliberate white-spaces. We keep your attention entirely on your ideas and targets.
              </p>
            </div>

            <div className="rounded-xl border border-slate-900 bg-slate-950 p-8 hover:border-slate-800 transition duration-150">
              <span className="text-xs font-mono text-slate-600 block mb-6">FEATURE_02</span>
              <h3 className="text-lg font-serif text-white font-normal">Postgres Scoping</h3>
              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                Not a mock database. Every action triggers secure row operations with direct client typing and strict foreign key relationships.
              </p>
            </div>

            <div className="rounded-xl border border-slate-900 bg-slate-950 p-8 hover:border-slate-800 transition duration-150">
              <span className="text-xs font-mono text-slate-600 block mb-6">FEATURE_03</span>
              <h3 className="text-lg font-serif text-white font-normal">Flexible Prioritisation</h3>
              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                Quickly designate Critical, High, Medium, or Low parameters. Instantly recognize urgent targets from normal background notes.
              </p>
            </div>

            <div className="rounded-xl border border-slate-900 bg-slate-950 p-8 hover:border-slate-800 transition duration-150">
              <span className="text-xs font-mono text-slate-600 block mb-6">FEATURE_04</span>
              <h3 className="text-lg font-serif text-white font-normal">Keyboard Ready</h3>
              <p className="mt-4 text-xs text-slate-400 leading-relaxed">
                Designed to operate at speed. Access your project items rapidly, adjust pipeline states, or clear backlogs in real time.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}