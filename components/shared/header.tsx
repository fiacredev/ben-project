"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { BarChart } from "lucide-react";

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // NEW
  const [scrolled, setScrolled] = useState(false);

  const menuItems = [
    { label: "HOME", href: "#home" },
    { label: "ABOUT US", href: "#about" },
    { label: "SERVICES", href: "#services" },
    { label: "FQAs", href: "#fqas" },
    { label: "CONTACT", href: "#contact" },
  ];

  // ACTIVE SECTION
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 2;

      // HEADER STYLE CHANGE
      setScrolled(window.scrollY > 50);

      menuItems.forEach((item, index) => {
        const el = document.querySelector(item.href);

        if (!el) return;

        const rect = el.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const bottom = top + rect.height;

        if (scrollPos >= top && scrollPos <= bottom) {
          setActiveIndex(index);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 w-full z-[100] px-4 sm:px-6 lg:px-8 py-3 transition-all duration-300">
      <div
        className={`flex justify-between items-center rounded-xl px-3 py-3 sm:px-4 sm:py-3 md:px-6 md:py-4 relative transition-all duration-300 ${
          scrolled
            ? "bg-white/85 backdrop-blur-md border border-blue-100 shadow-lg"
            : "bg-transparent border border-transparent"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image
            src="/images/logo.png"
            alt="Logo"
            width={40}
            height={40}
            className="w-10 h-10 sm:w-15 sm:h-15 md:w-10 md:h-10"
          />

          {/* <div className="relative w-44 h-[38px]">
            <Image
              src="/images/logo.png"
              alt="Logo"
              fill
              className="object-contain"
            />
          </div> */}
        </div>

        {/* Hamburger */}
        <button
          className={`block lg:hidden p-2 transition-colors duration-300 ${
            scrolled ? "text-blue-600" : "text-white"
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                menuOpen
                  ? "M6 18L18 6M6 6l12 12"
                  : "M4 6h16M4 12h16M4 18h16"
              }
            />
          </svg>
        </button>

        {/* NAV */}
        <nav
          className={`
            ${menuOpen ? "block" : "hidden"}
            lg:block
            absolute lg:relative
            top-full lg:top-auto
            right-0 lg:right-auto
            w-fit max-w-[85%] lg:w-auto
            mt-2 lg:mt-0
            rounded-xl
            p-4 lg:p-1
            transition-all duration-300
            ${
              scrolled
                ? "bg-white lg:bg-transparent shadow-lg lg:shadow-none"
                : "bg-black/60 backdrop-blur-xl lg:bg-transparent"
            }
          `}
        >
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-6">
            {menuItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                onClick={() => {
                  setActiveIndex(index);
                  setMenuOpen(false);
                }}
                className={`transition-all duration-200 ${
                  activeIndex === index
                    ? "text-2xl font-semibold inline-block bg-gradient-to-r from-sky-500 via-blue-500 to-blue-600 bg-clip-text text-transparent"
                    : scrolled
                    ? "text-sm sm:text-base text-gray-700 hover:text-blue-600"
                    : "text-sm sm:text-base text-white hover:text-[#5ab4f0]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;