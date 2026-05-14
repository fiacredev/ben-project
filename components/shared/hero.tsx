"use client";


import AnimatedSection from "../ui/AnimatedSection";
import { Button } from "@mui/material";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/cal.jpg"
          alt="Business Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#071120]/40" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#071120]/90 via-[#071120]/70 to-[#0b2447]/60" />

      {/* Glow Effects */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-400/20 blur-[140px] rounded-full" />

      {/* Hero Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-6">
        <AnimatedSection className="max-w-4xl text-center">
          <p className="uppercase tracking-[0.35em] text-cyan-400 text-sm md:text-base mb-6 font-medium">
            Data Analytics • Accounting • Business Consultancy
          </p>

          <h1 className="text-white font-extrabold leading-tight text-2xl sm:text-3xl md:text-7xl lg:text-6xl mb-8">
            Transform Your <br />
            <span className="text-cyan-400">
              Business With Smart Insights
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-10">
            We help businesses grow through powerful data analytics,
            professional accounting solutions, and strategic business
            consultancy designed to improve performance and drive success.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <Button
            disableElevation
            disableRipple
            className="!bg-white !text-black !font-bold px-8 py-6 rounded-full hover:!bg-gray-100"
            >
            <a href="#contact">Get Started</a>
            </Button>

            <Button
            disableElevation
            disableRipple
            className="!bg-white !text-black !font-bold px-8 py-6 rounded-full hover:!bg-gray-100"
            >
            <a href="#services">Our Services</a>
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}