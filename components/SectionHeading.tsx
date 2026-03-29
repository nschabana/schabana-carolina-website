import { ReactNode } from "react";

interface SectionHeadingProps {
  title?: string;
  subtitle?: string;
  children?: ReactNode;
}

export default function SectionHeading({ title, subtitle, children }: SectionHeadingProps) {
  return (
    <div className="text-center">
      <h2 className="font-heading text-3xl text-dark md:text-4xl">{children || title}</h2>
      <div className="mx-auto mt-4 h-1 w-16 bg-gold" />
      {subtitle && (
        <p className="mt-4 text-warm-brown">{subtitle}</p>
      )}
    </div>
  );
}
