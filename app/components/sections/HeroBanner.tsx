"use client";

import { cn } from "app/lib/utils";


interface HeroBannerProps {
  title?: string;
  subTitle?: string;
  description?: string;
  image?: string;
  buttonText?: string;
  buttonLink?: string;
}

export const HeroBanner = ({ title, subTitle, description, image, buttonText, buttonLink = '/'}: HeroBannerProps) => {
  

  return (
    <section className={cn(
      'flex flex-col item-center justify-center h-screen px-4 py-24 text-center',
      image?" text-white":'text-gray-900'
    )}
      style={
        image
         ? {
          backgroundImage:`url(${image})`,
          backgroundSize:'cover',
          backgroundPosition:'center'
         }
         : undefined
      }>
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 p-4 max-w-4xl">
        {subTitle && <p className="text-white text-xl mb-4 tracking-wide uppercase">{subTitle}</p>}
        {title && <h1 className="text-white text-5xl md:text-7xl font-bold mb-6 leading-tight">{title}</h1>}
        {description && <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed">{description}</p>}
        {buttonLink && buttonText && (
          <a 
            href={buttonLink} 
            className="inline-block bg-white text-purple-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition duration-300 transform hover:scale-105"
          >
            {buttonText}
          </a>
        )}
      </div>
    </section>
  )
}