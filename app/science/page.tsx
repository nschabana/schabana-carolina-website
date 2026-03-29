"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import Card from "@/components/Card";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const expertiseAreas = [
  {
    emoji: "💊",
    title: "Pharmacy & Pharmaceutical Knowledge",
    description:
      "A strong foundation in pharmacology and patient care. I help translate complex pharmaceutical science into practical health guidance for everyday life.",
  },
  {
    emoji: "🧬",
    title: "Food Science & Nutrition",
    description:
      "Exploring the biochemistry of food — from macronutrients to bioactive compounds. Understanding what we eat at a molecular level drives better health decisions.",
  },
  {
    emoji: "💪",
    title: "Supplements & Health",
    description:
      "Navigating the world of dietary supplements with a scientific eye. Separating evidence-based benefits from marketing hype to support genuine well-being.",
  },
  {
    emoji: "🌍",
    title: "Cultural Food Science",
    description:
      "Investigating how traditional cuisines from German and Indian-Afghan heritage carry hidden nutritional wisdom. Ancient recipes often align with modern science.",
  },
];

export default function SciencePage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <SectionHeading subtitle="Where pharmacy meets food science and culture">
          Work & Science
        </SectionHeading>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {expertiseAreas.map((area) => (
          <motion.div key={area.title} variants={item}>
            <Card className="h-full">
              <span className="text-3xl block mb-3">{area.emoji}</span>
              <h3 className="font-heading text-xl font-semibold mb-2">{area.title}</h3>
              <p className="text-dark/70 text-sm leading-relaxed">{area.description}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Coming Soon section */}
      <motion.div
        className="mt-20 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="inline-block bg-gold/10 border border-gold/30 rounded-2xl px-10 py-8">
          <h3 className="font-heading text-xl font-semibold mb-2">Coming Soon</h3>
          <p className="text-dark/60 text-sm">
            Blog posts, research highlights, and deep dives into the science of food and
            health. Stay tuned!
          </p>
        </div>
      </motion.div>
    </section>
  );
}
