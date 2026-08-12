'use client'

import { motion } from "framer-motion";
import { ProductCard } from "app/components/ui/ProductCard";

interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  price: string;
  url: string;
}

interface SpecialOfferSectionProps {
  title: string;
  description: string;
  products?: Product[];
}

export const SpecialOfferSection = ({
  title,
  description,
  products = []
}: SpecialOfferSectionProps) => {
  return (
    <div className="min-h-screen relative flex flex-col bg-black py-16">
      <div className="flex flex-col h-full w-full max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Section heading */}
        <motion.div
          className="flex flex-col max-w-3xl justify-center items-center mx-auto mb-12 flex-none"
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

        {/* Product Grid - Mapping through the array */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              className="h-[500px]"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
            >
              <ProductCard
                title={product.title}
                description={product.description}
                image={product.image}
                price={product.price}
                url={product.url}
              />
            </motion.div>
          ))}
        </div>
        
        {products.length === 0 && (
          <div className="text-white/50 text-center italic py-20 font-['Cormorant_Garamond',_serif]">
            No products available at the moment.
          </div>
        )}

      </div>
    </div>
  )
}