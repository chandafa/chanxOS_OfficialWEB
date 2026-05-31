"use client";

import { motion } from "motion/react";
import { featureCards } from "@/lib/constants";

export default function FeatureCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {featureCards.map((feature, index) => {
        const Icon = feature.icon;
        return (
          <motion.article
            key={feature.title}
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="group min-h-72 rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl transition duration-500 hover:-translate-y-2 hover:bg-white/[0.075]"
          >
            <div className="mb-12 grid size-12 place-items-center rounded-2xl bg-white text-ink transition duration-500 group-hover:rotate-6 group-hover:scale-110">
              <Icon className="size-5" />
            </div>
            <h3 className="text-2xl font-black tracking-tight">{feature.title}</h3>
            <p className="mt-4 leading-relaxed text-white/48">{feature.desc}</p>
          </motion.article>
        );
      })}
    </div>
  );
}
