"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import Card from "@/components/Card";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const milestones = [
  {
    year: "2016",
    title: "Education",
    description:
      "Began studying pharmacy, laying the scientific foundation for a career at the intersection of health and nutrition.",
  },
  {
    year: "2021",
    title: "Pharmacy Career",
    description:
      "Graduated and started working as a pharmacist, helping patients understand medications, supplements, and holistic health.",
  },
  {
    year: "2023",
    title: "Food Science Journey",
    description:
      "Pursued a deeper passion for food science and nutrition, exploring how cultural cuisines impact health outcomes.",
  },
  {
    year: "2024",
    title: "Cultural Exploration",
    description:
      "Began sharing insights on bridging German and Indian-Afghan food traditions with modern nutritional science.",
  },
];

export default function AboutPage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <SectionHeading>About Me</SectionHeading>
      </motion.div>

      {/* Portrait placeholder */}
      <motion.div
        className="flex justify-center mt-10 mb-12"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <div className="w-56 h-56 rounded-full bg-warm-brown/20 flex items-center justify-center text-warm-brown font-heading text-lg">
          Photo Coming Soon
        </div>
      </motion.div>

      {/* Personal story */}
      <motion.div
        className="space-y-5 text-dark/80 leading-relaxed mb-16"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <p>
          My name is Schabana Carolina Nawabi, and I am a pharmacist with a deep-rooted
          passion for food science. Growing up between two rich cultures — German precision
          and the vibrant warmth of Indian-Afghan traditions — I learned early on that food
          is far more than sustenance. It is identity, medicine, and connection.
        </p>
        <p>
          My education in pharmacy gave me a rigorous scientific lens through which I
          examine health and nutrition. I am fascinated by the biochemistry of food, the
          science of supplements, and how traditional remedies from different cultures often
          hold keys to modern wellness.
        </p>
        <p>
          Through my work and personal exploration, I strive to bridge the gap between
          cultural food traditions and evidence-based nutritional science. I believe that
          understanding where we come from — the spices, the recipes, the rituals — is
          essential to understanding how we can live healthier, more connected lives.
        </p>
      </motion.div>

      {/* Timeline / Milestones */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <h3 className="font-heading text-2xl font-semibold mb-8 text-center">
          Milestones
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {milestones.map((m) => (
            <Card key={m.title} className="relative">
              <span className="text-gold font-heading text-sm font-bold tracking-wider">
                {m.year}
              </span>
              <h4 className="font-heading text-lg font-semibold mt-1 mb-2">{m.title}</h4>
              <p className="text-dark/70 text-sm">{m.description}</p>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Quote */}
      <motion.blockquote
        className="mt-16 border-l-4 border-gold pl-6 italic text-dark/70 text-lg max-w-2xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        &ldquo;Let food be thy medicine, and let culture be the recipe.&rdquo;
      </motion.blockquote>
    </section>
  );
}
