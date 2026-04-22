"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react"; // Assume lucid-react is available or will be installed

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full px-6 py-4 md:px-12 flex justify-between items-center z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-sm border-b border-black/10 dark:border-white/10"
          : "bg-transparent"
      }`}
    >
      <Link href="#" className={`font-serif text-2xl font-bold tracking-wide transition-colors ${isScrolled ? "text-black dark:text-white" : "text-white"}`}>
        Portfolio
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-10">
        {["About", "Work", "Services", "Contact"].map((item) => (
          <Link
            key={item}
            href={`#${item.toLowerCase().split(" ")[0]}`}
            className={`font-medium text-sm relative group transition-colors ${
              isScrolled ? "text-black dark:text-white" : "text-white"
            }`}
          >
            {item}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-500 transition-all duration-300 group-hover:w-full"></span>
          </Link>
        ))}
      </div>

      {/* Mobile Menu Toggle */}
      <button
        className={`md:hidden p-2 transition-colors ${isScrolled ? "text-black dark:text-white" : "text-white"}`}
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-black/95 dark:bg-black/95 backdrop-blur-lg flex flex-col py-8 px-6 gap-6 md:hidden">
          {["About", "Work", "Services", "Contact"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase().split(" ")[0]}`}
              className="text-white text-lg font-medium border-b border-white/10 pb-4"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
