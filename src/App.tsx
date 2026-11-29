import { useState, useEffect } from 'react';
import { initialArtworks, Artwork } from './data/artworks';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GalleryGrid } from './components/GalleryGrid';
import { ZoomModal } from './components/ZoomModal';
import { UploadModal } from './components/UploadModal';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';

export function App() {
  const [artworks, setArtworks] = useState<Artwork[]>(() => {
    const saved = localStorage.getItem('harmony_artworks_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return initialArtworks;
  });

  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('harmony_is_admin') === 'true';
  });

  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('harmony_artworks_v1', JSON.stringify(artworks));
  }, [artworks]);

  useEffect(() => {
    localStorage.setItem('harmony_is_admin', isAdmin ? 'true' : 'false');
  }, [isAdmin]);

  const handleAddArtwork = (newArtData: Omit<Artwork, 'id'>) => {
    const newArtwork: Artwork = {
      ...newArtData,
      id: Date.now().toString(),
    };
    setArtworks([newArtwork, ...artworks]);
  };

  const handleDeleteArtwork = (id: string) => {
    setArtworks(artworks.filter((art) => art.id !== id));
    if (selectedArtwork?.id === id) {
      setSelectedArtwork(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--app-bg)] text-[var(--app-text)]">
      {/* Navigation Header */}
      <Navbar
        isAdmin={isAdmin}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenUpload={() => setIsUploadOpen(true)}
        onLogout={() => setIsAdmin(false)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        <Hero />

        <GalleryGrid
          artworks={artworks}
          isAdmin={isAdmin}
          onSelectArtwork={(art) => setSelectedArtwork(art)}
          onDeleteArtwork={handleDeleteArtwork}
        />
      </main>

      {/* Footer with Harmony Patel's Portfolio Link */}
      <Footer />

      {/* Interactive Zoom Modal */}
      <ZoomModal
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
      />

      {/* Artist Upload Modal */}
      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onAddArtwork={handleAddArtwork}
      />

      {/* Artist Password Login Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={() => {
          setIsAdmin(true);
          setIsUploadOpen(true);
        }}
      />
    </div>
  );
}

export default App;