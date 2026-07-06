import React from "react";
import { experiences } from "../../constants"; // Import your data

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative py-24 px-[8vw] md:px-[7vw] lg:px-[16vw] font-sans bg-black overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-purple-700/10 rounded-full blur-[110px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-700/10 rounded-full blur-[120px]" />
      </div>

      {/* Section Title */}
      <div className="relative text-center mb-16 md:mb-20">
        <span className="text-purple-400 text-xs font-bold tracking-[0.3em] uppercase">
          Where I've Been
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-2">
          My <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">Experience</span>
        </h2>
        <p className="text-gray-400 mt-4 text-sm sm:text-base max-w-xl mx-auto">
          A collection of my work experience and the roles I have taken in various organizations
        </p>
      </div>

      {/* Experience List */}
      <div className="relative max-w-3xl mx-auto">
        {/* connecting line */}
        <div className="absolute left-6 sm:left-8 top-2 bottom-2 w-px bg-gradient-to-b from-purple-500/60 via-white/10 to-transparent" />

        <div className="space-y-10">
          {experiences.map((experience, index) => (
            <div key={experience.id} className="relative pl-16 sm:pl-20 group">
              {/* Ghost number */}
              <span className="pointer-events-none select-none absolute -top-6 left-10 sm:left-14 text-6xl sm:text-7xl font-black text-white/[0.04] leading-none">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Timeline node with logo */}
              <div className="absolute left-0 top-0 w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gray-900 border-2 border-purple-500 shadow-[0_0_20px_rgba(130,69,236,0.4)] flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                <img
                  src={experience.img}
                  alt={experience.company}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* pulse dot on the line */}
              <span className="absolute left-6 sm:left-8 top-0 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />

              {/* Content Card */}
              <div className="relative bg-gray-900/70 backdrop-blur-md border border-white/10 rounded-2xl px-5 sm:px-7 py-5 sm:py-6 shadow-xl transition-all duration-300 group-hover:border-purple-400/50 group-hover:shadow-[0_10px_35px_-10px_rgba(130,69,236,0.45)] group-hover:-translate-y-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white">{experience.role}</h3>
                    <h4 className="text-sm text-purple-400 font-medium">{experience.company}</h4>
                  </div>
                  <span className="text-xs sm:text-sm text-gray-500 whitespace-nowrap bg-white/5 border border-white/10 rounded-full px-3 py-1 w-fit">
                    {experience.date}
                  </span>
                </div>

                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                  {experience.desc}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {experience.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="text-xs sm:text-sm text-gray-300 bg-white/[0.04] border border-white/10 hover:border-purple-400/50 hover:text-white rounded-full px-3 py-1 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;