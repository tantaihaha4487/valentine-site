'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export default function Home() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase() === 'love' || password.toLowerCase() === 'valentine' || password.length > 0) {
      // Success! celebration
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#ff69b4', '#ff1493', '#ffc0cb']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#ff69b4', '#ff1493', '#ffc0cb']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        } else {
          sessionStorage.setItem('isAuthenticated', 'true');
          router.push('/gallery');
        }
      };

      frame();

    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
    }
  };

  // Floating hearts background component
  const FloatingHearts = () => {
    const [hearts, setHearts] = useState<Array<{ id: number, left: number, delay: number, size: number }>>([]);

    useEffect(() => {
      const newHearts = Array.from({ length: 15 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        size: Math.random() * 1.5 + 1
      }));
      setHearts(newHearts);
    }, []);

    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: '110vh', opacity: 0 }}
            animate={{
              y: '-10vh',
              opacity: [0, 1, 1, 0],
              x: [0, Math.sin(heart.id) * 50, 0] // Gentle swaying
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear",
              delay: heart.delay
            }}
            className="absolute text-pink-300/40"
            style={{
              left: `${heart.left}%`,
              fontSize: `${heart.size}rem`
            }}
          >
            ♥
          </motion.div>
        ))}
      </div>
    );
  };

  if (!isClient) return null; // Avoid hydration mismatch for random values

  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-gradient-to-br from-pink-200 via-red-100 to-pink-300 p-4 font-sans text-stone-800 overflow-hidden relative touch-none">

      <FloatingHearts />

      <AnimatePresence>
        <motion.main
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", duration: 0.8 }}
          className={`relative z-10 w-full max-w-md overflow-hidden rounded-3xl bg-white/60 backdrop-blur-xl shadow-2xl ring-1 ring-white/50 ${error ? 'animate-shake' : ''}`}
        >
          <div className="p-8 text-center sm:p-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-8 inline-flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-rose-400 to-pink-600 text-5xl text-white shadow-lg shadow-pink-500/30"
            >
              <motion.span
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                ♥
              </motion.span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            >
              For My Valentine
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-8 text-lg text-gray-600 font-medium"
            >
              Enter the secret word to unlock my heart.
            </motion.p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="relative group"
              >
                <input
                  type="password"
                  placeholder="Password..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border-2 border-transparent bg-white/50 px-6 py-4 text-center text-xl outline-none transition-all placeholder:text-gray-400 focus:border-pink-500 focus:bg-white focus:ring-4 focus:ring-pink-500/10 active:scale-[0.99]"
                  autoFocus
                />
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-4 text-xl font-bold text-white shadow-lg shadow-pink-500/25 transition-all hover:shadow-pink-500/40"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Unlock
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  >
                    →
                  </motion.span>
                </span>
                <div className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100"></div>
              </motion.button>
            </form>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 text-sm text-gray-400 font-medium"
            >
              Hint: try "love"
            </motion.div>
          </div>
        </motion.main>
      </AnimatePresence>

      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>
    </div>
  );
}
