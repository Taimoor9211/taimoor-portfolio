import React, { useState } from "react";
import { SkillsInfo } from "../../constants";

const Skills = () => {
  const [activeTab, setActiveTab] = useState(0);
  const activeCategory = SkillsInfo[activeTab];

  return (
    <section
      id="skills"
      className="relative py-24 px-[8vw] md:px-[7vw] lg:px-[14vw] font-sans bg-black overflow-hidden"
    >
      {/* Soft floating blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-[110px] animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      {/* Section Title */}
      <div className="relative text-center mb-12 md:mb-14">
        <h2 className="text-3xl xs:text-4xl sm:text-5xl font-extrabold text-white mt-2">
          My <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">Skills</span>
        </h2>
        <p className="text-gray-400 mt-3 text-sm sm:text-base max-w-xl mx-auto px-2">
          A collection of my technical skills and expertise honed through various projects and experiences
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="relative flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-10 md:mb-12">
        {SkillsInfo.map((category, index) => (
          <button
            key={category.title}
            onClick={() => setActiveTab(index)}
            className={`px-5 sm:px-6 py-2.5 rounded-full text-sm sm:text-base font-semibold transition-all duration-300 border ${
              activeTab === index
                ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white border-transparent shadow-[0_0_25px_rgba(168,85,247,0.5)] scale-105"
                : "bg-white/[0.03] text-gray-400 border-white/10 hover:text-white hover:border-purple-400/40"
            }`}
          >
            {category.title}
          </button>
        ))}
      </div>

      {/* Active Category Skill Grid */}
      <div className="relative bg-white/[0.02] border border-white/10 rounded-[2rem] p-6 sm:p-8 md:p-10 backdrop-blur-sm">
        <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 sm:gap-5">
          {activeCategory.skills.map((skill, i) => (
            <div
              key={skill.name}
              className="group relative flex flex-col items-center justify-center gap-3 bg-[#0d0d14] border border-white/10 rounded-2xl py-5 px-3 transition-all duration-300 hover:-translate-y-2 hover:border-purple-400/50 hover:shadow-[0_10px_30px_-8px_rgba(168,85,247,0.45)]"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-white/[0.06] to-white/[0.02] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <img
                  src={skill.logo}
                  alt={`${skill.name} logo`}
                  className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
                />
              </div>
              <span className="text-xs sm:text-sm text-gray-300 group-hover:text-white font-medium text-center transition-colors duration-300">
                {skill.name}
              </span>

              {/* cute little sparkle on hover */}
              <span className="absolute -top-1.5 -right-1.5 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                💜
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Dot indicators for mobile-friendly context */}
      <div className="relative flex justify-center gap-2 mt-8">
        {SkillsInfo.map((category, index) => (
          <button
            key={category.title}
            onClick={() => setActiveTab(index)}
            aria-label={`Show ${category.title}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeTab === index ? "w-6 bg-purple-400" : "w-2 bg-white/20 hover:bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Skills;