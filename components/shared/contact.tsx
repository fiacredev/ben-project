"use client";

import AnimatedSection from "../ui/AnimatedSection";
import { Button, TextField } from "@mui/material";

const textFieldStyles = {
  "& .MuiInputLabel-root": {
    color: "#d1d5db",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#22d3ee",
  },
  "& .MuiOutlinedInput-root": {
    color: "white",
    "& fieldset": {
      borderColor: "rgba(255,255,255,0.2)",
    },
    "&:hover fieldset": {
      borderColor: "#22d3ee",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#22d3ee",
    },
  },
};

export default function ContactPage() {
  return (
    <AnimatedSection>
    <section
      id="contact"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center px-6 py-20"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/contact-bg.jpg"
          alt="Contact Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#071120]/70" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#071120]/90 via-[#071120]/75 to-[#0b2447]/70" />

      {/* Glow Effects */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500/20 blur-[140px] rounded-full" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl grid lg:grid-cols-2 gap-14 items-center">
        
        {/* Left Content */}
        <AnimatedSection>
          <p className="uppercase tracking-[0.35em] text-cyan-400 text-sm md:text-base mb-6 font-medium">
            Contact Us
          </p>

          <h1 className="text-white font-extrabold leading-tight text-4xl sm:text-5xl md:text-6xl mb-8">
            Let’s Build Your <br />
            <span className="text-cyan-400">
              Business Success Together
            </span>
          </h1>

          <p className="text-gray-300 text-lg leading-relaxed max-w-xl mb-10">
            Get in touch with our team for expert support in data analytics,
            accounting, business consultancy, and financial consultancy.
            We’re here to help your business grow smarter and faster.
          </p>

          <div className="space-y-5 text-gray-300">
            <div>
              <h3 className="text-white font-semibold text-lg mb-1">
                Email
              </h3>
              <p>info@yourcompany.com</p>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-1">
                Phone
              </h3>
              <p>+250 700 000 000</p>
            </div>

            <div>
              <h3 className="text-white font-semibold text-lg mb-1">
                Location
              </h3>
              <p>Kigali, Rwanda</p>
            </div>
          </div>
        </AnimatedSection>

        {/* Contact Form */}
        <AnimatedSection className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-8">
            Send Us a Message
          </h2>

          <form className="space-y-6">
            <TextField
              fullWidth
              label="Full Name"
              variant="outlined"
              sx={textFieldStyles}
            />

            <TextField
              fullWidth
              label="Email Address"
              variant="outlined"
              sx={textFieldStyles}
            />

            <TextField
              fullWidth
              label="Subject"
              variant="outlined"
              sx={textFieldStyles}
            />

            <TextField
              fullWidth
              multiline
              rows={5}
              label="Your Message"
              variant="outlined"
              sx={textFieldStyles}
            />

            <Button
              fullWidth
              disableElevation
              disableRipple
              className="!bg-cyan-400 !text-black !font-bold !py-4 !rounded-full hover:!bg-cyan-300"
            >
              Send Message
            </Button>
          </form>
        </AnimatedSection>
      </div>
    </section>
    </AnimatedSection>
  );
}