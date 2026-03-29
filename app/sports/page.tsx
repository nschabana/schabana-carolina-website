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

const sports = [
  {
    emoji: "🏃‍♀️",
    title: "Running",
    note: "There is nothing quite like a morning run to clear the mind. Running keeps me grounded and gives me the energy I need for long days in the pharmacy and lab.",
  },
  {
    emoji: "🚴‍♀️",
    title: "Cycling",
    note: "Whether it is a weekend ride through the countryside or a quick commute, cycling is my moving meditation. I love the freedom of exploring new routes.",
  },
  {
    emoji: "🏋️‍♀️",
    title: "Gym & Fitness",
    note: "Strength training is an essential part of my routine. It builds resilience — both physical and mental — and complements everything else I do.",
  },
  {
    emoji: "🐴",
    title: "Horse Riding",
    note: "Horse riding connects me to nature and teaches patience and trust. There is a unique calm that comes from working with such powerful, graceful animals.",
  },
];

export default function SportsPage() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <SectionHeading subtitle="Movement is medicine">
          Sports & Active Life
        </SectionHeading>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {sports.map((sport) => (
          <motion.div key={sport.title} variants={item}>
            <Card className="h-full">
              <span className="text-3xl block mb-3">{sport.emoji}</span>
              <h3 className="font-heading text-xl font-semibold mb-2">{sport.title}</h3>
              <p className="text-dark/70 text-sm leading-relaxed">{sport.note}</p>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Achievements placeholder */}
      <motion.div
        className="mt-20 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="inline-block bg-gold/10 border border-gold/30 rounded-2xl px-10 py-8">
          <h3 className="font-heading text-xl font-semibold mb-2">Achievements</h3>
          <p className="text-dark/60 text-sm">
            Personal records, races, and milestones — coming soon!
          </p>
        </div>
      </motion.div>
    </section>
  );
}
