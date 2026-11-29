import { useState } from 'react';

import { Artwork } from '../data/artworks';

import { X, Upload } from 'lucide-react';


interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddArtwork: (artwork: Omit<Artwork, 'id'>) => void;
}


export function UploadModal({ isOpen, onClose, onAddArtwork }: UploadModalProps) {
  const [title, setTitle] = useState('');

  const [imageUrl, setImageUrl] = useState('');

  if (!isOpen) return null;


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) {
      alert('Please fill in both Drawing Title and Drawing Image URL.');
      return;
    }

    onAddArtwork({
      title: title.trim(),
      imageUrl: imageUrl.trim(),
      date: new Date().toISOString().split('T')[0],
    });

     
    setTitle('');
    setImageUrl('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#141c2e] border border-[#2a364f] rounded-3xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 bg-[#1e293b] hover:bg-pink-600 text-slate-300 hover:text-white p-2 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-white">Upload Drawing</h2>
            <p className="text-xs text-pink-400 font-medium">Artist-only secure gallery uploader</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Drawing Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Barbie Girl"
              className="w-full bg-[#0f172a] border border-[#334155] focus:border-pink-500 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 text-sm outline-none transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Drawing Image URL *
            </label>
            <input
              type="text"
              required
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="data:image/jpeg;base64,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oLLFApuLWUIIKh2g1Q87qlzxIbDUfagreTI7a1jojG4d9ys9PnZYm+g7EGTW623UjdYtO6i+qD5fVfnc37x32qlXVf53N+8d9qpVZEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQdaL8hF+wESL8hF+wEWmXBGxW8wcLdAwyGdkrW+0G/pH57LTjYHusXhnaVnkC35eLe25XJ0bMLeFmlBnkqBNfUMAsfv/H5LOWPg+X+JmqcQv7wHtf1/ktLJFiTLHobWB1PaFg9uB1sTXdoKDoFnBssES1mOwu0hv22WGHhYbcyVBNz7Ittc21tyw+K0EQbtQ3hzS31aSd/PMs3p7AehVSClteN0hPIiw2/mtdEFrhBi9kuAuN+SlwpzYtLgb6gqlEFxFPjFnPw9Om2iEU+tnPNtu1UogHdERBZD7x7lcNwkbGimD7e0Ta6DcLUSvqs9yLN2BtbmkD3tZrrY2tyXmf83i35h/vf2qG+luEk+o72/wDG/tVymvXh123B0KkEEWcLryB9Lze7aEtP77f/ANKzHpnYf6f/AL39qZTXrPYB91TiuvJf5y/8v/3v7U/zl/5f/vf2plNesWLnhouV5R3pi4//ACNv/wA39qrHpYQb+pE631m/tTKa9RK8vs0bHo5qGaNbZeY/zZqD6jt/zv7VI9LbbUH+9/amGvTuOpKxBud+heZ/zZrf1H/d/tQelliP+B2/539qZTXqNbG3QEG2u68wfS24/Mej439qf5u/+x/3v7Uw15aq/O5v3jvtVKsndjnkfa2JxNvmq0QREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERB1ovyEX7ARIvyEX7ARaZcLAezxCYD2eITS1yrfV5vVhUGIiJzsIdfc9niuToqwHs8QmA9niFd6pU43M9UmxMIDhgN230F++6raA6+lrIMcB7PEJgPZ4hXOgLTYjW9rA31WJjsLlpAQV4D2eITAezxCOFjZQgnAezxCYD2eIUIgnAezxCYD2eIUIgnAezxCYD2eIRC1wNiCD3INljh6sGXGIG9lA3CqiBDnAixCtG4WolbUQa6ZjZCQwuAcRyWxPHStl/FukwYL2c4E3vtpoqqSA1NXDTh2EyyNYDba5surN6M17agRU+CcHB7QIGr3BoGvaQP+xt038I50kdKLBk5Nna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 or https://..."
              className="w-full bg-[#0f172a] border border-[#334155] focus:border-pink-500 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 text-sm outline-none transition-colors"
            />
            <p className="text-xs text-slate-400 mt-1">
              Paste direct image link or data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAA0JCgsKCA0LCgsODg0PEyAVExISEyccHhcgLikxMC4pLSwzOko+MzZGNywtQFdBRkxOUlNSMj5aYVpQYEpRUk 
            </p>
          </div>

          <div className="pt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-slate-300 text-sm font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white text-sm font-medium shadow-lg shadow-pink-500/25 transition-all hover:scale-105"
            >
              Upload Drawing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}