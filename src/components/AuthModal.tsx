import { useState } from 'react';
import { X, Lock, KeyRound } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === '1har2m7ony1') {
      setError(false);
      setPasscode('');
      onSuccess();
      onClose();
    } else {
      setError(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-[#141c2e] border border-[#2a364f] rounded-3xl p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 bg-[#1e293b] hover:bg-pink-600 text-slate-300 hover:text-white p-2 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center mx-auto mb-3 shadow-lg shadow-pink-500/20">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <h3 className="font-serif text-2xl font-bold text-white">Artist Verification</h3>
          <p className="text-xs text-pink-400 mt-1 font-medium">
            Only Harmony Patel can upload or remove drawings
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5 text-purple-400" /> Enter Artist Passcode
            </label>
            <input
              type="password"
              required
              autoFocus
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                setError(false);
              }}
              placeholder="Enter passcode"
              className={`w-full bg-[#0f172a] border ${error ? 'border-red-500' : 'border-[#334155] focus:border-pink-500'} rounded-xl px-4 py-3 text-white placeholder:text-slate-500 text-sm outline-none transition-colors`}
            />
            {error && (
              <p className="text-xs text-red-400 mt-1.5 font-medium">
                Incorrect passcode.
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-medium text-sm shadow-lg shadow-pink-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            Unlock Admin Access
          </button>
        </form>
      </div>
    </div>
  );
}
