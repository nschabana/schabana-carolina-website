"use client";

import { motion } from "framer-motion";
import Button from "./Button";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function HeroSection({
  title,
  subtitle,
  ctaText,
  ctaHref,
}: HeroSectionProps) {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center bg-gradient-to-b from-warm-brown/90 via-dark/70 to-transparent">
      <motion.div
        className="mx-auto max-w-4xl px-6 text-center text-white"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="font-heading text-5xl leading-tight md:text-7xl">
          {title}
        </h1>
        <p className="mt-6 text-xl md:text-2xl">{subtitle}</p>

        {ctaText && (
          <div className="mt-8">
            <Button href={ctaHref}>{ctaText}</Button>
          </div>
        )}
      </motion.div>
    </section>
  );
}
