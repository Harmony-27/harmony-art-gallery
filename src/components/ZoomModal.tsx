import { useState, useEffect, useRef } from 'react';
import { Artwork } from '../data/artworks';
import SafeImage from './common/SafeImage';
import { X, Sparkles, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';

interface ZoomModalProps {
  artwork: Artwork | null;
  onClose: () => void;
}

export function ZoomModal({ artwork, onClose }: ZoomModalProps) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Reset zoom & pan when artwork changes
  useEffect(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  }, [artwork]);

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!artwork) return null;

  // Wheel zoom (mouse touchpad / scroll)
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 0.2 : -0.2;
    setScale((prev) => {
      const next = Math.min(Math.max(prev + zoomFactor, 1), 4);
      if (next === 1) setPosition({ x: 0, y: 0 });
      return next;
    });
  };

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.4, 4));
  };

  const handleZoomOut = () => {
    setScale((prev) => {
      const next = Math.max(prev - 0.4, 1);
      if (next === 1) setPosition({ x: 0, y: 0 });
      return next;
    });
  };

  const handleResetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (scale > 1) {
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && scale > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-2 sm:p-6 animate-fadeIn"
      onClick={onClose}
    >
      {/* Modal Container */}
      <div
        className="relative w-full max-w-5xl bg-[#141c2e] border border-[#2a364f] rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar with Title, Zoom Controls and Close Button */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0f172a] border-b border-[#2a364f] z-20">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pink-400" />
            <h2 className="font-serif text-lg font-bold text-white truncate max-w-sm sm:max-w-md">
              {artwork.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {/* Zoom In / Out Buttons */}
            <div className="flex items-center bg-[#1e293b] border border-[#334155] rounded-xl p-1 gap-1">
              <button
                onClick={handleZoomOut}
                title="Zoom Out"
                disabled={scale <= 1}
                className="p-2 hover:bg-pink-500/20 text-slate-200 hover:text-white disabled:opacity-40 disabled:hover:bg-transparent rounded-lg transition-colors"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-semibold text-pink-300 px-2 min-w-[44px] text-center">
                {Math.round(scale * 100)}%
              </span>
              <button
                onClick={handleZoomIn}
                title="Zoom In"
                disabled={scale >= 4}
                className="p-2 hover:bg-pink-500/20 text-slate-200 hover:text-white disabled:opacity-40 disabled:hover:bg-transparent rounded-lg transition-colors"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              {scale > 1 && (
                <button
                  onClick={handleResetZoom}
                  title="Reset Zoom"
                  className="p-2 hover:bg-pink-500/20 text-pink-400 rounded-lg transition-colors ml-1 border-l border-[#334155]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              onClick={onClose}
              className="bg-[#1e293b] hover:bg-pink-600 text-slate-200 hover:text-white p-2.5 rounded-full transition-all border border-[#334155] shadow-lg"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Image Viewer Section with Touch / Wheel Zoom & Pan */}
        <div
          ref={containerRef}
          className="relative flex-1 bg-[#0b0f19] overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
          onWheel={handleWheel}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* Tip badge */}
          <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md text-slate-300 text-xs px-3 py-1.5 rounded-xl border border-white/10 pointer-events-none hidden sm:block">
            Use buttons to zoom.
          </div>

          {/* Draggable/Zoomable Image container */}
          <div
            className="transition-transform duration-75 ease-out flex items-center justify-center w-full h-full p-4"
            style={{
              transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            }}
          >
            <SafeImage
              src={artwork.imageUrl}
              alt={artwork.title}
              className="max-h-[75vh] max-w-full object-contain rounded-xl shadow-2xl pointer-events-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
