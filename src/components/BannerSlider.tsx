import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const BannerSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const banners = [
    { id: 1, image: '/بانر1.jpg', title: 'حلول الطاقة الشمسية', description: 'أنظمة متكاملة للطاقة المتجددة' },
    { id: 2, image: '/بانر2.jpg', title: 'بطاريات عالية الجودة', description: 'تخزين فعال للطاقة الشمسية' },
    { id: 3, image: '/بانر3.jpg', title: 'محولات الطاقة', description: 'تقنية متقدمة لتحويل الطاقة' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentSlide]);

  const handleNext = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev + 1) % banners.length);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const handlePrev = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  return (
    <div className="relative h-64 overflow-hidden bg-gradient-to-br from-green-900 to-green-700">
      <div
        className="flex transition-transform duration-500 ease-in-out h-full"
        style={{ transform: `translateX(${currentSlide * 100}%)` }}
      >
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className="min-w-full h-full relative"
            style={{
              transform: `translateX(-${currentSlide * 100}%) scale(${index === currentSlide ? 1 : 0.9})`,
              transition: 'transform 0.5s ease-in-out',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />

            <img
              src={banner.image}
              alt={banner.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = `https://images.pexels.com/photos/${index === 0 ? '159397' : index === 1 ? '433308' : '356036'}/pexels-photo-${index === 0 ? '159397' : index === 1 ? '433308' : '356036'}.jpeg?auto=compress&cs=tinysrgb&w=800`;
              }}
            />

            <div className="absolute bottom-0 left-0 right-0 z-20 p-6 text-white">
              <h2 className="text-2xl font-bold mb-2 animate-fade-in">{banner.title}</h2>
              <p className="text-sm opacity-90 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                {banner.description}
              </p>
            </div>

            <div className="absolute top-4 left-4 right-4 flex justify-center gap-2 z-20">
              {banners.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (!isAnimating) {
                      setIsAnimating(true);
                      setCurrentSlide(i);
                      setTimeout(() => setIsAnimating(false), 500);
                    }
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === currentSlide ? 'w-8 bg-yellow-400' : 'w-2 bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-all"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-white/20 backdrop-blur-sm text-white p-2 rounded-full hover:bg-white/30 transition-all"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default BannerSlider;
