"use client";

import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";
import Card from "@/components/Card";
import Link from "next/link";

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const previews = [
  {
    href: "/about",
    emoji: "🌸",
    title: "About Me",
    description: "My journey through pharmacy, food science, and two rich cultures.",
  },
  {
    href: "/science",
    emoji: "🔬",
    title: "Work & Science",
    description: "Where pharmaceutical knowledge meets food science and nutrition.",
  },
  {
    href: "/sports",
    emoji: "🏃‍♀️",
    title: "Sports",
    description: "Running, cycling, fitness, and horse riding — movement is medicine.",
  },
  {
    href: "/gallery",
    emoji: "📸",
    title: "Gallery",
    description: "Moments from life, food, travel, and adventure.",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection
        title="Schabana Carolina Nawabi"
        subtitle="Pharmacist | Food Science | Culture & Health"
        ctaHref="/about"
        ctaText="Learn More About Me"
      />

      <motion.section
        className="max-w-4xl mx-auto px-6 py-16 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeIn}
      >
        <p className="text-lg leading-relaxed text-dark/80">
          I believe that science and culture are deeply intertwined. As a pharmacist with a
          passion for food science, I explore the intersection of health, nutrition, and the
          culinary traditions shaped by my German and Indian-Afghan heritage. My goal is to
          bridge cultures through the universal language of food and well-being.
        </p>
      </motion.section>

      <motion.section
        className="max-w-6xl mx-auto px-6 pb-20"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        variants={fadeIn}
      >
        <SectionHeading>Explore</SectionHeading>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {previews.map((item) => (
            <Link key={item.href} href={item.href} className="group">
              <Card className="h-full text-center transition-transform group-hover:scale-[1.03]">
                <span className="text-4xl block mb-4">{item.emoji}</span>
                <h3 className="font-heading text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-dark/70 text-sm">{item.description}</p>
              </Card>
            </Link>
          ))}
        </div>
      </motion.section>
    </>
  );
}
