'use client'

import { motion } from "framer-motion"

interface CollectionProps {
  title?: string
  description?: string
  leftImage?: string
  leftImageUrl?: string
  leftImageTitle?: string
  leftImageDescription?: string
  rightImage?: string
  rightImageUrl?: string
  rightImageTitle?: string
  rightImageDescription?: string
}

export const Collection = ({
  title,
  description,
  leftImage,
  leftImageUrl = '/',
  leftImageTitle,
  leftImageDescription,
  rightImage,
  rightImageUrl = '/',
  rightImageTitle,
  rightImageDescription
}: CollectionProps) => {

  const lineVariants = {
    rest: { scaleX: 0 },
    hover: { scaleX: 1, transition: { duration: 0.6, ease: "easeOut" } }
  }

  const descVariants = {
    rest: { opacity: 0, height: 0, marginTop: 0 },
    hover: { opacity: 1, height: "auto", marginTop: 8, transition: { duration: 0.4, ease: "easeOut" } }
  }

  const imageHoverVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.06, transition: { duration: 0.9, ease: "easeOut" } }
  }

  const overlayVariants = {
    rest: { backgroundColor: "rgba(0,0,0,0.45)" },
    hover: { backgroundColor: "rgba(0,0,0,0.2)", transition: { duration: 0.5 } }
  }

  // Shared card content renderer
  const CardContent = ({
    image,
    imageTitle,
    imageDescription,
    imageUrl,
    delay = 0,
  }: {
    image?: string
    imageTitle?: string
    imageDescription?: string
    imageUrl?: string
    delay?: number
  }) => (
    <motion.a
      href={imageUrl}
      className="flex flex-1 w-full h-full relative rounded-xl bg-neutral-900 overflow-hidden block"
      initial="rest"
      whileHover="hover"
      animate="rest"
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      style={{ opacity: 0, y: 60 }}
      transition={{ duration: 0.9, ease: "easeOut", delay }}
    >
      {/* Overlay */}
      <motion.div variants={overlayVariants} className="absolute inset-0 z-10" />

      <motion.img
        src={image}
        alt={imageTitle}
        className="object-cover w-full h-full absolute inset-0"
        variants={imageHoverVariants}
        initial={{ scale: 1.12, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 1.2, ease: "easeOut", delay: delay + 0.1 }}
      />

      {/* Text overlay */}
      <div className="absolute inset-0 z-20 flex flex-col justify-end p-8">
        {/* Slide-up line on hover */}
        <motion.div
          variants={lineVariants}
          className="w-full h-[2px] bg-white/60 mb-4 origin-left"
        />

        {/* Title */}
        <motion.h2
          className="text-white font-[Story] text-3xl md:text-4xl mb-2"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut", delay: delay + 0.3 }}
        >
          {imageTitle}
        </motion.h2>

        {/* Description */}
        <motion.p
          variants={descVariants}
          className="text-white/90 text-base md:text-lg font-['Cormorant_Garamond',_serif] overflow-hidden"
        >
          {imageDescription}
        </motion.p>
      </div>
    </motion.a>
  )

  return (
    <div className="h-screen relative flex flex-col bg-black pt-12">
      <div className="flex flex-col h-full w-full">

        {/* Section heading */}
        <motion.div
          className="flex flex-col max-w-3xl justify-center items-center mx-auto mb-8 flex-none px-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-center text-white font-[Story] text-4xl mb-4">
            {title}
          </h1>
          <motion.p
            className="text-white/80 text-center text-lg font-light md:text-xl max-w-xl font-['Cormorant_Garamond',_serif]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          >
            {description}
          </motion.p>
        </motion.div>

        {/* Cards row */}
        <div className="flex flex-col md:flex-row items-center justify-center flex-1 w-full gap-6 px-4 pb-12 overflow-hidden">
          <CardContent
            image={leftImage}
            imageTitle={leftImageTitle}
            imageDescription={leftImageDescription}
            imageUrl={leftImageUrl}
            delay={0}
          />
          <CardContent
            image={rightImage}
            imageTitle={rightImageTitle}
            imageDescription={rightImageDescription}
            imageUrl={rightImageUrl}
            delay={0.2}
          />
        </div>
      </div>
    </div>
  )
}