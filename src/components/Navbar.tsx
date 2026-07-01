"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <nav className={isScrolled ? "scrolled" : ""}>
        <div className="wrap">
          <a href="#" className="logo-mark" onClick={closeMobileMenu}>
            <Image
              src="/images/logo-wall.png"
              alt="Fhive Fitness Logo"
              width={60}
              height={30}
              priority
              className="object-contain bg-white p-[5px] px-[9px] rounded-[2px]"
            />
            <div className="logo">
              FHIVE<span>.</span>FITNESS
            </div>
          </a>

          {/* Desktop Navlinks */}
          <div className="navlinks">
            <a href="#about">About</a>
            <a href="#programs">Programs</a>
            <a href="#membership">Membership</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/fhivefitness/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid navcta hidden sm:inline-flex"
            >
              Join The Hive
            </a>

            {/* Mobile Hamburg Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex md:hidden text-white hover:text-green-500 transition-colors cursor-pointer p-2 z-[110]"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-0 bg-[#0a0b09]/98 z-[105] flex flex-col justify-center items-center gap-8 transition-all duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-6 text-center text-xl font-bold uppercase tracking-wider">
          <a href="#about" onClick={closeMobileMenu} className="hover:text-green-400 transition-colors">
            About
          </a>
          <a href="#programs" onClick={closeMobileMenu} className="hover:text-green-400 transition-colors">
            Programs
          </a>
          <a href="#membership" onClick={closeMobileMenu} className="hover:text-green-400 transition-colors">
            Membership
          </a>
          <a href="#reviews" onClick={closeMobileMenu} className="hover:text-green-400 transition-colors">
            Reviews
          </a>
          <a href="#contact" onClick={closeMobileMenu} className="hover:text-green-400 transition-colors">
            Contact
          </a>
          <a
            href="https://www.instagram.com/fhivefitness/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobileMenu}
            className="btn btn-solid mt-4 text-[14px]"
          >
            Join The Hive
          </a>
        </div>
      </div>
    </>
  );
}
