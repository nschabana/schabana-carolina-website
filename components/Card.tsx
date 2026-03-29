"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  title?: string;
  description?: string;
  icon?: string;
  href?: string;
  className?: string;
  children?: ReactNode;
}

export default function Card({ title, description, icon, href, className, children }: CardProps) {
  const content = (
    <motion.div
      className={`flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-md transition-shadow hover:shadow-lg ${className || ""}`}
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {children ? (
        children
      ) : (
        <>
          {icon && <span className="text-4xl">{icon}</span>}
          {title && <h3 className="mt-4 font-heading text-xl text-dark">{title}</h3>}
          {description && <p className="mt-2 text-dark/70">{description}</p>}
        </>
      )}
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {content}
      </Link>
    );
  }

  return content;
}
