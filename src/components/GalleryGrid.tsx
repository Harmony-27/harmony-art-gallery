import { Artwork } from '../data/artworks';
import SafeImage from './common/SafeImage';
import { Trash2, Sparkles } from 'lucide-react';

interface GalleryGridProps {
  artworks: Artwork[];
  isAdmin: boolean;
  onSelectArtwork: (artwork: Artwork) => void;
  onDeleteArtwork: (id: string) => void;
}

export function GalleryGrid({ artworks, isAdmin, onSelectArtwork, onDeleteArtwork }: GalleryGridProps) {
  if (artworks.length === 0) {
    return (
      <div className="text-center py-24 px-4 bg-[#141c2e] rounded-3xl border border-[#2a364f] max-w-2xl mx-auto my-12">
        <div className="w-16 h-16 bg-pink-500/10 text-pink-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-pink-500/20">
          <Sparkles className="w-8 h-8" />
        </div>
        <h3 className="font-serif text-2xl font-semibold text-white mb-2">No drawings in the gallery yet</h3>
        <p className="text-slate-400 text-sm">
          {isAdmin ? 'Click "Upload Drawing" above to add your first creation!' : 'Harmony will be posting new drawings soon.'}
        </p>
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {artworks.map((art) => (
          <div
            key={art.id}
            className="group bg-[#141c2e] rounded-2xl overflow-hidden border border-[#2a364f] hover:border-pink-500/50 shadow-xl hover:shadow-2xl hover:shadow-pink-500/10 transition-all duration-300 flex flex-col"
          >
            {/* Image Container with click to zoom */}
            <div
              onClick={() => onSelectArtwork(art)}
              className="relative w-full bg-[#0f172a] cursor-pointer overflow-hidden"
            >
              <SafeImage
                src={art.imageUrl}
                alt={art.title}
                className="w-full h-auto object-contain max-h-[400px] mx-auto group-hover:scale-105 transition-transform duration-500"
              />

              {/* Admin delete button */}
              {isAdmin && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm(`Are you sure you want to remove "${art.title}" from the gallery?`)) {
                      onDeleteArtwork(art.id);
                    }
                  }}
                  title="Remove drawing"
                  className="absolute top-3 right-3 bg-red-500/80 hover:bg-red-600 text-white p-2 rounded-xl backdrop-blur-md transition-colors shadow-lg z-10"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Card Content - Heading only */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <h3
                onClick={() => onSelectArtwork(art)}
                className="font-serif text-xl font-bold text-white hover:text-pink-300 transition-colors cursor-pointer line-clamp-1"
              >
                {art.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}