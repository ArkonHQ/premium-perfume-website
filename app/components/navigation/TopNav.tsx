"use client";

import { Search, UserRound, ShoppingCart } from "lucide-react";

export const TopNav = () => {

  return (
    <nav className="absolute left-0 w-full z-50 flex items-center justify-between border-b border-white/20 bg-white/10 px-8 backdrop-blur-lg shadow-sm transition-all duration-300">
      <img src="/logo-white.png" alt="Logo" width={80} height={80} />
      <ul className="flex items-center justify-between gap-4">
        <li>
          <a href="/" className="cursor-pointer text-white">
            Home
          </a>
        </li>
        <li>
          <a href="/collections" className="cursor-pointer text-white">
            Collections
          </a>
        </li>
        <li>
          <a href="/explore" className="cursor-pointer text-white">
            Explore
          </a>
        </li>
        <li>
          <a href="/stories" className="cursor-pointer text-white">
            Journal
          </a>
        </li>
        <li>
          <a href="/library" className="cursor-pointer text-white">
            Library
          </a>
        </li>
      </ul>

      <div className="flex items-center gap-4">
        <Search className="h-6 w-6 cursor-pointer text-white" />
        <UserRound className="h-6 w-6 cursor-pointer text-white" />
        <ShoppingCart className="h-6 w-6 cursor-pointer text-white" />
      </div>
    </nav>
  );
}
