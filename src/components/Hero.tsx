import { Palette } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-[#2a364f]/50 bg-gradient-to-b from-[#0f172a] via-[#141c2e] to-[#0b0f19]">
      {/* Decorative Doodle Glow Orbs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none animate-float-slow" />
      <div className="absolute bottom-5 right-10 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl pointer-events-none animate-float-delayed" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Main Heading */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-4 leading-[1.1]">
          My Art & <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-pink-500 bg-clip-text text-transparent italic">Creativity</span>
        </h1>

        {/* Quick Doodle Badge bar */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-slate-400 font-medium mt-6">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#1e293b]/60 border border-[#2a364f]">
            <Palette className="w-4 h-4 text-pink-400" />
            <span>Original Drawings by Harmony</span>
          </div>
        </div>
      </div>
    </section>
  );
}
