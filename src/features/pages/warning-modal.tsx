"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Heart, X } from "lucide-react";

interface WarningModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProceed: () => void;
}

export function WarningModal({
  isOpen,
  onClose,
  onProceed,
}: WarningModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", damping: 15 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-card rounded-2xl max-w-md w-full p-8 shadow-2xl relative"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            {/* Header */}
            <div className="flex flex-col items-center text-center mb-6">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-[#D14753] mb-4"
              >
                <Heart size={48} fill="currentColor" />
              </motion.div>
              <h2 className="text-2xl font-bold text-foreground">
                Are you ready?
              </h2>
            </div>

            {/* Content */}
            <div className="space-y-4 mb-8">
              <p className="text-[#392226] text-center">
                This gift is special and personal. Make sure you&apos;re ready
                to see something beautiful.
              </p>
              <p className="text-sm text-muted-foreground/70 text-center">
                Take your time and enjoy the moment.
              </p>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="px-4 py-3 rounded-lg border-2 border-muted text-black hover:border-muted-foreground transition-colors font-medium"
              >
                Wait
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onProceed}
                className="px-4 py-3 rounded-lg bg-[#cf656e]  hover:bg-[#a0333c] text-white transition-colors font-medium"
              >
                Yes, continue
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
