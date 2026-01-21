import { useEffect, useState } from 'react';
import { Lightbulb, Zap } from 'lucide-react';

const LoadingScreen = () => {
  const [activeLight, setActiveLight] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveLight((prev) => (prev + 1) % 4);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-green-900 via-green-700 to-emerald-600 flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-yellow-300 rounded-full animate-pulse"
            style={{
              width: Math.random() * 3 + 'px',
              height: Math.random() * 3 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animationDelay: Math.random() * 2 + 's',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="flex gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="relative">
              <Lightbulb
                className={`w-12 h-12 transition-all duration-300 ${
                  activeLight === i
                    ? 'text-yellow-300 drop-shadow-[0_0_20px_rgba(253,224,71,0.8)] scale-110'
                    : 'text-green-300 opacity-40'
                }`}
                fill={activeLight === i ? 'currentColor' : 'none'}
              />
              {activeLight === i && (
                <div className="absolute inset-0 animate-ping">
                  <Lightbulb className="w-12 h-12 text-yellow-300 opacity-50" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 mb-8">
          <Zap className="w-8 h-8 text-yellow-300 animate-bounce" />
          <h1 className="text-5xl font-bold text-white tracking-wider animate-pulse">
            GREEN POWER
          </h1>
          <Zap className="w-8 h-8 text-yellow-300 animate-bounce" style={{ animationDelay: '0.2s' }} />
        </div>

        <div className="flex gap-2 items-center">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 bg-yellow-300 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>

        <p className="text-green-100 mt-4 text-lg font-light animate-pulse">
          شركة القوة الخضراء للطاقة المتجددة
        </p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-green-800">
        <div className="h-full bg-gradient-to-r from-yellow-300 via-green-400 to-yellow-300 animate-[loading_2s_ease-in-out_infinite]" />
      </div>

      <style>{`
        @keyframes loading {
          0%, 100% { width: 0%; margin-left: 0%; }
          50% { width: 100%; margin-left: 0%; }
          100% { width: 0%; margin-left: 100%; }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
