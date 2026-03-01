import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: { id: string; imageUrl: string }[];
  currentIndex: number;
}

export const ImageModal = ({ isOpen, onClose, images, currentIndex }: ImageModalProps) => {
  const [index, setIndex] = useState(currentIndex);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Update index when currentIndex changes
  useEffect(() => {
    setIndex(currentIndex);
  }, [currentIndex]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const currentImage = images[index];

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center">
      {/* Backdrop with blur */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={onClose} />

      {/* Modal content */}
      <div className="relative z-10 w-full max-w-5xl px-4">
        {/* Close button */}
        <button onClick={onClose} className="absolute right-6 top-4 z-20 rounded-full bg-black/50 p-2 text-white hover:bg-black/70" aria-label="Close modal">
          <X className="h-6 w-6" />
        </button>

        {/* Image container */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-gray-800">
          <Image src={currentImage.imageUrl || '/placeholder.svg'} alt={`Image ${index + 1}`} fill className="object-contain" sizes="(max-width: 768px) 100vw, 80vw" priority />
        </div>

        {/* Navigation buttons */}
        {images.length > 1 && (
          <>
            <button onClick={handlePrev} className="absolute left-6 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70" aria-label="Previous image">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button onClick={handleNext} className="absolute right-6 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70" aria-label="Next image">
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}

        {/* Image counter */}
        <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-sm text-white">
          {index + 1} / {images.length}
        </div>
      </div>
    </div>
  );
};
