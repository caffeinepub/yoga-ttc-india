import { useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DEMO_IMAGES = [
  '/assets/demo/Vinyasa Yogashala.webp',
  '/assets/demo/Vinyasa Yogashala gallery img 01.webp',
  '/assets/demo/Vinyasa Yogashala gallery img 02.webp',
  '/assets/demo/Vinyasa Yogashala gallery img 03.webp',
  '/assets/demo/Vinyasa Yogashala gallery img 04.webp',
  '/assets/demo/Vinyasa Yogashala gallery img 05.webp',
  '/assets/demo/Vinyasa Yogashala gallery img 06.webp',
  '/assets/demo/Vinyasa Yogashala gallery img 07.webp',
  '/assets/demo/Vinyasa Yogashala gallery img 08.webp',
  '/assets/demo/Vinyasa Yogashala gallery img 09.webp',
];

interface SchoolsSliderProps {
  variant?: 'default' | 'compact';
}

export default function SchoolsSlider({ variant = 'default' }: SchoolsSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? DEMO_IMAGES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === DEMO_IMAGES.length - 1 ? 0 : prev + 1));
  };

  const handleImageError = (index: number) => {
    setImageErrors((prev) => ({ ...prev, [index]: true }));
  };

  const isCompact = variant === 'compact';

  return (
    <section className={isCompact ? 'py-6 md:py-8' : 'py-16 md:py-24 bg-gradient-to-br from-secondary/5 to-primary/5'}>
      <div className="container mx-auto px-4">
        {!isCompact && (
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Experience Authentic Yoga Training
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Immerse yourself in traditional yoga practices at certified schools across India
            </p>
          </div>
        )}

        <div className="relative max-w-5xl mx-auto">
          {/* Main Image Container */}
          <div className={`relative ${isCompact ? 'aspect-[21/9] md:aspect-[24/9]' : 'aspect-[16/10] md:aspect-[16/9]'} rounded-2xl overflow-hidden bg-muted shadow-warm`}>
            {imageErrors[currentIndex] ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground">
                <ImageOff className="h-16 w-16 mb-4" />
                <p className="text-lg font-medium">Image unavailable</p>
              </div>
            ) : (
              <img
                src={DEMO_IMAGES[currentIndex]}
                alt={`Yoga school experience ${currentIndex + 1}`}
                className="w-full h-full object-cover"
                onError={() => handleImageError(currentIndex)}
              />
            )}

            {/* Navigation Buttons */}
            <div className="absolute inset-0 flex items-center justify-between p-4">
              <Button
                variant="secondary"
                size="icon"
                className="h-10 w-10 rounded-full shadow-lg hover:scale-110 transition-transform"
                onClick={handlePrevious}
                aria-label="Previous image"
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="h-10 w-10 rounded-full shadow-lg hover:scale-110 transition-transform"
                onClick={handleNext}
                aria-label="Next image"
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium shadow-lg">
              {currentIndex + 1} / {DEMO_IMAGES.length}
            </div>
          </div>

          {/* Thumbnail Navigation */}
          {!isCompact && (
            <div className="mt-6 flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
              {DEMO_IMAGES.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    currentIndex === index
                      ? 'border-primary scale-105 shadow-md'
                      : 'border-transparent hover:border-primary/50'
                  }`}
                  aria-label={`View image ${index + 1}`}
                >
                  {imageErrors[index] ? (
                    <div className="w-full h-full bg-muted flex items-center justify-center">
                      <ImageOff className="h-6 w-6 text-muted-foreground" />
                    </div>
                  ) : (
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={() => handleImageError(index)}
                    />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
