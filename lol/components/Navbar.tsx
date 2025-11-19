import React from 'react';
import { Heart, Globe } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white/80 backdrop-blur-xl shadow-sm sticky top-0 z-40 border-b border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-14 md:h-16 items-center">
          <div className="flex items-center gap-2">
            <Globe className="text-lulu-teal" size={24} />
            <h1 className="text-xl md:text-3xl font-bold text-gray-800 font-great-vibes mt-1">
              Lolo <span className="text-lulu-pink">&</span> Loly
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-pink-100 to-rose-100 rounded-full text-lulu-pink font-semibold text-xs md:text-sm shadow-sm border border-pink-200">
              <Heart size={14} fill="currentColor" className="animate-pulse" />
              <span className="hidden xs:inline">Love Tour 2025</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;