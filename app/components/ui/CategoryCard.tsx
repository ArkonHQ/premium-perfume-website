'use client'

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export interface CategoryCardProps {
  id: number;
  title: string;
  image: string;
  href: string;
  index: number;
  description?: string;
  itemCount?: string;
}

export const CategoryCard = ({ title, image, href, index, description, itemCount }: CategoryCardProps) => {
  const cardRef = useRef<HTMLAnchorElement>(null);

  // Mouse-tracked tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Stagger entrance
  const entranceVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { duration: 0.9, delay: index * 0.13, ease: [0.25, 0.46, 0.45, 0.94] as [number,number,number,number] }
    }
  };

  const formattedIndex = String(index + 1).padStart(2, "0");

  return (
    <motion.a
      ref={cardRef}
      href={href}
      variants={entranceVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="group relative overflow-hidden rounded-xl cursor-pointer block h-full min-h-[300px]"
      aria-label={`Shop ${title}`}
    >
      {/* ── Background Image with parallax scale ── */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url(${image})` }}
        whileHover={{ scale: 1.12 }}
        transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      />

      {/* ── gradient - subtle at rest, deep on hover ── */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 transition-opacity duration-700 group-hover:opacity-100" />
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

      {/* ── Gold shimmer line (top) ── */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] origin-left"
        style={{ background: "linear-gradient(90deg, #c9a96e, #f0d08a, #c9a96e)" }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: index * 0.13 + 0.5, ease: "easeOut" }}
      />

      {/* ── Number badge ── */}
      <div className="absolute top-5 left-5 z-20 flex items-center gap-2">
        <span
          className="text-[11px] font-semibold tracking-[0.25em] text-white/40 group-hover:text-[#c9a96e] transition-colors duration-500"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {formattedIndex}
        </span>
        <span className="w-6 h-[1px] bg-white/20 group-hover:bg-[#c9a96e]/60 transition-colors duration-500" />
      </div>

      {/* ── Hover glow vignette ── */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{ boxShadow: "inset 0 0 80px 20px rgba(201,169,110,0.08)" }}
      />

      {/* ── Content ── */}
      <div className="absolute inset-0 p-7 flex flex-col justify-end z-10">

        {/* Item count pill */}
        {itemCount && (
          <motion.div
            className="mb-3 self-start"
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.13 + 0.3 }}
          >
            <span
              className="text-[10px] tracking-[0.3em] uppercase font-medium px-3 py-1 rounded-full border border-white/20 text-white/50 md:group-hover:border-[#c9a96e]/40 md:group-hover:text-[#c9a96e]/80 transition-all duration-500 backdrop-blur-sm"
            >
              {itemCount}
            </span>
          </motion.div>
        )}

        {/* Title */}
        <h3
          className="text-white text-2xl md:text-3xl mb-1 translate-y-0 md:translate-y-3 md:group-hover:translate-y-0 transition-transform duration-500"
          style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", letterSpacing: "0.02em", lineHeight: 1.1 }}
        >
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p
            className="text-white/60 text-sm font-light max-h-20 mt-2 md:max-h-0 md:text-white/0 md:mt-0 overflow-hidden md:group-hover:text-white/60 md:group-hover:max-h-20 md:group-hover:mt-2 transition-all duration-500"
            style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "0.02em" }}
          >
            {description}
          </p>
        )}

        {/* Divider line */}
        <motion.div
          className="w-full md:w-0 md:group-hover:w-full h-[1px] bg-white/20 my-4 transition-all duration-700 ease-out"
        />

        {/* CTA */}
        <div className="flex items-center gap-3 opacity-100 translate-y-0 md:opacity-0 md:translate-y-3 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-500 delay-75">
          <span
            className="text-[11px] tracking-[0.3em] uppercase font-semibold text-[#c9a96e]"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Explore
          </span>
          <div className="flex-1 h-[1px] bg-[#c9a96e]/40 max-w-[48px]" />
          <svg
            className="w-4 h-4 text-[#c9a96e] translate-x-0 md:group-hover:translate-x-1 transition-transform duration-300"
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </motion.a>
  );
};
