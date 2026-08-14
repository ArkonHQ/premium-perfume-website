'use client'

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { DEFAULT_CATEGORIES } from "app/constants/categories";
import { CategoryCard } from "app/components/ui/CategoryCard";

export interface CategoryProps {
  offer?: string;
}

export const Category = ({
  offer = 'BLACK FRIDAY - UNLOCK 10% OFF'
}: CategoryProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);

  /*  Scroll-linked ticker  */
  const { scrollYProgress } = useScroll({
    target: tickerRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, { damping: 50, stiffness: 25, mass: 1.5 });
  const xTransform = useTransform(smoothProgress, [0, 1], ["-12%", "0%"]);

  /*  Scroll parallax for section background  */
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(sectionProgress, [0, 1], ["0%", "-8%"]);

  const repeatedOffers = Array(12).fill(offer);

  /*  Category metadata  */
  const categoryMeta = [
    { description: "Timeless masterpieces crafted for those who appreciate the extraordinary.", itemCount: "24 Fragrances" },
    { description: "Rich, smoky woods and precious oud resins from the heart of the Orient.", itemCount: "18 Fragrances" },
    { description: "A garden of petals — delicate roses, jasmine, and lily of the valley.", itemCount: "21 Fragrances" },
    { description: "Vibrant bursts of citrus and sea air for the free-spirited soul.", itemCount: "15 Fragrances" },
    { description: "Vibrant bursts of citrus and sea air for the free-spirited soul.", itemCount: "15 Fragrances" },
    { description: "Vibrant bursts of citrus and sea air for the free-spirited soul.", itemCount: "15 Fragrances" },
    { description: "Vibrant bursts of citrus and sea air for the free-spirited soul.", itemCount: "15 Fragrances" },

  ];

  /*  Header text variants  */
  const eyebrowVariants = {
    hidden: { opacity: 0, letterSpacing: "0.5em", y: 10 },
    visible: { opacity: 1, letterSpacing: "0.3em", y: 0, transition: { duration: 0.9, ease: "easeOut" } }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.15 } }
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut", delay: 0.35 } }
  };

  return (
    <section ref={sectionRef} className="relative bg-[#080808] flex flex-col overflow-hidden">

      {/*  Subtle grain texture overlay  */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.025]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")" }}
      />

      {/*  Ambient radial glow  */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] z-0 opacity-40"
        style={{
          background: "radial-gradient(ellipse at center, rgba(201,169,110,0.07) 0%, transparent 70%)",
        }}
      />

      {/* TICKER TAPE */}
      <div
        ref={tickerRef}
        className="relative w-full flex items-center overflow-hidden border-y border-white/8 py-4"
        style={{ background: "linear-gradient(90deg, #0e0c08, #110f09, #0e0c08)" }}
      >
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(90deg, #0e0c08, transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: "linear-gradient(-90deg, #0e0c08, transparent)" }} />

        <motion.div className="flex whitespace-nowrap items-center" style={{ x: xTransform }}>
          {repeatedOffers.map((text, i) => (
            <div key={i} className="flex items-center">
              <span
                className="text-[11px] font-semibold tracking-[0.35em] uppercase px-6 whitespace-nowrap"
                style={{ color: "#c9a96e", fontFamily: "'Inter', sans-serif" }}
              >
                {text}
              </span>
              <span className="text-[#c9a96e]/25 text-[8px] px-1">✦</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/*  CATEGORIES SECTION  */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-5 md:px-10 w-full pt-20 pb-28">

        {/*  Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">

          <div className="flex flex-col">
            {/* Eyebrow */}
            <motion.p
              variants={eyebrowVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="text-[10px] font-semibold tracking-[0.3em] uppercase mb-4"
              style={{ color: "#c9a96e", fontFamily: "'Inter', sans-serif" }}
            >
              Curated Collections
            </motion.p>

            {/* Main title */}
            <motion.h2
              variants={titleVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="text-white leading-none"
              style={{
                fontFamily: "'Story', serif",
                fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
                lineHeight: 0.95,
              }}
            >
              Shop by<br />
              <span
                className="inline-block"
                style={{
                  fontStyle: "italic",
                  background: "linear-gradient(135deg, #c9a96e 0%, #f0d08a 50%, #c9a96e 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Category
              </span>
            </motion.h2>
          </div>

          {/* subtitle */}
          <div className="flex flex-col md:items-end gap-4 md:max-w-xs">
            <motion.p
              variants={subtitleVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="text-white/40 text-sm leading-relaxed text-left md:text-right"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem", lineHeight: 1.65 }}
            >
              Every bottle tells a story. Discover the scent that speaks to your soul.
            </motion.p>

            {/* Animated rule */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
              className="w-full h-[1px] origin-right"
              style={{ background: "linear-gradient(90deg, transparent, #c9a96e40, transparent)" }}
            />

            {/* Collection count */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-[10px] tracking-[0.25em] uppercase font-medium"
              style={{ color: "#c9a96e70", fontFamily: "'Inter', sans-serif" }}
            >
              {DEFAULT_CATEGORIES.length} Collections
            </motion.p>
          </div>
        </div>

        {/*  ASYMMETRIC EDITORIAL GRID  */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5" style={{ gridTemplateRows: "auto auto" }}>

          {/*  Hero Card (col 1-7, row 1-2)  */}
          <div className="md:col-span-7 md:row-span-2 h-[500px] md:h-[720px]">
            {DEFAULT_CATEGORIES[0] && (
              <CategoryCard
                key={DEFAULT_CATEGORIES[0].id}
                id={DEFAULT_CATEGORIES[0].id}
                title={DEFAULT_CATEGORIES[0].title}
                image={DEFAULT_CATEGORIES[0].image}
                href={DEFAULT_CATEGORIES[0].href}
                index={0}
                description={categoryMeta[0].description}
                itemCount={categoryMeta[0].itemCount}
              />
            )}
          </div>

          {/* Card 2 */}
          <div className="md:col-span-5 md:row-span-1 h-[380px] md:h-full">
            {DEFAULT_CATEGORIES[1] && (
              <CategoryCard
                key={DEFAULT_CATEGORIES[1].id}
                id={DEFAULT_CATEGORIES[1].id}
                title={DEFAULT_CATEGORIES[1].title}
                image={DEFAULT_CATEGORIES[1].image}
                href={DEFAULT_CATEGORIES[1].href}
                index={1}
                description={categoryMeta[1].description}
                itemCount={categoryMeta[1].itemCount}
              />
            )}
          </div>

          {/*  Cards 3 & 4 side-by-side in right column row 2  */}
          <div className="md:col-span-5 md:row-span-1 grid grid-cols-2 gap-4 md:gap-5 h-[360px] md:h-full">
            {DEFAULT_CATEGORIES.slice(2, 4).map((cat, i) => (
              <CategoryCard
                key={cat.id}
                id={cat.id}
                title={cat.title}
                image={cat.image}
                href={cat.href}
                index={i + 2}
                description={categoryMeta[i + 2]?.description}
                itemCount={categoryMeta[i + 2]?.itemCount}
              />
            ))}
          </div>
        </div>

        {/* Remaining Categories */}
        {DEFAULT_CATEGORIES.length > 4 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 mt-4 md:mt-5 h-[auto] md:h-[380px]">
            {DEFAULT_CATEGORIES.slice(4).map((cat, i) => (
              <CategoryCard
                key={cat.id}
                id={cat.id}
                title={cat.title}
                image={cat.image}
                href={cat.href}
                index={i + 4}
                description={categoryMeta[i + 4]?.description}
                itemCount={categoryMeta[i + 4]?.itemCount}
              />
            ))}
          </div>
        )}

        {/*  Bottom CTA Row  */}
        <motion.div
          className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Left label */}
          <p
            className="text-white/30 text-[11px] tracking-[0.3em] uppercase"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Explore all {DEFAULT_CATEGORIES.length} collections
          </p>

          {/* View all CTA */}
          <motion.a
            href="/collections"
            className="group relative flex items-center gap-4 px-8 py-3.5 overflow-hidden"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
            style={{
              border: "1px solid rgba(201,169,110,0.35)",
              borderRadius: "2px",
            }}
          >
            {/* Button fill on hover */}
            <motion.div
              className="absolute inset-0 origin-left"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{ background: "linear-gradient(90deg, rgba(201,169,110,0.12), rgba(201,169,110,0.06))" }}
            />
            <span
              className="relative text-[11px] tracking-[0.3em] uppercase font-semibold text-[#c9a96e]"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              View All Collections
            </span>
            <svg
              className="relative w-4 h-4 text-[#c9a96e] translate-x-0 group-hover:translate-x-1 transition-transform duration-300"
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};