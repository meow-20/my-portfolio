import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add blood glow effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 px-4 transition-all duration-500 ${
        scrolled
          ? "bg-black/90 backdrop-blur-md shadow-[0_4px_30px_rgba(139,0,0,0.6)]"
          : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between items-center py-4">
          {/* Logo with blood drip effect */}
          <div className="relative group">
            <a
              href="#home"
              className="text-3xl sm:text-4xl font-bloodvictim text-[#DC143C] drop-shadow-[0_0_15px_rgba(220,20,60,0.7)] transition-all duration-300 hover:drop-shadow-[0_0_25px_rgba(220,20,60,1)] hover:scale-105"
            >
              My Portfolio
            </a>
            {/* Animated blood drip under logo on hover */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-0 w-0.5 bg-gradient-to-b from-[#8B0000] to-transparent opacity-0 group-hover:h-6 group-hover:opacity-70 transition-all duration-500" />
          </div>

          {/* Desktop Menu with gothic styling */}
          <ul className="hidden text-lg font-Halloween md:flex md:items-center md:gap-8">
            <li className="relative group">
              <a
                href="#home"
                className="relative text-[#B22222] transition-colors duration-300 hover:text-[#DC143C] drop-shadow-[0_0_8px_rgba(178,34,34,0.5)]"
              >
                HOME
                {/* Blood underline on hover */}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-gradient-to-r from-[#8B0000] to-[#DC143C] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
            <li className="relative group">
              <a
                href="#about"
                className="relative text-[#B22222] transition-colors duration-300 hover:text-[#DC143C] drop-shadow-[0_0_8px_rgba(178,34,34,0.5)]"
              >
                ABOUT
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-gradient-to-r from-[#8B0000] to-[#DC143C] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
            <li className="relative group">
              <a
                href="#projects"
                className="relative text-[#B22222] transition-colors duration-300 hover:text-[#DC143C] drop-shadow-[0_0_8px_rgba(178,34,34,0.5)]"
              >
                PROJECTS
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-gradient-to-r from-[#8B0000] to-[#DC143C] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
            <li className="relative group">
              <a
                href="#contact"
                className="relative text-[#B22222] transition-colors duration-300 hover:text-[#DC143C] drop-shadow-[0_0_8px_rgba(178,34,34,0.5)]"
              >
                CONTACT
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-gradient-to-r from-[#8B0000] to-[#DC143C] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>

            {/* Gothic divider bat icon */}
            <li className="text-2xl text-[#8B0000] opacity-60 animate-pulse-slow">
              🦇
            </li>
          </ul>

          {/* Mobile Menu Toggle - Gothic cross style */}
          <div
            className="md:hidden flex flex-col cursor-pointer group relative z-50"
            onClick={() => setIsOpen(!isOpen)}
          >
            <div
              className="w-7 h-0.5 bg-[#DC143C] mb-1.5 transition-all duration-300 shadow-[0_0_5px_rgba(220,20,60,0.8)]"
              style={{
                transform: isOpen ? "rotate(45deg) translateY(8px)" : "rotate(0)",
              }}
            ></div>
            <div
              className={`w-7 h-0.5 bg-[#DC143C] mb-1.5 transition-all duration-300 shadow-[0_0_5px_rgba(220,20,60,0.8)] ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            ></div>
            <div
              className="w-7 h-0.5 bg-[#DC143C] transition-all duration-300 shadow-[0_0_5px_rgba(220,20,60,0.8)]"
              style={{
                transform: isOpen
                  ? "rotate(-45deg) translateY(-8px)"
                  : "rotate(0)",
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Blood-stained coffin dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="font-Halloween bg-gradient-to-b from-black/95 to-black/80 backdrop-blur-lg border-t-2 border-[#8B0000]/30 pb-4">
          <li className="border-b border-[#8B0000]/20">
            <a
              href="#home"
              className="block px-6 py-3 text-[#B22222] hover:text-[#DC143C] hover:bg-[#8B0000]/10 transition-all duration-300 hover:pl-8 drop-shadow-[0_0_8px_rgba(178,34,34,0.5)]"
              onClick={() => setIsOpen(false)}
            >
              <span className="inline-flex items-center gap-3">
                <span className="text-sm opacity-60">†</span>
                HOME
              </span>
            </a>
          </li>
          <li className="border-b border-[#8B0000]/20">
            <a
              href="#about"
              className="block px-6 py-3 text-[#B22222] hover:text-[#DC143C] hover:bg-[#8B0000]/10 transition-all duration-300 hover:pl-8 drop-shadow-[0_0_8px_rgba(178,34,34,0.5)]"
              onClick={() => setIsOpen(false)}
            >
              <span className="inline-flex items-center gap-3">
                <span className="text-sm opacity-60">†</span>
                ABOUT
              </span>
            </a>
          </li>
          <li className="border-b border-[#8B0000]/20">
            <a
              href="#projects"
              className="block px-6 py-3 text-[#B22222] hover:text-[#DC143C] hover:bg-[#8B0000]/10 transition-all duration-300 hover:pl-8 drop-shadow-[0_0_8px_rgba(178,34,34,0.5)]"
              onClick={() => setIsOpen(false)}
            >
              <span className="inline-flex items-center gap-3">
                <span className="text-sm opacity-60">†</span>
                PROJECTS
              </span>
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="block px-6 py-3 text-[#B22222] hover:text-[#DC143C] hover:bg-[#8B0000]/10 transition-all duration-300 hover:pl-8 drop-shadow-[0_0_8px_rgba(178,34,34,0.5)]"
              onClick={() => setIsOpen(false)}
            >
              <span className="inline-flex items-center gap-3">
                <span className="text-sm opacity-60">†</span>
                CONTACT
              </span>
            </a>
          </li>

          {/* Mobile bat decoration */}
          <li className="text-center pt-3 text-2xl opacity-50">
            🦇
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
