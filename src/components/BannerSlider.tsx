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
    <div className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-green-900 to-slate-900">
      <div
        className="flex transition-transform duration-700 ease-in-out w-full h-screen"
        style={{ transform: `translateY(${currentSlide * 100}%)` }}
      >
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className="min-h-screen w-full relative flex flex-col items-center justify-center"
            style={{
              transform: `translateY(-${currentSlide * 100}%) scale(${index === currentSlide ? 1 : 0.95})`,
              transition: 'transform 0.7s ease-in-out',
            }}
          >
            <div className="absolute inset-0">
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://images.pexels.com/photos/${index === 0 ? '159397' : index === 1 ? '433308' : '356036'}/pexels-photo-${index === 0 ? '159397' : index === 1 ? '433308' : '356036'}.jpeg?auto=compress&cs=tinysrgb&w=1080`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />
            </div>

            <div className="relative z-20 text-center px-6 flex flex-col items-center justify-center h-full">
              <div className="animate-bounce-slow mb-6">
                <div className="text-6xl font-bold text-transparent bg-gradient-to-r from-green-400 to-orange-400 bg-clip-text mb-4">
                  {banner.title.split(' ')[0]}
                </div>
              </div>
              <h2 className="text-4xl font-bold mb-4 animate-fade-in text-white drop-shadow-lg">
                {banner.title}
              </h2>
              <p className="text-lg opacity-90 animate-fade-in text-gray-100 drop-shadow-lg max-w-sm" style={{ animationDelay: '0.2s' }}>
                {banner.description}
              </p>
            </div>

            <div className="absolute top-8 left-1/2 -translate-x-1/2 flex justify-center gap-3 z-20">
              {banners.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (!isAnimating) {
                      setIsAnimating(true);
                      setCurrentSlide(i);
                      setTimeout(() => setIsAnimating(false), 700);
                    }
                  }}
                  className={`rounded-full transition-all duration-300 ${
                    i === currentSlide ? 'w-3 h-3 bg-gradient-to-r from-green-400 to-orange-400 scale-125' : 'w-2 h-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-gradient-to-r from-green-400/40 to-orange-400/40 backdrop-blur-sm text-white p-3 rounded-full hover:from-green-400/60 hover:to-orange-400/60 transition-all hover:scale-110"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-gradient-to-r from-green-400/40 to-orange-400/40 backdrop-blur-sm text-white p-3 rounded-full hover:from-green-400/60 hover:to-orange-400/60 transition-all hover:scale-110"
      >
        <ChevronRight className="w-8 h-8" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white text-center">
        <p className="text-sm opacity-75">اسحب لأعلى أو اضغط على الأزرار</p>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default BannerSlider;
