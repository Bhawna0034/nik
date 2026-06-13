import dynamic from "next/dynamic";
import { MountainScene } from "../_components/mountain-scene";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const FloatingHearts = dynamic(() => import("../_components/floating-hearts"), {
  ssr: false,
});

export default function Landing({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-sky-gradient flex items-center justify-center px-6">
      <FloatingHearts count={12} />
      <MountainScene />
      <div className="relative z-10 text-center max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block px-4 py-1.5 rounded-full bg-white backdrop-blur-sm text-[#D14753] font-hand text-lg md:text-xl mb-6 shadow-sm"
        >
          ✨ A little surprise from Banno
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-4xl md:text-6xl font-semibold text-foreground leading-tight"
        >
          Hey <span className="font-script text-[#D14753]">Nik</span>{" "}
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="inline-block"
          >
            ❤️
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-5 text-lg md:text-2xl font-hand text-[#81656A]"
        >
          ready for a little surprise from your{" "}
          <span className="text-[#D14753]">Banno</span>?
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-10"
        >
          <Button
            onClick={onStart}
            size="lg"
            className="rounded-full px-10 py-7 text-lg bg-[#EC7983] hover:bg-[#d74b57] text-primary-foreground shadow-soft hover:shadow-glow transition-all hover:scale-105"
          >
            Start the Journey →
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
