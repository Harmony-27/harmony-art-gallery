import { Sparkles, Lock, Unlock, PlusCircle } from 'lucide-react';

interface NavbarProps {
  isAdmin: boolean;
  onOpenAuth: () => void;
  onOpenUpload: () => void;
  onLogout: () => void;
}

export function Navbar({ isAdmin, onOpenAuth, onOpenUpload, onLogout }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#0f172a]/80 border-b border-[#2a364f] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-pink-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <span className="font-serif text-xl sm:text-2xl font-bold bg-gradient-to-r from-white via-pink-200 to-purple-300 bg-clip-text text-transparent">
              Harmony Patel
            </span>
            <span className="block text-xs text-pink-400 font-medium tracking-wider uppercase">
              Art & Creativity
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {isAdmin ? (
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenUpload}
                className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-4 py-2.5 rounded-xl font-medium text-sm shadow-lg shadow-pink-500/20 transition-all hover:scale-105 active:scale-95"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Upload Drawing</span>
              </button>
              <button
                onClick={onLogout}
                title="Exit Admin Mode"
                className="flex items-center gap-1.5 bg-[#1e293b] hover:bg-[#334155] text-pink-300 px-3 py-2.5 rounded-xl border border-pink-500/30 text-sm font-medium transition-colors"
              >
                <Unlock className="w-4 h-4 text-pink-400" />
                <span className="hidden sm:inline">Exit Admin</span>
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 bg-[#1e293b] hover:bg-[#2a364f] text-slate-200 hover:text-white px-4 py-2.5 rounded-xl border border-[#334155] text-sm font-medium transition-all group"
            >
              <Lock className="w-4 h-4 text-pink-400 group-hover:scale-110 transition-transform" />
              <span>Artist Login</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}