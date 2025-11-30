import React, { useEffect } from 'react';
import { useAppStore } from '../store/useAppStore';
import { motion, AnimatePresence } from 'framer-motion';

const TimerOverlay: React.FC = () => {
    const { isTimerRunning, timerRemaining, stopTimer, tickTimer } = useAppStore();

    useEffect(() => {
        let interval: number;
        if (isTimerRunning && timerRemaining > 0) {
            interval = setInterval(() => {
                tickTimer();
            }, 1000);
        } else if (timerRemaining === 0) {
            // Timer finished logic could go here (play sound etc)
        }
        return () => clearInterval(interval);
    }, [isTimerRunning, timerRemaining, tickTimer]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <AnimatePresence>
            {isTimerRunning && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-muji-bg w-72 h-72 rounded-3xl flex flex-col items-center justify-center shadow-2xl relative"
                    >
                        <div className="text-6xl font-bold text-muji-text font-mono tracking-wider mb-8">
                            {formatTime(timerRemaining)}
                        </div>

                        <button
                            onClick={stopTimer}
                            className="text-sm font-bold text-muji-text tracking-widest hover:opacity-70 transition-opacity"
                        >
                            STOP
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default TimerOverlay;
