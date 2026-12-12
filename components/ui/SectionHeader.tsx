"use client";

import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

export default function SectionHeader({ title, children }: { title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <motion.header initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.4 }}>
      <div className="overflow-hidden pb-5">
        <motion.h2
          className="display-lg"
          variants={{ hidden: { x: -60, opacity: 0 }, shown: { x: 0, opacity: 1 } }}
          transition={{ duration: 0.8, ease }}
        >
          {title}
        </motion.h2>
      </div>
      <motion.div
        className="h-px origin-right bg-border"
        variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
        transition={{ duration: 1, ease }}
      />
      {children ? (
        <motion.div
          className="mt-8 flex max-w-xl flex-col items-start gap-5 text-base leading-relaxed text-text md:text-lg xl:ml-[17%]"
          variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          {children}
        </motion.div>
      ) : null}
    </motion.header>
  );
}
