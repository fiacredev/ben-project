"use client";

import {
  BarChart3,
  Calculator,
  Briefcase,
  TrendingUp,
  CheckCircle2,
  Users,
  Award,
  Headset,
} from "lucide-react";

import AnimatedSection from "../ui/AnimatedSection";

const services = [
  {
    title: "Data Analytics",
    description:
      "Transform raw data into actionable insights to improve decision-making and performance.",
    icon: BarChart3,
  },
  {
    title: "Accounting",
    description:
      "Accurate, compliant, and transparent accounting solutions for modern businesses.",
    icon: Calculator,
  },
  {
    title: "Business Consultancy",
    description:
      "Strategic guidance to scale operations and improve business efficiency.",
    icon: Briefcase,
  },
  {
    title: "Financial Consultancy",
    description:
      "Expert financial planning and advisory for long-term stability and growth.",
    icon: TrendingUp,
  },
];

export default function Services() {
  return (
    <AnimatedSection>
    <section id="services" className="relative w-full py-28 overflow-hidden bg-white">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/analysis1.jpg"
          className="w-full h-full object-cover h-[3020px]"
          alt="services"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Top curve */}
      <div className="absolute top-0 left-0 w-full h-24 bg-white rounded-b-[80px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-blue-400 uppercase tracking-[0.3em] text-lg mb-4 font-bold pt-5">
            Our Services
          </p>

          <h2 className="text-white text-4xl md:text-5xl font-bold">
            What We Offer
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="relative bg-white rounded-2xl p-6 shadow-lg border border-white/20 hover:-translate-y-2 transition-all duration-300 group overflow-hidden"
              >
                {/* top blue line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-blue-500" />

                {/* icon */}
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-50 text-blue-600 mb-5 group-hover:bg-blue-500 group-hover:text-white transition">
                  <Icon size={22} />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>

                {/* subtle hover glow */}
                <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition pointer-events-none" />
              </div>
            );
          })}

        </div>

        {/* 🔽 Trust Section */}
        <div className="mt-24 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl p-10 border border-white/30">

          <div className="grid md:grid-cols-2 gap-10">

            {/* left */}
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Why Clients Choose Us
              </h3>

              <p className="text-gray-600 mb-5 leading-relaxed">
                We combine analytics, accounting, and business strategy to help
                companies grow with clarity and confidence.
              </p>

              <div className="space-y-4">

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-blue-500 mt-1" size={20} />
                  <p className="text-gray-600 text-sm">
                    Data-driven decision making for better outcomes
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-blue-500 mt-1" size={20} />
                  <p className="text-gray-600 text-sm">
                    Professional financial and accounting accuracy
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="text-blue-500 mt-1" size={20} />
                  <p className="text-gray-600 text-sm">
                    Tailored business strategies for every client
                  </p>
                </div>

              </div>
            </div>

            {/* right stats */}
            <div className="grid grid-cols-2 gap-6">

              <div className="p-6 bg-blue-50 rounded-xl border border-blue-100 text-center">
                <Users className="text-blue-600 mx-auto mb-2" />
                <h4 className="text-2xl font-bold text-blue-600">100+</h4>
                <p className="text-gray-600 text-sm">Clients</p>
              </div>

              <div className="p-6 bg-blue-50 rounded-xl border border-blue-100 text-center">
                <Award className="text-blue-600 mx-auto mb-2" />
                <h4 className="text-2xl font-bold text-blue-600">5+</h4>
                <p className="text-gray-600 text-sm">Years</p>
              </div>

              <div className="p-6 bg-blue-50 rounded-xl border border-blue-100 text-center">
                <TrendingUp className="text-blue-600 mx-auto mb-2" />
                <h4 className="text-2xl font-bold text-blue-600">98%</h4>
                <p className="text-gray-600 text-sm">Success</p>
              </div>

              <div className="p-6 bg-blue-50 rounded-xl border border-blue-100 text-center">
                <Headset className="text-blue-600 mx-auto mb-2" />
                <h4 className="text-2xl font-bold text-blue-600">24/7</h4>
                <p className="text-gray-600 text-sm">Support</p>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
    </AnimatedSection>
  );
}