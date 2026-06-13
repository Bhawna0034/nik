"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
const MEMORIES = [
  {
    gradient: "from-soft-red/40 via-beige to-primary-glow/40",
    title: "Our First Meeting",
    date: "Murthal",
    src: "/assets/images/murthal.webp",
  },
  {
    gradient: "from-soft-red/40 via-beige to-primary-glow/40",
    title: "The Beginning of Us",
    date: "Roka Ceremony",
    src: "/assets/images/roka-1.jpeg",
  },
  {
    gradient: "from-mountain/30 via-beige to-soft-red/30",
    title: "The Day We Said Yes",
    date: "Roka Ceremony",
    src: "/assets/images/roka-2.jpeg",
  },
  {
    gradient: "from-mountain/30 via-beige to-soft-red/30",
    title: "Our First Selfie",
    date: "Beas Trip",
    src: "/assets/images/first-selfie.jpeg",
  },

  {
    gradient: "from-beige-deep via-beige to-soft-red/30",
    title: "Our First Date",
    date: "Nahan Diaries",
    src: "/assets/images/first-date.jpeg",
  },
  {
    title: "Pasta, Conversations & You",
    date: "Our First Date",
    src: "/assets/images/first-date-2.jpeg",
  },
];
export default function Gallery() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleMemories = MEMORIES.slice(startIndex, startIndex + 3);
  const handleNext = () => {
    if (startIndex < MEMORIES.length - 3) {
      setStartIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex((prev) => prev - 1);
    }
  };
  return (
    <section className="relative w-full py-24 px-6 bg-secondary/40">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="font-hand text-xl md:text-2xl text-[#d14753]">
            memories
          </p>
          <h2 className="text-2xl md:text-4xl font-semibold mt-2 text-[#392226]">
            moments I keep replaying
          </h2>
        </motion.div>
        <div className="md:hidden space-y-6">
          {MEMORIES.map((memory) => (
            <div
              key={memory.title}
              className="bg-white rounded-3xl p-4 shadow-xl"
            >
              <div className="relative h-72 overflow-hidden rounded-2xl">
                <Image
                  src={memory.src}
                  alt={memory.title}
                  fill
                  className="object-contain"
                />
              </div>

              <h3 className="mt-4 text-lg md:text-xl font-semibold text-center">
                {memory.title}
              </h3>

              <p className="text-center text-sm opacity-70 mt-1">
                {memory.date}
              </p>
            </div>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-6">
          <button
            onClick={handlePrev}
            disabled={startIndex === 0}
            className="h-12 w-12 rounded-full bg-white shadow-lg flex items-center justify-center disabled:opacity-30"
          >
            <ChevronLeft />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
            {visibleMemories.map((memory) => (
              <motion.div
                key={memory.title}
                layout
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl p-4 shadow-xl"
              >
                <div className="relative h-80 overflow-hidden rounded-2xl">
                  <Image
                    src={memory.src}
                    alt={memory.title}
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                </div>

                <h3 className="mt-4 text-xl font-semibold text-center">
                  {memory.title}
                </h3>

                <p className="text-center text-sm opacity-70 mt-1">
                  {memory.date}
                </p>
              </motion.div>
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={startIndex >= MEMORIES.length - 3}
            className="h-12 w-12 rounded-full bg-white shadow-lg flex items-center justify-center disabled:opacity-30"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
