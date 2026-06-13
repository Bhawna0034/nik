import { motion } from "framer-motion";
import { Car, Heart, Sparkles, Trophy, UtensilsCrossed } from "lucide-react";

const NOTES = [
  {
    icon: UtensilsCrossed,
    text: "Rajma Chawal dates with you > every fancy dinner ❤️",
    tint: "from-[#f7e0de] to-[#f6eee5]",
  },
  {
    icon: Sparkles,
    text: "The best part of my day is hearing your voice ❤️",
    tint: "from-[#e4e6e0] to-[#f4efe5]",
  },
  {
    icon: Car,
    text: "Every long drive with you feels like peace 🤍",
    tint: "from-[#f5eadf] to-[#f7e1de]",
  },

  {
    icon: Heart,
    text: "It started as an arranged marriage… then you became my favorite person ✨",
    tint: "from-[#f7e0de] to-[#f6eee5]",
  },
];
export default function LoveNotes() {
  return (
    <section className="relative w-full py-24 px-6 bg-background">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-hand text-xl md:text-2xl text-[#D14753]">
            love notes
          </p>
          <h2 className="text-2xl md:text-4xl font-semibold mt-2 text-[#392226]">
            things I know about us
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-linear-to-b from-transparent via-[#f5d2d2] to-transparent hidden md:block" />

          <div className="space-y-8">
            {NOTES.map((note, i) => {
              const Icon = note.icon;
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: left ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.6 }}
                  className={`md:w-1/2 ${left ? "md:pr-8" : "md:ml-auto md:pl-8"}`}
                >
                  <div
                    className={`relative p-6 rounded-3xl bg-linear-to-br ${note.tint} shadow-card border border-white/60 backdrop-blur-sm hover:scale-[1.02] transition-transform`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 w-11 h-11 rounded-2xl bg-white/80 flex items-center justify-center text-[#d24754] shadow-soft">
                        <Icon className="w-5 h-5" />
                      </div>
                      <p className="font-hand text-lg md:text-2xl text-[#392226] leading-snug pt-1">
                        {note.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
