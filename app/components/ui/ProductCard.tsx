import { motion } from "framer-motion";
import { EyeIcon, ShoppingCartIcon } from "lucide-react";
import { Link } from "react-router";

interface ProductCardProps {
  title: string;
  description: string;
  image: string;
  price: string;
  url: string;
}

export const ProductCard = ({
  title,
  description,
  image,
  url,
  price
}: ProductCardProps) => {

  const easing = [0.25, 0.1, 0.25, 1];

  const imageHoverVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.08, transition: { duration: 0.8, ease: easing } }
  }

  const overlayVariants = {
    rest: { background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%)" },
    hover: { background: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.1) 100%)", transition: { duration: 0.5, ease: easing } }
  }

  const contentVariants = {
    rest: { y: 10 },
    hover: { y: 0, transition: { duration: 0.5, ease: easing } }
  }

  const descVariants = {
    rest: { opacity: 0, height: 0, marginTop: 0 },
    hover: { opacity: 1, height: "auto", marginTop: 12, transition: { duration: 0.5, ease: easing } }
  }
  
  const lineVariants = {
    rest: { scaleX: 0, opacity: 0 },
    hover: { scaleX: 1, opacity: 1, transition: { duration: 0.6, ease: easing } }
  }

  return (
    <Link
      className="group flex flex-1 w-full h-full relative rounded-2xl bg-neutral-900 overflow-hidden block border border-white/5 hover:border-white/20 transition-colors duration-500 shadow-2xl"
      to={url}
    >
      <motion.div
        initial="rest"
        whileHover="hover"
        animate="rest"
        className="w-full h-full relative"
      >
        <motion.img
          src={image}
          alt={title}
          className="object-cover w-full h-full absolute inset-0"
          variants={imageHoverVariants}
          initial={{ scale: 1.15, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: easing }}
        />

        {/* Floating Action Icons */}
        <div className="absolute inset-0 z-30 pointer-events-none p-4">
          <motion.div 
            className="flex flex-col gap-3 items-end absolute right-4 top-4 pointer-events-auto"
            variants={{
              rest: { opacity: 0, x: 10 },
              hover: { opacity: 1, x: 0, transition: { duration: 0.4, ease: easing } }
            }}
          >
            <div className="bg-white hover:bg-gray-100 p-2.5 rounded-full text-black cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all hover:scale-110">
              <ShoppingCartIcon className="w-5 h-5" strokeWidth={2} />
            </div>
            <div className="bg-white hover:bg-gray-100 p-2.5 rounded-full text-black cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.15)] transition-all hover:scale-110">
              <EyeIcon className="w-5 h-5" strokeWidth={2} />
            </div>
          </motion.div>
        </div>

        {/* Gradient Overlay */}
        <motion.div variants={overlayVariants} className="absolute inset-0 z-10" />

        {/* Text overlay */}
        <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-8">
          
          <motion.div variants={contentVariants}>
            <div className="flex justify-between items-end gap-4">
              {/* Title */}
              <motion.h2
                className="text-white font-[Story] text-3xl md:text-4xl leading-tight"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: easing, delay: 0.2 }}
              >
                {title}
              </motion.h2>

              {/* Price */}
              <motion.span
                className="text-white/90 font-['Cormorant_Garamond',_serif] text-2xl md:text-3xl whitespace-nowrap"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: easing, delay: 0.3 }}
              >
                {price}
              </motion.span>
            </div>

            {/* Expanding Line */}
            <motion.div
              variants={lineVariants}
              className="w-full h-[1px] bg-white/40 mt-4 origin-left"
            />

            {/* Description */}
            <motion.p
              variants={descVariants}
              className="text-white/70 text-sm md:text-base font-light font-sans tracking-wide overflow-hidden leading-relaxed"
            >
              {description}
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
    </Link>
  )
}