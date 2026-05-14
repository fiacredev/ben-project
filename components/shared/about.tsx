"use client";

import AnimatedSection from "../ui/AnimatedSection";

const team = [
  {
    name: "John Smith",
    role: "Data Analyst",
    img: "/images/six.webp",
  },
  {
    name: "Sarah Johnson",
    role: "Accountant",
    img: "/images/two.jpg",
  },
  {
    name: "Michael Brown",
    role: "Business Consultant",
    img: "/images/three.webp",
  },
  {
    name: "Emily Davis",
    role: "Financial Advisor",
    img: "/images/five.webp",
  },
];

export default function About() {
  return (
    <AnimatedSection>
    <section id="about" className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          
          {/* Left Content */}
          <div className="flex-1">
            <p className="text-blue-600 uppercase tracking-[0.3em] text-2xl mb-4 font-bold">
              About Us
            </p>

            <h2 className="text-4xl md:text-4xl font-bold text-gray-900 leading-tight mb-6">
              We Deliver Smart Solutions in <span className="text-blue-600">Data, Finance & Strategy</span>
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              We are a professional consultancy firm specializing in data analytics,
              accounting, and business strategy. Our mission is to help businesses
              make smarter decisions, improve efficiency, and drive sustainable growth.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed">
              With a team of experienced professionals, we combine analytical thinking
              with real-world business expertise to deliver measurable results.
            </p>
          </div>

          {/* Right Image */}
          <div className="flex-1 flex justify-center md:justify-end">
            <div className="relative w-full max-w-md">
              <img
                src="/images/team1.png"
                alt="Our Team"
                className="w-full h-[420px] object-cover rounded-2xl shadow-xl"
              />

              {/* Blue Accent */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-blue-500 rounded-2xl -z-10" />
            </div>
          </div>
        </div>

        {/* Team Cards */}
        <div className="mt-20">
          <h3 className="text-2xl font-semibold text-gray-900 mb-10 text-center">
            Meet Our Team
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-56 object-cover"
                />

                <div className="p-5 text-center">
                  <h4 className="text-lg font-semibold text-gray-900">
                    {member.name}
                  </h4>
                  <p className="text-blue-600 text-sm mt-1">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </AnimatedSection>
  );
}