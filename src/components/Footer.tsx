import { Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0f172a] border-t border-[#2a364f] py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center mb-4 shadow-lg shadow-pink-500/20">
          <Sparkles className="w-5 h-5 text-white" />
        </div>

        <p className="text-xs tracking-widest uppercase text-pink-400 font-semibold mb-2">
          Art & Creativity Gallery
        </p>

        {/* Required Last Section */}
        <div className="text-slate-200 text-base sm:text-lg font-medium flex items-center gap-1.5 flex-wrap justify-center">
          <span>Made by (click "Harmony Patel" to view portfolio ->)</span>
          <a
            href="https://harmony-27.github.io/Harmony-Patel-Portfolio/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-300 to-pink-500 hover:underline hover:opacity-90 transition-opacity"
          >
            Harmony Patel
          </a>
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
          <span>Protected by artist privacy</span>
        </div>
      </div>
    </footer>
  );
}
