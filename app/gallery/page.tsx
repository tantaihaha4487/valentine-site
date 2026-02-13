'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, useMotionValue, useTransform, useAnimation, PanInfo, AnimatePresence } from 'framer-motion';
import { Music, RefreshCw, ArrowLeft, Hand } from 'lucide-react';

// Static Data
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

// --- Components ---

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
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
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

// --- Swipe Instruction Component ---

const SwipeInstruction = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-50 flex flex-col items-center justify-center pointer-events-none"
        >
            <div className="bg-black/30 backdrop-blur-md p-6 rounded-full flex flex-col items-center shadow-xl border border-white/10">
                <motion.div
                    animate={{ x: [-30, 30, -30], rotate: [-10, 10, -10] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                    <Hand className="w-12 h-12 text-white drop-shadow-md" strokeWidth={2} />
                </motion.div>
                <div className="mt-4 text-white font-semibold text-sm tracking-widest uppercase opacity-90">
                    Swipe Cards
                </div>
            </div>
        </motion.div>
    );
};

// --- Swipeable Card Component ---

interface CardProps {
    data: typeof images[0];
    onSwipe: (direction: 'left' | 'right') => void;
    offset: number;
}

const SwipeableCard = ({ data, onSwipe, offset }: CardProps) => {
    const isFront = offset === 0;
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-25, 25]);
    const swipeOpacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

    const [isFlipped, setIsFlipped] = useState(false);
    const controls = useAnimation();

    const handleDragEnd = async (event: any, info: PanInfo) => {
        const threshold = 100;
        const velocity = info.velocity.x;

        if (Math.abs(info.offset.x) > threshold || Math.abs(velocity) > 500) {
            const direction = info.offset.x > 0 ? 'right' : 'left';
            await controls.start({ x: direction === 'right' ? 1000 : -1000, opacity: 0 });
            onSwipe(direction);
        } else {
            controls.start({ x: 0, opacity: 1 });
        }
    };

    const handleTap = () => {
        // Only flip if it's the top card and we're not dragging significantly
        if (isFront && Math.abs(x.get()) < 5) {
            setIsFlipped(!isFlipped);
        }
    };

    const scale = 1 - offset * 0.05;
    const y = offset * 10;
    const zIndex = 100 - offset;
    const opacity = offset <= 1 ? 1 : 0; // Top 2 cards fully visible

    return (
        <motion.div
            animate={{
                scale,
                y,
                opacity,
                zIndex
            }}
            transition={{ duration: 0.3 }}
            className="absolute w-[90vw] max-w-sm h-[60vh] md:h-[500px] perspective-1000"
        >
            <motion.div
                drag={isFront ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={handleDragEnd}
                animate={controls}
                style={{
                    x,
                    rotate,
                    opacity: swipeOpacity
                }}
                className="w-full h-full cursor-grab active:cursor-grabbing"
            >
                <motion.div
                    onClick={handleTap}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.6, type: "spring", stiffness: 260, damping: 20 }}
                    className="relative w-full h-full transform-style-3d shadow-2xl rounded-3xl bg-white"
                    style={{ transformStyle: "preserve-3d" }}
                >
                    {/* Front: Image */}
                    <div className="absolute inset-0 w-full h-full rounded-3xl overflow-hidden backface-hidden bg-white border-4 border-white">
                        <Image
                            src={data.src}
                            alt={data.alt}
                            fill
                            className="object-cover pointer-events-none"
                            priority={isFront}
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6 text-white pt-20">
                            <p className="text-lg font-medium">{data.alt}</p>
                            <p className="text-xs opacity-80 mt-1">Tap for details • Swipe to skip</p>
                        </div>
                    </div>

                    {/* Back: Text */}
                    <div
                        className="absolute inset-0 h-full w-full bg-pink-50 rounded-3xl p-8 flex flex-col items-center justify-center text-center backface-hidden border-4 border-pink-100"
                        style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
                    >
                        <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mb-6 text-pink-500 shadow-inner">
                            ♥
                        </div>
                        <p className="text-xl md:text-2xl font-serif italic text-rose-800 leading-relaxed">
                            "{data.backText}"
                        </p>
                        <div className="mt-8 flex flex-col items-center gap-2">
                            <span className="text-xs text-rose-400 font-medium uppercase tracking-wider">
                                Memory
                            </span>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

