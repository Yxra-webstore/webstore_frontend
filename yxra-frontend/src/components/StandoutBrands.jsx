import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const StandoutBrands = () => {
  const [currentSet, setCurrentSet] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Multiple sets of images - you can add more sets here
  const imageSets = [
    {
      brand: "ALLSAINTS",
      images: [
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300&h=400&fit=crop",
        "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=300&h=400&fit=crop",
        "https://images.unsplash.com/photo-1583684646995-ccfb09dbf838?w=300&h=400&fit=crop",
        "https://images.unsplash.com/photo-1617922001439-4a2e6562f328?w=300&h=400&fit=crop",
        "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=300&h=400&fit=crop",
      ],
    },
    {
      brand: "BERSHKA",
      images: [
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&h=400&fit=crop",
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=400&fit=crop",
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&h=400&fit=crop",
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=400&fit=crop",
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=300&h=400&fit=crop",
      ],
    },
    {
      brand: "ASOS",
      images: [
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=400&fit=crop",
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&h=400&fit=crop",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
        "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=300&h=400&fit=crop",
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=400&fit=crop",
      ],
    },
  ];

  const handlePrevious = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSet((prev) => (prev === 0 ? imageSets.length - 1 : prev - 1));
      setIsTransitioning(false);
    }, 300);
  }, [isTransitioning, imageSets.length]);

  const handleNext = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSet((prev) => (prev === imageSets.length - 1 ? 0 : prev + 1));
      setIsTransitioning(false);
    }, 300);
  }, [isTransitioning, imageSets.length]);

  // Auto-advance every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentSet, handleNext]);

  const currentImages = imageSets[currentSet];

  return (
    <div className="w-full bg-gray-200 py-8 md:py-12 lg:py-16 relative item-center flex justify-center ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand Name */}
        <div className="mb-6 md:mb-8 brand-container">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif tracking-wider text-gray-900">
            {currentImages.brand}
          </h2>
        </div>

        {/* Images Container */}
        <div className="relative image-container">
          {/* Navigation Arrows */}
          <button
            onClick={handlePrevious}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 md:p-3 shadow-lg transition-all duration-200 -ml-4 md:-ml-6"
            aria-label="Previous set"
          >
            <ChevronLeft size={24} className="text-gray-700" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-2 md:p-3 shadow-lg transition-all duration-200 -mr-4 md:-mr-6"
            aria-label="Next set"
          >
            <ChevronRight size={24} className="text-gray-700" />
          </button>

          {/* Images Grid */}
          <div
            className={`grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 lg:gap-6 transition-opacity duration-300 ${
              isTransitioning ? "opacity-0" : "opacity-100"
            }`}
          >
            {currentImages.images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-[3/4] overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow duration-300 group"
              >
                <img
                  src={image}
                  alt={`${currentImages.brand} model ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Indicators */}
        <div className="flex justify-center mt-6 md:mt-8 space-x-2">
          {imageSets.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (isTransitioning) return;
                setIsTransitioning(true);
                setTimeout(() => {
                  setCurrentSet(index);
                  setIsTransitioning(false);
                }, 300);
              }}
              className={`w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition-all duration-300 ${
                index === currentSet
                  ? "bg-gray-800 w-6 md:w-8"
                  : "bg-gray-400 hover:bg-gray-600"
              }`}
              aria-label={`Go to ${imageSets[index].brand}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StandoutBrands;
