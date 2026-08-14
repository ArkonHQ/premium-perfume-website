'use client'

import { cn } from "app/lib/utils";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart } from "lucide-react";

interface PreviewProduct {
  id: string;
  name: string;
  price: string;
  image: string;
  hoverImage?: string;
  dotPosition: { top: string; left: string };
}

interface PreviewProps {
  products?: PreviewProduct[];
  previewImage?: string;
  sectionTitle?: string;
  sectionSubtitle?: string;
}

const defaultProducts: PreviewProduct[] = [
  {
    id: "cartier",
    name: "Cartier Pour Femme",
    price: "$185.00",
    image: "/products/123411.png",
    hoverImage: "/products/123411-box.png",
    dotPosition: { top: "18%", left: "22%" },
  },
  {
    id: "bergame",
    name: "Bergame France",
    price: "$210.00",
    image: "/products/123412.png",
    hoverImage: "/products/123412-box.png",
    dotPosition: { top: "22%", left: "49%" },
  },
  {
    id: "lair",
    name: "L'Air de Lumière",
    price: "$165.00",
    image: "/products/12321.png",
    hoverImage: "/products/12321-box.png",
    dotPosition: { top: "14%", left: "76%" },
  },
];

export const Preview = ({
  products = defaultProducts,
  previewImage = "/preview.png",
  sectionTitle = "Discover the Collection",
  sectionSubtitle = "Hover to explore each fragrance",
}: PreviewProps) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section className="relative py-20 min-h-screen bg-black overflow-hidden">

      {/* Ambient background glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] rounded-full bg-amber-900/10 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[15%] w-[350px] h-[350px] rounded-full bg-amber-800/8 blur-[100px]" />
      </div>

      {/* Section header */}
      <motion.div
        className="relative z-10 flex flex-col items-center mb-16 px-4"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-center text-white font-[Story] text-4xl md:text-5xl mb-4">
          {sectionTitle}
        </h2>
        <p className="text-white/60 text-center text-lg md:text-xl max-w-xl font-['Cormorant_Garamond',_serif]">
          {sectionSubtitle}
        </p>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-stretch justify-center gap-0 px-6 md:px-12 lg:px-16 max-w-[1600px] mx-auto">

        {/* Left side - Preview image with dots */}
        <motion.div
          className="relative flex-shrink-0 w-full lg:w-[72%]"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <div className="relative">
            <img
              src={previewImage}
              alt="Perfume collection preview"
              className="w-full h-auto object-contain rounded-xl"
              draggable={false}
            />

            {/* Animated dots */}
            {products.map((product, index) => (
              <div
                key={product.id}
                className="absolute z-20 group"
                style={{
                  top: product.dotPosition.top,
                  left: product.dotPosition.left,
                  transform: "translate(-50%, -50%)",
                }}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              >
                {/* Outer ripple rings */}
                <span
                  className={cn(
                    "absolute inset-0 rounded-full border border-white/30",
                    "animate-[dotPing_2s_cubic-bezier(0,0,0.2,1)_infinite]",
                  )}
                  style={{
                    width: 40,
                    height: 40,
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    animationDelay: `${index * 0.3}s`,
                  }}
                />
                <span
                  className={cn(
                    "absolute rounded-full border border-white/15",
                    "animate-[dotPing_2s_cubic-bezier(0,0,0.2,1)_infinite]",
                  )}
                  style={{
                    width: 56,
                    height: 56,
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    animationDelay: `${index * 0.3 + 0.4}s`,
                  }}
                />

                {/* Inner glow */}
                <span
                  className={cn(
                    "absolute rounded-full transition-all duration-500",
                    activeIndex === index
                      ? "bg-amber-400/40 shadow-[0_0_20px_rgba(251,191,36,0.4)]"
                      : "bg-white/10"
                  )}
                  style={{
                    width: 28,
                    height: 28,
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                  }}
                />

                {/* Core dot */}
                <motion.button
                  className={cn(
                    "relative w-3.5 h-3.5 rounded-full cursor-pointer transition-all duration-300",
                    "shadow-[0_0_12px_rgba(255,255,255,0.3)]",
                    activeIndex === index
                      ? "bg-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.6)] scale-125"
                      : "bg-white/90 hover:bg-amber-300 hover:shadow-[0_0_16px_rgba(251,191,36,0.4)]"
                  )}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={`View ${product.name}`}
                />

                {/* Tooltip label */}
                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.span
                      className="absolute left-1/2 -bottom-8 -translate-x-1/2 whitespace-nowrap text-xs text-white/80 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      {product.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right side - Product detail card */}
        <motion.div
          className="relative w-full lg:w-[30%] min-h-[420px] flex items-center justify-center"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            {
              <motion.div
                key={products[activeIndex].id}
                className="w-full max-w-[340px] rounded-2xl overflow-hidden bg-gradient-to-b from-neutral-900 to-neutral-950 border border-white/[0.06] shadow-2xl shadow-black/50"
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                {/* Product image */}
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-neutral-800 group/image">
                  <motion.img
                    src={products[activeIndex].image}
                    alt={products[activeIndex].name}
                    className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out group-hover/image:opacity-0"
                    initial={{ scale: 1.08, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    draggable={false}
                  />
                  {products[activeIndex].hoverImage && (
                    <img
                      src={products[activeIndex].hoverImage}
                      alt={`${products[activeIndex].name} alternate view`}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 ease-in-out group-hover/image:opacity-100"
                      draggable={false}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Product info */}
                <div className="px-5 py-5 flex items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium text-base truncate tracking-wide">
                      {products[activeIndex].name}
                    </h3>
                    <p className="text-amber-400/90 text-sm font-semibold mt-1 font-['Cormorant_Garamond',_serif] tracking-wider">
                      {products[activeIndex].price}
                    </p>
                  </div>

                  {/* Cart icon button */}
                  <motion.button
                    className="flex-shrink-0 w-10 h-10 rounded-full bg-white/[0.07] border border-white/10 flex items-center justify-center text-white/70 hover:bg-amber-400/20 hover:border-amber-400/30 hover:text-amber-400 transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Add ${products[activeIndex].name} to cart`}
                  >
                    <ShoppingCart size={18} />
                  </motion.button>
                </div>
              </motion.div>
            }
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Keyframe animation styles */}
      <style>
        {`
          @keyframes dotPing {
            0% {
              transform: translate(-50%, -50%) scale(1);
              opacity: 0.6;
            }
            75%, 100% {
              transform: translate(-50%, -50%) scale(1.8);
              opacity: 0;
            }
          }
        `}
      </style>
    </section>
  );
};