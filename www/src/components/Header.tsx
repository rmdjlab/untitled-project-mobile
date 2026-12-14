import React from "react";
import { LayoutGrid, Compass, Shield, HelpCircle, ArrowRight } from "lucide-react";

interface HeaderProps {
  onAuthClick: () => void;
  onSignOut?: () => void;
  isAuthenticated: boolean;
  userEmail?: string | null;
}

export default function Header({ onAuthClick, onSignOut, isAuthenticated, userEmail }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-900/80 bg-[#090b11]/85 backdrop-blur-md">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Brand identity */}
        <a href="#" className="flex items-center gap-2.5 group">
          <img 
            src="https://orinx.rmdj.in/api/public/brand-asset?p=logos%2F6aef89f0-93c3-47e3-b6e4-d63ab164504c%2F81dd50a7-5ac9-4a7a-b5f9-70ba6859903f.svg" 
            alt="Untitled Project Logo" 
            className="h-6 w-auto invert brightness-200 transition-transform group-hover:rotate-6 duration-300" 
          />
          <span className="text-sm font-semibold tracking-widest text-slate-200">UNTITLED PROJECT</span>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-8 text-[11px] font-mono tracking-wider uppercase text-slate-400">
          <a href="#features" className="hover:text-white transition-colors duration-150">Features</a>
          <a href="#workflow" className="hover:text-white transition-colors duration-150">Workflow</a>
          <a href="#pricing" className="hover:text-white transition-colors duration-150 font-mono">Pricing</a>
          <a href="#faq" className="hover:text-white transition-colors duration-150">FAQ</a>
        </nav>

        {/* Session handlers */}
        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline text-xs font-mono text-slate-500">{userEmail}</span>
              <button 
                onClick={onSignOut} 
                className="rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-1.5 text-xs font-medium tracking-wide text-slate-300 hover:bg-slate-900 transition-all duration-150"
              >
                Sign out
              </button>
            </div>
          ) : (
            <button 
              onClick={onAuthClick}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold tracking-wider uppercase text-white hover:bg-indigo-500 transition-all duration-150 shadow-lg shadow-indigo-600/10"
            >
              <span>Launch Canvas</span>
              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}