// --- Main Page ---

export default function GalleryPage() {
    // Reverse images so the first one in the array is at the "top" of the visual stack (rendered last)
    // Actually, in CSS absolute positioning, the last rendered element is on top.
    // So if we map `stack`, index 0 is at bottom, index N is at top.
    // So we want `images[0]` to be at `stack[stack.length - 1]`.
    // So we should reverse initally.
    const [stack, setStack] = useState(() => [...images].reverse());
    const [swipedCount, setSwipedCount] = useState(0);
    const [showInstruction, setShowInstruction] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const isAuthenticated = sessionStorage.getItem('isAuthenticated');
        if (isAuthenticated !== 'true') {
            router.push('/');
        }
    }, [router]);

    const handleSwipe = (direction: 'left' | 'right') => {
        if (showInstruction) setShowInstruction(false);
        setSwipedCount(c => c + 1);
        setStack(prev => prev.slice(0, -1));
    };

    // Auto dismiss instruction after 5 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowInstruction(false);
        }, 5000);
        return () => clearTimeout(timer);
    }, []);

    const resetStack = () => {
        setStack([...images].reverse());
        setSwipedCount(0);
    };

    return (
        <div className="min-h-screen bg-[#fff0f3] overflow-hidden flex flex-col items-center justify-center relative">
            <style jsx global>{`
                .perspective-1000 { perspective: 1000px; }
                .transform-style-3d { transform-style: preserve-3d; }
                .backface-hidden { backface-visibility: hidden; }
            `}</style>

            <FloatingHearts />
            <MusicPlayer />

            {/* Header / Title */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-12 z-20 text-center w-full px-4"
            >
                <Link href="/" className="inline-flex items-center text-rose-600 mb-4 hover:underline opacity-80 backdrop-blur-sm bg-white/30 px-3 py-1 rounded-full">
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
                </Link>
                <h1 className="text-3xl md:text-5xl font-bold text-rose-800 drop-shadow-sm font-serif">
                    Our Memories
                </h1>
                <p className="text-rose-500 mt-2 font-medium">Swipe to explore</p>
            </motion.div>

            {/* Card Stack Container */}
            <div className="relative w-full max-w-lg h-[60vh] md:h-[500px] flex items-center justify-center z-10 mt-10">
                <AnimatePresence>
                    {showInstruction && stack.length === images.length && <SwipeInstruction />}
                </AnimatePresence>

                <AnimatePresence>
                    {stack.map((img, index) => {
                        const offset = stack.length - 1 - index;
                        return (
                            <SwipeableCard
                                key={`${img.src}-${index}`} // Unique key for each instance
                                data={img}
                                offset={offset}
                                onSwipe={handleSwipe}
                            />
                        );
                    })}
                </AnimatePresence>

                {/* Empty State */}
                {stack.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center p-8 bg-white/80 backdrop-blur-md rounded-3xl shadow-xl border border-pink-200"
                    >
                        <h2 className="text-2xl font-bold text-rose-600 mb-2">That's all for now!</h2>
                        <p className="text-stone-600 mb-6">Every moment with you is precious.</p>
                        <button
                            onClick={resetStack}
                            className="flex items-center justify-center gap-2 bg-pink-500 text-white px-6 py-3 rounded-full hover:bg-pink-600 transition-colors shadow-lg shadow-pink-200 mx-auto font-medium"
                        >
                            <RefreshCw className="w-5 h-5" />
                            Replay Memories
                        </button>
                    </motion.div>
                )}
            </div>

            {/* Progress Indicator */}
            {stack.length > 0 && (
                <div className="absolute bottom-10 z-20 text-rose-400 font-medium tracking-widest text-sm bg-white/50 px-4 py-2 rounded-full backdrop-blur-sm">
                    {images.length - stack.length + 1} / {images.length}
                </div>
            )}

        </div>
    );
}
