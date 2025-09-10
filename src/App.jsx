import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const App = () => {
  const [startRide, setStartRide] = useState(false);

  return (
    <div className="h-screen w-screen bg-yellow-50 text-center overflow-x-hidden overflow-y-scroll snap-y snap-mandatory">
      {/* Landing Section */}
      <section className="h-screen flex flex-col items-center justify-center snap-start relative">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
          className="w-40 h-40 rounded-full bg-yellow-400 flex items-center justify-center shadow-xl"
        >
          {/* Rapido scooter placeholder icon */}
          <motion.div
            animate={startRide ? { x: -500, opacity: 1 } : { x: 0, opacity: 1 }}
            transition={{ duration: 2 }}
            className="text-5xl"
            onClick={() => setStartRide(true)}
          >
            🛵
          </motion.div>
        </motion.div>

        {!startRide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-10 flex flex-col items-center text-gray-600"
          >
            <ChevronDown className="animate-bounce" />
            <p className="text-sm">Scroll down</p>
          </motion.div>
        )}
      </section>

      {/* Section 2 */}
      <section className="h-screen flex flex-col items-center justify-center px-6 snap-start">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-2xl font-bold text-gray-800"
        >
          Mansha, I miss you so much 🚕
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-4 max-w-md text-gray-700"
        >
          You’re the most amazing friend, and honestly, I love you both
          platonically and romantically. You’re my favorite human 🥹.
        </motion.p>
      </section>

      {/* Section 3 */}
      <section className="h-screen flex flex-col items-center justify-center px-6 snap-start">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-xl font-semibold text-gray-800"
        >
          I know you must miss me too…
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-4 max-w-md text-gray-700"
        >
          …because I’m obviously the greatest Rapido driver and companion you’ll
          ever have 😎. Sorry for pissing you off earlier 💛.
        </motion.p>
      </section>

      {/* Section 4 - Apology */}
      <section className="h-screen flex flex-col items-center justify-center px-6 bg-yellow-100 snap-start">
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-3xl font-extrabold text-gray-900"
        >
          I’m really sorry 🙏
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-6 max-w-md text-gray-800"
        >
          Didn’t mean it like that at all. You’re way more than just “someone I
          miss when I need you.” You’re the best part of my day. Always.
        </motion.p>
      </section>
    </div>
  );
};

export default App;
