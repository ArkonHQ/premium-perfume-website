'use client'

import { ArrowRight } from "lucide-react"

 

interface AnnouncementBarProps {
  announcementTitle?: string
  announcementUrl?: string
}

export const AnnouncementBar = ({
  announcementTitle = 'New arrivals are now live',
  announcementUrl = '#',
}: AnnouncementBarProps) => {
  return (
    <section className="relative z-[60] w-full bg-black px-4 py-2.5 text-center shadow-md">
      <a
        href={announcementUrl}
        className="group relative z-10 inline-flex items-center justify-center gap-3 text-sm font-semibold text-white transition-all duration-300"
      >
        <span className="flex items-center rounded-full bg-white/20 px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-white shadow-sm backdrop-blur-md transition-all duration-300 group-hover:bg-white/30 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]">
          <span className="relative flex h-2 w-2 mr-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-white"></span>
          </span>
          New
        </span>
        <span className="tracking-wide drop-shadow-sm">{announcementTitle}</span>
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
          <ArrowRight className="h-4 w-4 drop-shadow-sm"/>
        </span>
      </a>
    </section>
  )
}