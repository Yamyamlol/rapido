import { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  Heart,
  Car,
  Users,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

const App = () => {
  const [startRide, setStartRide] = useState(false);
  const containerRef = useRef(null);

  // --- Scroll animation ---
  const { scrollYProgress } = useScroll({
    container: containerRef,
  });
  const scooterX = useTransform(scrollYProgress, [0, 0.2], [0, -500]); // moves right
  const scooterOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]); // fades out

  // --- Auto scroll on tap ---
  const handleStartRide = () => {
    setStartRide(true);
    setTimeout(() => {
      containerRef.current.scrollTo({
        top: window.innerHeight,
        behavior: "smooth",
      });
    }, 400); // delay for animation
  };

  // Custom scooter icon (mirrored)
  const ScooterIcon = ({ size = 48, className = "" }) => (
    <img
      width={size}
      height={size}
      src="./scooter-svgrepo-com.svg"
      alt="scooter"
      style={{ transform: "scaleX(-1)" }}
      className={className}
    />
  );

  // Floating "I ❤️ U" background
  const FloatingLove = () => {
    const items = ["I ❤️ U", "💛", "💕", "cutie", "Hotie", "Hootie"];
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => {
          const left = Math.random() * 100;
          const delay = Math.random() * 5;
          const duration = 8 + Math.random() * 6;
          const text = items[Math.floor(Math.random() * items.length)];
          return (
            <motion.div
              key={i}
              initial={{ y: "100vh", opacity: 0 }}
              animate={{ y: "-20vh", opacity: [0, 1, 0] }}
              transition={{
                duration,
                delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute text-pink-400 text-lg font-bold"
              style={{ left: `${left}%` }}
            >
              {text}
            </motion.div>
          );
        })}
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="h-screen w-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 text-center overflow-x-hidden overflow-y-scroll snap-y snap-mandatory relative"
    >
      <FloatingLove />

      {/* Landing Section */}
      <section className="h-screen flex flex-col items-center justify-center snap-start relative px-4">
        <div
          className={`w-44 h-44 rounded-full bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 flex items-center justify-center shadow-2xl transform transition-all duration-1000 ${
            startRide ? "scale-110 rotate-12" : "scale-100 hover:scale-105"
          }`}
          style={{
            boxShadow: "0 25px 50px -12px rgba(251, 191, 36, 0.25)",
          }}
        >
          <motion.div
            style={{ x: scooterX, opacity: scooterOpacity }}
            className="cursor-pointer"
            onClick={handleStartRide}
          >
            <ScooterIcon size={80} className="text-white drop-shadow-lg" />
          </motion.div>
        </div>

        <div className="mt-8 space-y-2">
          <h1 className="text-2xl font-bold text-gray-800 tracking-wide">
            Sanyam's Special Rapido
          </h1>
          <p className="text-gray-600 text-sm">
            Tap the scooter to start your journey
          </p>
        </div>

        {!startRide && (
          <div className="absolute bottom-8 flex flex-col items-center text-gray-600 animate-pulse">
            <div className="animate-bounce mb-2">
              <ChevronDown size={32} className="text-orange-500" />
            </div>
            <p className="text-sm font-medium">Swipe up to continue</p>
          </div>
        )}
      </section>

      {/* Section 2 */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 snap-start py-8 relative">
        <div className="max-w-sm mx-auto">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-pink-400 to-red-400 flex items-center justify-center shadow-lg">
            <Car className="text-white" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4 leading-tight">
            Mansha, I miss you so much
          </h1>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <p className="text-gray-700 leading-relaxed">
              You're the most amazing friend, and honestly, I love you both
              platonically and romantically. You're my favorite human.
            </p>
            <div className="flex justify-center mt-4">
              <Users className="text-pink-500" size={24} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 snap-start py-8 relative">
        <div className="max-w-sm mx-auto">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center shadow-lg">
            <ScooterIcon size={32} className="text-white" />
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            I know you must miss me too…
          </h2>
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <p className="text-gray-700 leading-relaxed">
              …because I'm obviously the greatest Rapido driver and companion
              you'll ever have. Sorry for pissing you off earlier.
            </p>
            <div className="flex justify-center space-x-2 mt-4">
              <ScooterIcon size={20} className="text-orange-500" />
              <Heart className="text-yellow-500" size={20} />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 bg-gradient-to-br from-yellow-100 via-orange-100 to-pink-100 snap-start py-8 relative">
        <div className="max-w-sm mx-auto">
          <div className="w-20 h-20 mx-auto mb-8 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 flex items-center justify-center shadow-xl animate-pulse">
            <Heart className="text-white" size={40} />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-6 leading-tight">
            I'm really sorry
          </h2>
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/30">
            <p className="text-gray-800 leading-relaxed text-lg">
              Didn't mean it like that at all. You're way more than just
              "someone I miss when I need you." You're the best part of my day.
              Always.
            </p>
            <div className="flex justify-center space-x-3 mt-6">
              <MessageCircle className="text-red-500 animate-pulse" size={24} />
              <Heart className="text-pink-500 animate-bounce" size={24} />
              <Sparkles className="text-yellow-500 animate-pulse" size={24} />
            </div>
          </div>
          <div className="mt-8 p-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl shadow-lg">
            <p className="text-white font-semibold text-sm">
              Forever your favorite Rapido driver 💛
            </p>
            <div className="flex justify-center mt-2">
              <ScooterIcon size={24} className="text-white" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;
