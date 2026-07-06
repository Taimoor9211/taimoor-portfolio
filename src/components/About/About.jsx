import React, { useState, useEffect } from 'react';
import { Github, Linkedin } from 'lucide-react';
import ProfileImage from '../../assets/profile3.png'; // Replace with your actual image path

// Simple typing effect component
const TypingEffect = ({ texts, speed = 100, eraseSpeed = 50, pause = 2000 }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentFullText = texts[currentTextIndex];
    let timeout;

    if (isTyping) {
      if (currentText.length < currentFullText.length) {
        timeout = setTimeout(() => {
          setCurrentText(currentFullText.slice(0, currentText.length + 1));
        }, speed);
      } else {
        timeout = setTimeout(() => setIsTyping(false), pause);
      }
    } else {
      if (currentText.length > 0) {
        timeout = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1));
        }, eraseSpeed);
      } else {
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        setIsTyping(true);
      }
    }

    return () => clearTimeout(timeout);
  }, [currentText, currentTextIndex, isTyping, texts, speed, eraseSpeed, pause]);

  return (
    <span>
      {currentText}
      <span className="animate-pulse text-purple-400">|</span>
    </span>
  );
};

// Simple tilt effect component
const TiltCard = ({ children, className = "" }) => {
  const [transform, setTransform] = useState('');

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 30;
    const rotateY = (centerX - x) / 30;

    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  return (
    <div
      className={`transition-transform duration-300 ease-out ${className}`}
      style={{ transform }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
};

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="about"
      className="min-h-screen bg-black font-sans relative overflow-hidden flex items-center justify-center py-16 px-4 sm:px-6 md:px-10 lg:px-16 xl:px-20"
    >
      {/* Animated background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[420px] h-[420px] bg-purple-700/25 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-10 right-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-[100px] animate-pulse"></div>
      </div>


      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Main Layout - Grid with 3 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Left Section - Top Left (3 columns) */}
          <div
            className={`lg:col-span-3 text-center lg:text-left transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
            }`}
          >
            <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-4 lg:p-6 border border-white/5">
              <p className="text-purple-400 font-semibold text-sm mb-1">Hello, I'm</p>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-[1.05]">
                Taimoor
              </h1>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-[1.05] bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent mb-3">
                Fayyaz
              </h2>

              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-xs mx-auto lg:mx-0 mb-4">
                I am a passionate full-stack developer with over{' '}
                <span className="text-purple-400 font-semibold">2 years of experience</span>{' '}
                in building scalable web applications.
              </p>

              <a
                href="https://drive.google.com/file/d/140KNZlNh2Fcb6hgMYjYa7H88IPNuQdNl/view"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold tracking-wide text-white rounded-full overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95"
                style={{
                  background: 'linear-gradient(135deg, #8245ec 0%, #a855f7 100%)',
                  boxShadow: '0 0 30px rgba(130, 69, 236, 0.35), 0 0 60px rgba(130, 69, 236, 0.15)',
                }}
              >
                <span className="relative z-10">DOWNLOAD CV</span>
                <svg className="relative z-10 w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>

              {/* Stats - Smaller */}
              <div className="mt-4 grid grid-cols-3 gap-3 max-w-xs mx-auto lg:mx-0">
                <div className="text-center lg:text-left">
                  <div className="text-lg font-bold text-purple-400">2+</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">Years Exp.</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-lg font-bold text-purple-400">20+</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">Projects</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-lg font-bold text-purple-400">&#8734;</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">Coffee</div>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Section - Large Image (6 columns) */}
<div
  className={`lg:col-span-6 flex justify-center transition-all duration-1000 ${
    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
  }`}
>
  <TiltCard className="relative">
    <div className="absolute inset-0 bg-gradient-to-b from-purple-600/30 via-indigo-600/20 to-transparent rounded-full blur-3xl scale-110"></div>
    <img
      src={ProfileImage}
      alt="Taimoor Fayyaz"
      className="relative w-56 sm:w-64 md:w-72 lg:w-[20rem] xl:w-[24rem] object-cover object-top mx-auto"
      style={{
        filter: 'brightness(1.05) contrast(1.05)',
        maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%), radial-gradient(ellipse at center, black 60%, transparent 85%)',
        maskComposite: 'intersect',
        WebkitMaskImage: 'linear-gradient(to bottom, black 80%, transparent 100%), radial-gradient(ellipse at center, black 60%, transparent 85%)',
        WebkitMaskComposite: 'source-in',
      }}
    />
  </TiltCard>
</div>

          {/* Right Section - Top Right (3 columns) */}
          <div
            className={`lg:col-span-3 text-center lg:text-right transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
            }`}
          >
            <div className="bg-black/40 backdrop-blur-sm rounded-2xl p-4 lg:p-6 border border-white/5">
              <div className="flex flex-col items-center lg:items-end">
                <div className="flex items-center justify-center lg:justify-end gap-1.5 mb-2">
                  <p className="text-purple-400 font-semibold text-xs uppercase tracking-widest">Creative</p>
                  <svg className="w-3 h-3 text-purple-400" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2l1 5-1 5-1-5 1-5zM4 10l4 2-4 2 4-2-4-2zM20 10l-4 2 4 2-4-2 4-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-purple-400 leading-tight">Frontend</p>
                  <p className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">Developer</p>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">&amp; UI Designer</p>
                <svg className="w-24 h-4 mx-auto lg:ml-auto text-purple-500 mt-1" viewBox="0 0 100 16" fill="none">
                  <path d="M2 12C20 4 40 2 60 8C75 12 90 6 98 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;