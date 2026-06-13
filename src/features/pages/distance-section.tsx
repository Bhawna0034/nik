import { motion } from "framer-motion";
import City from "../_components/city";

export default function DistanceSection() {
  return (
    <section className="relative w-full py-24 px-6 bg-background overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-hand text-xl md:text-2xl text-[#d14753]">
            across the map
          </p>
          <h2 className="text-2xl md:text-4xl font-semibold mt-2 text-[#392226]">
            long distance, short hearts
          </h2>
        </motion.div>

        <div className="relative bg-gradient-to-br from-[#f6f0e7] via-[#f9f6f1] to-[#fbf5f2] rounded-[2.5rem] p-8 md:p-14 shadow-card border border-[#ece7df]">
          {/* <div className="flex items-center gap-4 md:gap-8">
            <City name="Yamunanagar" person="Banno" sub="waiting & loving" />

            <div className="flex-1 relative h-20 flex items-center justify-center">
              <svg viewBox="0 0 300 80" className="w-full h-20">
                <motion.path
                  d="M 10 40 Q 150 0 290 40"
                  stroke="hsl(var(--soft-red))"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </svg>
              <motion.div
                initial={{ left: "0%" }}
                whileInView={{ left: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 2.4, ease: "easeInOut" }}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 text-2xl"
              >
                ❤️
              </motion.div>
            </div>

            <City name="Vishakhapatnam" person="Nik" sub="missed every day" />
          </div> */}
          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            <City name="Yamunanagar" person="Banno" sub="waiting & loving" />

            <div className="flex-1 relative h-20 flex items-center justify-center">
              <svg viewBox="0 0 300 80" className="w-full h-20">
                <motion.path
                  d="M 10 40 Q 150 0 290 40"
                  stroke="hsl(var(--soft-red))"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </svg>

              <motion.div
                initial={{ left: "0%" }}
                whileInView={{ left: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 2.4, ease: "easeInOut" }}
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 text-2xl"
              >
                ❤️
              </motion.div>
            </div>

            <City name="Vishakhapatnam" person="Nik" sub="missed every day" />
          </div>

          {/* Mobile */}
          <div className="md:hidden flex flex-col items-center">
            <City name="Yamunanagar" person="Banno" sub="waiting & loving" />

            <div className="relative h-40 w-12 my-4 flex justify-center">
              {/* Vertical dashed line */}
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 2 }}
                className="absolute top-0 w-[2px] border-l-2 border-dashed border-[#d14753]"
              />

              {/* Moving heart */}
              <motion.div
                initial={{ top: "0%" }}
                whileInView={{ top: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 2.4, ease: "easeInOut" }}
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl"
              >
                ❤️
              </motion.div>
            </div>

            <City name="Vishakhapatnam" person="Nik" sub="missed every day" />
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5 }}
            className="text-center font-hand text-xl md:text-3xl text-[#412b2e] mt-12"
          >
            No matter how far apart we are, you always feel close to my heart
          </motion.p>
        </div>
      </div>
    </section>
  );
}
