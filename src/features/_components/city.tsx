import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function City({
  name,
  person,
  sub,
}: {
  name: string;
  person: string;
  sub: string;
}) {
  return (
    <div className="flex-1 text-center">
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="inline-flex w-16 h-16 rounded-full bg-[#f5dad8] border-2 border-[#ec7a84] items-center justify-center mb-3"
      >
        <MapPin className="w-7 h-7 text-[#d14753]" />
      </motion.div>
      <h3 className="text-xl md:text-2xl font-semibold text-[#392226]">
        {name}
      </h3>
      <p className="font-hand text-xl md:text-2xl text-[#d24c57] mt-1">
        {person}
      </p>
      <p className="text-sm text-[#b3a2a2] mt-1">{sub}</p>
    </div>
  );
}
