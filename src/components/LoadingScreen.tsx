import { useEffect, useState } from "react";

// Integrated The Waffle Co. Data
const CAFE_NAME = "THE WAFFLE CO.";
const LOADING_TAGLINE = "Baking happiness in every bite...";

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // ✅ BLOCK SCROLL ON MOUNT
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            // ✅ UNBLOCK SCROLL ON COMPLETE
            document.body.style.overflow = 'unset';
            document.documentElement.style.overflow = 'unset';
            onComplete();
          }, 300); // Slightly longer delay for a smoother exit
          return 100;
        }
        return prev + 2.5; // Slightly faster loading feel
      });
    }, 25);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = 'unset';
      document.documentElement.style.overflow = 'unset';
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#FF2D85] z-[9999] flex flex-col items-center justify-center overflow-hidden">
      
      {/* Playful Background Shapes (Pink & Orange) */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[#FF7F50] rounded-full blur-[100px] opacity-50" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-white rounded-full blur-[100px] opacity-20" />

      <div className="text-center relative z-10 px-6">
        {/* Animated Badge */}
        <div className="inline-block mb-6 animate-bounce">
           <div className="bg-white text-[#FF2D85] px-4 py-1 rounded-full text-xs font-black uppercase tracking-tighter shadow-lg">
             TWC Hudson Lane
           </div>
        </div>

        <h1 className="font-black text-5xl md:text-7xl text-white mb-2 tracking-tighter italic uppercase drop-shadow-lg">
          {CAFE_NAME}
        </h1>
        
        <p className="text-pink-100 font-bold text-lg md:text-xl mb-12 tracking-tight">
          {LOADING_TAGLINE}
        </p>
        
        {/* TWC Progress Bar */}
        <div className="w-64 h-3 bg-white/20 rounded-full mx-auto overflow-hidden border border-white/30 backdrop-blur-md shadow-2xl">
          <div
            className="h-full bg-gradient-to-r from-[#FF7F50] to-white rounded-full transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage Counter */}
        <p className="mt-4 text-white/60 font-black text-sm tracking-widest uppercase italic">
          {Math.round(progress)}%
        </p>
      </div>
      
    </div>
  );
};

export default LoadingScreen;