"use client";

import { triggerMultipleConfetti } from "@/src/lib/confetti";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";

interface GiftRevealProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GiftReveal({ isOpen, onClose }: GiftRevealProps) {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpenGift = () => {
    setIsOpened(true);
    // Trigger confetti
    setTimeout(() => {
      triggerMultipleConfetti();
    }, 500);
  };
  const handleClose = () => {
    setIsOpened(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={handleClose}
      className="fixed inset-0 bg-black/60 backdrop-blur-md z-40 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 10 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-2xl w-full"
      >
        {!isOpened ? (
          // Closed gift box
          <motion.div
            onClick={handleOpenGift}
            className="cursor-pointer"
            whileHover={{ scale: 1.05 }}
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative"
            >
              {/* Gift box 3D effect */}
              <div className="relative w-48 h-48 md:w-72 md:h-72 mx-auto">
                {/* Box */}
                <motion.div
                  className="absolute inset-0 bg-[#d14753] from-primary to-primary/80 rounded-lg shadow-2xl flex items-center justify-center transform perspective"
                  style={{
                    perspective: "1000px",
                  }}
                >
                  {/* Ribbon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="absolute h-full w-8 bg-accent/40" />
                    <div className="absolute h-8 w-full bg-accent/40" />
                  </div>

                  {/* Bow */}
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-accent text-6xl"
                  >
                    🎀
                  </motion.div>

                  {/* Text */}
                  <div className="text-center text-white z-10">
                    <p className="text-2xl md:text-4xl font-bold mb-2">🎁</p>
                    <p className="text-sm md:text-lg font-semibold">
                      Click to open
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          // Opened gift - message
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-white dark:bg-card rounded-2xl p-8 md:p-12 shadow-2xl text-center max-w-2xl mx-auto"
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors z-10"
              aria-label="Close gift"
            >
              <X size={24} />
            </button>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mb-6"
            >
              <span className="text-6xl md:text-8xl">💝</span>
            </motion.div>

            <h2 className="text-3xl md:text-5xl font-bold text-[#d14753] mb-6 text-balance">
              I Love You
            </h2>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-balance leading-relaxed">
              Thank you for being the most wonderful person in my life. Every
              day with you is a gift I&apos;m grateful for.
              <br />
              <br />
              Happy Birthday! 🎉
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-4"
            >
              <p className="text-sm md:text-base text-muted-foreground/70 italic">
                Here&apos;s to celebrating you, today and every day.
              </p>
              <div className="flex justify-center gap-2">
                {["💕", "✨", "🎂", "🌹", "💕"].map((emoji, i) => (
                  <motion.span
                    key={i}
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      duration: 1.5,
                      delay: i * 0.1,
                      repeat: Infinity,
                    }}
                    className="text-2xl md:text-3xl"
                  >
                    {emoji}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
