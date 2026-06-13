import { useTypewriter } from "@/src/app/hooks";
import { motion } from "framer-motion";

interface FinalSectionProps {
  onRevealGift: () => void;
}
export default function FinalSection({ onRevealGift }: FinalSectionProps) {
  const { displayedText: mainMessage } = useTypewriter(
    "You mean the world to me.",
    40,
    300,
  );
  return (
    <section className="relative w-full py-24 px-6 bg-background">
      <div className="relative text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block px-4 py-1.5 rounded-full bg-white backdrop-blur-sm text-[#28581e] font-hand text-lg md:text-xl mb-6 shadow-sm"
        >
          🏔️ For the mountain boy
        </motion.div>
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-1 mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#D14753]">
            {mainMessage}
          </h3>
          <p className="text-base md:text-xl font-medium text-[#392226]">
            On your special day, I want you to know how much you inspire me.
            Happy birthday to the person who makes my world brighter
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center gap-4 my-12"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="text-primary text-3xl"
            >
              ❤️
            </motion.div>
          ))}
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="space-y-6"
        >
          <p className="text-muted-foreground text-sm md:text-lg">
            But wait, there&apos;s one more thing...
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRevealGift}
            className="px-8 py-4 bg-[#EC7983]  hover:bg-[#d74b57] text-primary-foreground rounded-full font-bold text-base md:text-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            Open Your Gift
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
