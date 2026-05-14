"use client";

import { Button } from "@mui/material";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-[60px] bg-black mt-20">
      
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/footer-bg.jpg"
          alt="Footer Background"
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#071120]/70" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#071120]/80 via-[#071120]/60 to-[#0b2447]/70" />

      {/* Glow Effects */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500/10 blur-[140px] rounded-full" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side */}
          <div>
            <span className="inline-block bg-cyan-500 text-white text-sm px-4 py-2 rounded-md mb-6">
              <a href="#contact">Contact us today</a>
            </span>

            <h2 className="text-white font-extrabold leading-tight text-4xl sm:text-5xl md:text-6xl max-w-2xl">
              Benefit from support{" "}
              <span className="bg-white text-[#071120] px-4">
                personalized
              </span>
            </h2>

            <Button
              disableElevation
              disableRipple
              className="!mt-10 !bg-cyan-500 !text-white !font-bold !px-8 !py-4 !rounded-full hover:!bg-cyan-400"
            >
              <a href="#contact">Contact us</a>
            </Button>
          </div>

          {/* Right Side */}
          <div className="flex flex-col items-start lg:items-end justify-between h-full">
            
            {/* Company Logo */}
            <div className="mb-10 lg:mb-0">
              <h1 className="text-white text-6xl font-extrabold tracking-tight">
                Account Dynamics<span className="text-cyan-400">.</span>
              </h1>
            </div>

            {/* Footer Links */}
            <div className="flex flex-wrap gap-6 text-gray-300 text-sm">
              <a
                href="/legal"
                className="hover:text-cyan-400 transition-colors duration-300"
              >
                Legal notice
              </a>

              <a
                href="/privacy-policy"
                className="hover:text-cyan-400 transition-colors duration-300"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="mt-20 border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} Our Dynamics Company. All rights reserved.
          </p>

          <div className="flex gap-5">
            <a
              href="#"
              className="hover:text-cyan-400 transition-colors duration-300"
            >
              LinkedIn
            </a>

            <a
              href="#"
              className="hover:text-cyan-400 transition-colors duration-300"
            >
              Twitter
            </a>

            <a
              href="#"
              className="hover:text-cyan-400 transition-colors duration-300"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}