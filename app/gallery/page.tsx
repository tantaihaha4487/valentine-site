'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Music, Volume2, VolumeX } from 'lucide-react';

const images = [
    { src: '/gallery/couple.png', alt: 'Us at sunset', size: 'tall', backText: 'The day we watched the sun go down together.' },
    { src: '/gallery/roses.png', alt: 'Beautiful roses', size: 'short', backText: 'Every rose reminds me of your smile.' },
    { src: '/gallery/clouds.png', alt: 'Love in the sky', size: 'medium', backText: 'Our love lifts me up to the clouds.' },
    { src: '/gallery/roses.png', alt: 'Flowers for you', size: 'tall', backText: 'Just like these flowers, my love for you grows daily.' },
    { src: '/gallery/clouds.png', alt: 'Dreaming of us', size: 'short', backText: 'I dream of you every single night.' },
    { src: '/gallery/couple.png', alt: 'Together forever', size: 'medium', backText: 'I want to hold your hand forever.' },
    { src: '/gallery/couple.png', alt: 'My favorite moment', size: 'short', backText: 'This was such a perfect day.' },
    { src: '/gallery/clouds.png', alt: 'Sky high love', size: 'tall', backText: 'No limit to how much I love you.' },
    { src: '/gallery/roses.png', alt: 'Red passion', size: 'medium', backText: 'My heart beats for you.' },
];

const MusicPlayer = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch(e => console.log("Audio play failed:", e));
            }
            setIsPlaying(!isPlaying);
        }
    };

    useEffect(() => {
        const playAudio = async () => {
            if (audioRef.current) {
                try {
                    audioRef.current.volume = 0.4;
                    await audioRef.current.play();
                    setIsPlaying(true);
                } catch (err) {
                    console.log("Autoplay prevented:", err);
                }
            }
        };
        playAudio();
    }, []);

    return (
        <div className="fixed top-6 right-6 z-50">
            <audio ref={audioRef} loop>
                <source src="/music/song.mp3" type="audio/mpeg" />
                <source src="/music/song.mp4" type="audio/mp4" />
                Your browser does not support the audio element.
            </audio>
            <button
                onClick={togglePlay}
                className={`relative group p-4 rounded-full shadow-xl backdrop-blur-md border transition-all duration-500 ease-out active:scale-95 ${isPlaying
                    ? "bg-white/90 text-pink-500 border-pink-200 shadow-pink-500/30 hover:shadow-pink-500/50"
                    : "bg-white/60 text-stone-400 border-white/50 hover:bg-white/80"
                    }`}
                aria-label={isPlaying ? "Pause music" : "Play music"}
            >
                {/* Pulsing rings when playing */}
                {isPlaying && (
                    <>
                        <span className="absolute inset-0 rounded-full border border-pink-400 opacity-0 animate-ping" />
                        <span className="absolute inset-0 rounded-full border border-pink-300 opacity-20 animate-pulse delay-75" />
                    </>
                )}

                <div className="relative z-10">
                    <Music
                        className={`w-6 h-6 transition-transform duration-500 ${isPlaying ? "scale-110" : "scale-100"}`}
                        strokeWidth={isPlaying ? 2.5 : 2}
                    />

                    {/* Diagonal line for mute state */}
                    <span
                        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[2px] bg-stone-400 rounded-full transition-all duration-300 origin-center ${isPlaying ? "scale-0 opacity-0 rotate-45" : "scale-100 opacity-100 rotate-45"
                            }`}
                    />
                </div>
            </button>
        </div>
    );
};

const FlipCard = ({ img, idx }: { img: typeof images[0], idx: number }) => {
    // Start flipped (true) so the "Back" (Text) is visible first
    const [isFlipped, setIsFlipped] = useState(true);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx % 3 * 0.1 }}
            className="break-inside-avoid relative group h-auto perspective-1000"
            style={{ perspective: "1000px" }}
        >
            <motion.div
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                className="relative w-full h-full transform-style-3d cursor-pointer shadow-lg rounded-2xl"
                onClick={() => setIsFlipped(!isFlipped)}
                style={{ transformStyle: "preserve-3d" }}
            >
                {/* Front: Image (Hidden initially) */}
                <div className="relative w-full bg-white rounded-2xl overflow-hidden backface-hidden">
                    <Image
                        src={img.src}
                        alt={img.alt}
                        width={600}
                        height={800}
                        className="w-full h-auto object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                        Tap to read memory
                    </div>
                </div>

                {/* Back: Text (Visible initially) */}
                <div
                    className="absolute inset-0 h-full w-full bg-pink-50 rounded-2xl p-6 flex flex-col items-center justify-center text-center backface-hidden"
                    style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
                >
                    <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mb-4 text-pink-500">
                        ♥
                    </div>
                    <p className="text-lg font-serif italic text-rose-800">
                        "{img.backText}"
                    </p>
                    <div className="mt-6 flex flex-col items-center gap-2">
                        <span className="text-xs text-rose-400 font-medium uppercase tracking-wider">
                            Secret Memory
                        </span>
                        <span className="bg-rose-100 text-rose-600 text-[10px] px-2 py-1 rounded-full animate-bounce">
                            Tap to reveal
                        </span>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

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
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    initial={{ y: '120vh', opacity: 0 }}
                    animate={{
                        y: '-10vh',
                        opacity: [0, 1, 1, 0],
                        x: [0, Math.sin(heart.id) * 50, 0]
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

export default function GalleryPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const headerY = useTransform(scrollYProgress, [0, 0.5], ['0%', '50%']);
    const headerOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

    return (
        <div ref={containerRef} className="min-h-screen bg-[#fff0f3] text-stone-800 selection:bg-pink-300 selection:text-pink-900 overflow-x-hidden relative">

            <FloatingHearts />
            <MusicPlayer />

            {/* Hero Section */}
            <motion.header
                style={{ y: headerY, opacity: headerOpacity }}
                className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-pink-200/50 to-transparent z-10" />
                <div className="absolute inset-0 opacity-30">
                    <Image
                        src="/gallery/clouds.png"
                        alt="Background"
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                <div className="relative z-20 text-center px-4">
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-600 drop-shadow-sm mb-4"
                    >
                        Our Memories
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl text-stone-600 font-light max-w-2xl mx-auto"
                    >
                        Every moment with you is a treasure.
                    </motion.p>
                </div>
            </motion.header>

            {/* Gallery Grid */}
            <main className="max-w-7xl mx-auto px-4 pb-20 -mt-20 relative z-30">
                <style jsx global>{`
                    .perspective-1000 {
                        perspective: 1000px;
                    }
                    .transform-style-3d {
                        transform-style: preserve-3d;
                    }
                    .backface-hidden {
                        backface-visibility: hidden;
                    }
                `}</style>
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                    {images.map((img, idx) => (
                        <FlipCard key={idx} img={img} idx={idx} />
                    ))}
                </div>

                {/* Note Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="mt-32 mb-20 text-center relative px-6"
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-100 rounded-full blur-3xl -z-10" />
                    <h2 className="text-3xl md:text-5xl font-serif italic text-rose-700 mb-8 leading-snug">
                        "I love you more than words can say"
                    </h2>
                    <Link
                        href="/"
                        className="inline-block px-8 py-4 rounded-full bg-white border border-pink-200 shadow-md hover:bg-pink-50 hover:border-pink-300 hover:shadow-lg transition-all text-pink-600 font-medium active:scale-95"
                    >
                        Back to Entrance
                    </Link>
                </motion.div>
            </main>
        </div>
    );
}
