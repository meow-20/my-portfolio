import React from "react";
import ElectricBorder from "./ElectricBorder";

const projects = [
  {
    title: "3D Solar System Experience",
    description:
      "An interactive 3D solar system built with modern web technologies, showcasing smooth animations and immersive visuals.",
    link: "https://solar-system-bansari-panchal.netlify.app/",
    icon: "🌌",
    accent: "#4A0E4E",
  },
  {
    title: "Ray-Ban Product Showcase",
    description:
      "A stylish landing page inspired by Ray-Ban, focusing on smooth UI interactions, modern layout, and clean design.",
    link: "https://ray-ban-bansari-panchal.netlify.app/",
    icon: "🕶️",
    accent: "#8B0000",
  },
  {
    title: "Scroll-Based Video Animation",
    description:
      "An experimental project where video playback is controlled by scroll position, creating a cinematic storytelling experience.",
    link: "https://scrolling-video-black-cat.netlify.app/",
    icon: "🎬",
    accent: "#1a1a2e",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 px-4 overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {/* Blood fog */}
        <div className="absolute inset-0 bg-[radial-gradient(1000px_circle_at_20%_30%,rgba(139,0,0,0.25),transparent_60%)]" />
        
        {/* Dark vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.7)_100%)]" />
        
        {/* Animated blood veins */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-[#8B0000] to-transparent animate-pulse" />
          <div className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-[#DC143C] to-transparent animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
      </div>

      {/* More floating bats */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute top-[20%] right-[10%] text-3xl opacity-30 animate-float-bat-1">
          🦇
        </div>
        <div className="absolute top-[60%] left-[8%] text-4xl opacity-25 animate-float-bat-2">
          🦇
        </div>
        <div className="absolute top-[40%] right-[15%] text-2xl opacity-20 animate-float-bat-3">
          🦇
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Gothic ornate container */}
        <div className="relative border-2 border-[#8B0000]/30 bg-black/50 backdrop-blur-sm p-8 sm:p-12 lg:p-16 shadow-[0_0_80px_rgba(139,0,0,0.4)]">
          
          {/* Corner decorations - LARGER */}
          <div className="absolute -top-6 -left-6 w-20 h-20 opacity-70">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_12px_rgba(139,0,0,0.9)]">
              <path d="M 0 0 L 0 40 Q 0 20, 20 20 L 40 20 Q 20 20, 20 0 Z" fill="currentColor" />
              <circle cx="15" cy="15" r="3" fill="#DC143C" className="animate-pulse-slow" />
              <path d="M 0 0 L 18 0 M 0 0 L 0 18" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </div>
          <div className="absolute -top-6 -right-6 w-20 h-20 opacity-70 rotate-90">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_12px_rgba(139,0,0,0.9)]">
              <path d="M 0 0 L 0 40 Q 0 20, 20 20 L 40 20 Q 20 20, 20 0 Z" fill="currentColor" />
              <circle cx="15" cy="15" r="3" fill="#DC143C" className="animate-pulse-slow" />
              <path d="M 0 0 L 18 0 M 0 0 L 0 18" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </div>
          <div className="absolute -bottom-6 -left-6 w-20 h-20 opacity-70 -rotate-90">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_12px_rgba(139,0,0,0.9)]">
              <path d="M 0 0 L 0 40 Q 0 20, 20 20 L 40 20 Q 20 20, 20 0 Z" fill="currentColor" />
              <circle cx="15" cy="15" r="3" fill="#DC143C" className="animate-pulse-slow" />
              <path d="M 0 0 L 18 0 M 0 0 L 0 18" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </div>
          <div className="absolute -bottom-6 -right-6 w-20 h-20 opacity-70 rotate-180">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_12px_rgba(139,0,0,0.9)]">
              <path d="M 0 0 L 0 40 Q 0 20, 20 20 L 40 20 Q 20 20, 20 0 Z" fill="currentColor" />
              <circle cx="15" cy="15" r="3" fill="#DC143C" className="animate-pulse-slow" />
              <path d="M 0 0 L 18 0 M 0 0 L 0 18" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </div>

          {/* Inner glow - STRONGER */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,0,0,0.15),transparent_60%)] animate-pulse-slow pointer-events-none" />

         {/* Heading WITHOUT blood drip */}
         <h2 className="font-bloodvictim text-[clamp(2rem,5vw,3rem)] text-center text-[#DC143C] mb-6 tracking-wide drop-shadow-[0_0_20px_rgba(220,20,60,0.8)] [text-shadow:_3px_3px_10px_rgb(0_0_0_/_80%)]">
  My Projects
</h2>

          {/* Gothic divider with animated glow */}
          <div className="mx-auto mb-12 flex w-64 items-center justify-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8B0000] to-transparent animate-pulse" />
            <span className="text-2xl text-[#8B0000] animate-pulse-slow drop-shadow-[0_0_10px_rgba(139,0,0,0.8)]">⚰</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8B0000] to-transparent animate-pulse" />
          </div>

          {/* Subheading */}
          <div className="text-center mb-12">
            <h3 className="font-bloodvictim text-[clamp(1.4rem,3.8vw,2rem)] text-[#B22222] tracking-[0.3em] drop-shadow-[0_0_20px_rgba(178,34,34,0.8)] animate-blink-continuous">
              UNHOLY CREATIONS
            </h3>
          </div>

          {/* Projects Grid - SMALLER CARDS, Same Design */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
  {projects.map((project, index) => (
    <div
      key={index}
      className="group relative perspective-1000"
      style={{ 
        animationDelay: `${index * 0.2}s`,
      }}
    >
      {/* Triple-layer glowing aura */}
      <div className="absolute -inset-2 bg-gradient-to-r from-[#8B0000] via-[#DC143C] to-[#8B0000] rounded-2xl opacity-0 group-hover:opacity-60 blur-2xl transition-all duration-700 animate-pulse" />
      <div className="absolute -inset-3 bg-gradient-to-r from-[#DC143C] to-[#8B0000] rounded-2xl opacity-0 group-hover:opacity-30 blur-3xl transition-all duration-1000" />
      
      {/* Corner blood drops */}
      <div className="absolute -top-2 -left-2 w-4 h-4 bg-[#8B0000] rounded-full opacity-0 group-hover:opacity-80 blur-sm transition-all duration-500 animate-drip" />
      <div className="absolute -top-2 -right-2 w-3 h-3 bg-[#DC143C] rounded-full opacity-0 group-hover:opacity-70 blur-sm transition-all duration-700" />
      
      <ElectricBorder
        color="#8B0000"
        speed={2}
        chaos={0.3}
        thickness={3}
        className="relative flex flex-col justify-between h-full p-5 rounded-2xl bg-gradient-to-br from-black/95 via-[#0a0a0a]/90 to-black/85 backdrop-blur-lg transition-all duration-700 hover:scale-[1.08] hover:rotate-y-2 hover:shadow-[0_0_80px_rgba(139,0,0,1),inset_0_0_40px_rgba(220,20,60,0.2)] overflow-hidden border border-[#8B0000]/20"
        style={{
          clipPath: "polygon(10% 0%, 90% 0%, 100% 10%, 100% 90%, 90% 100%, 10% 100%, 0% 90%, 0% 10%)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Animated blood drips from multiple points */}
        <div className="absolute top-0 left-1/4 w-0.5 h-0 bg-gradient-to-b from-[#8B0000] to-transparent opacity-0 group-hover:h-16 group-hover:opacity-80 transition-all duration-1000" />
        <div className="absolute top-0 left-3/4 w-0.5 h-0 bg-gradient-to-b from-[#DC143C] to-transparent opacity-0 group-hover:h-12 group-hover:opacity-70 transition-all duration-1200" style={{ transitionDelay: '0.2s' }} />

        {/* Pulsing blood glow with particle effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,20,60,0.2),transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse-slow" />
        
        {/* Floating blood particles */}
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-[#DC143C] rounded-full opacity-0 group-hover:opacity-60 group-hover:animate-float-bat-1 blur-[1px]" />
        <div className="absolute top-3/4 right-1/4 w-1.5 h-1.5 bg-[#8B0000] rounded-full opacity-0 group-hover:opacity-50 group-hover:animate-float-bat-2 blur-[1px]" />

        {/* Multiple animated bats */}
        <div className="absolute top-2 right-2 text-xl opacity-0 group-hover:opacity-70 transition-all duration-500 group-hover:animate-float-bat-1">
          🦇
        </div>
        <div className="absolute top-3 left-2 text-lg opacity-0 group-hover:opacity-50 transition-all duration-700 group-hover:animate-float-bat-2" style={{ transitionDelay: '0.3s' }}>
          🦇
        </div>

        {/* Smaller glowing icon with 3D effect */}
        <div className="relative mb-4 flex justify-center transform-gpu group-hover:scale-110 group-hover:rotate-y-12 transition-all duration-700">
          <div className="relative">
            {/* Multi-layer glow */}
            <div className="absolute inset-0 bg-[#DC143C] blur-3xl opacity-0 group-hover:opacity-70 transition-all duration-700 scale-150" />
            <div className="absolute inset-0 bg-[#FF0000] blur-2xl opacity-0 group-hover:opacity-50 transition-all duration-500" />
            
            {/* Icon with shadow - SMALLER */}
            <span className="relative text-5xl filter drop-shadow-[0_0_25px_rgba(220,20,60,1)] group-hover:drop-shadow-[0_0_40px_rgba(255,0,0,1)] transition-all duration-700 inline-block group-hover:animate-pulse">
              {project.icon}
            </span>
            
            {/* Rotating ring around icon */}
            <div className="absolute inset-0 border-2 border-[#8B0000]/30 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-spin-slow transition-opacity duration-700" style={{ animationDuration: '8s' }} />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex-1 flex flex-col">
          {/* Project Number Badge - SMALLER */}
          <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-br from-[#8B0000] to-[#DC143C] flex items-center justify-center font-bloodvictim text-white text-base shadow-[0_0_20px_rgba(139,0,0,0.8)] group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">
            {index + 1}
          </div>

          {/* Project Title - SMALLER */}
          <h3 className="font-bloodvictim text-[clamp(1.1rem,2.8vw,1.4rem)] mb-3 text-center text-[#DC143C] drop-shadow-[0_0_20px_rgba(220,20,60,1)] [text-shadow:_2px_2px_8px_rgb(0_0_0_/_100%)] tracking-wide group-hover:text-[#FF2020] group-hover:tracking-wider transition-all duration-500 leading-tight">
            {project.title}
          </h3>

          {/* Animated ornate divider - SMALLER */}
          <div className="mb-4 flex items-center gap-2 relative">
            <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#8B0000] to-[#8B0000] opacity-60 group-hover:opacity-100 group-hover:via-[#DC143C] transition-all duration-500" />
            <span className="text-base text-[#8B0000] group-hover:text-[#DC143C] group-hover:scale-125 transition-all duration-500 drop-shadow-[0_0_10px_rgba(139,0,0,0.8)]">⚰</span>
            <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent via-[#8B0000] to-[#8B0000] opacity-60 group-hover:opacity-100 group-hover:via-[#DC143C] transition-all duration-500" />
          </div>

          {/* Project Description - SMALLER */}
          <p className="text-[clamp(0.85rem,2vw,0.95rem)] mb-5 leading-relaxed text-center text-[#B22222] drop-shadow-[0_0_10px_rgba(178,34,34,0.6)] group-hover:text-[#DC143C] group-hover:drop-shadow-[0_0_15px_rgba(220,20,60,0.8)] transition-all duration-500 flex-1">
            {project.description}
          </p>

          {/* Animated blood splatter decorations - SMALLER */}
          <div className="absolute bottom-20 left-2 w-3 h-3 bg-[#8B0000] rounded-full opacity-20 blur-sm group-hover:opacity-70 group-hover:scale-150 transition-all duration-700" />
          <div className="absolute bottom-24 right-3 w-2 h-2 bg-[#DC143C] rounded-full opacity-15 blur-sm group-hover:opacity-60 group-hover:scale-125 transition-all duration-800" />
          <div className="absolute bottom-22 left-6 w-1.5 h-1.5 bg-[#FF0000] rounded-full opacity-10 blur-[1px] group-hover:opacity-50 group-hover:scale-110 transition-all duration-600" />
        </div>

        {/* Smaller button */}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 inline-flex items-center justify-center px-6 py-2.5 border-2 border-[#8B0000] bg-gradient-to-r from-[#8B0000] via-[#DC143C] to-[#8B0000] bg-[length:200%_100%] text-white font-bold text-sm tracking-[0.15em] rounded-xl transition-all duration-700 hover:border-[#FF0000] hover:shadow-[0_0_40px_rgba(255,0,0,1),inset_0_0_30px_rgba(220,20,60,0.5),0_10px_40px_rgba(139,0,0,0.8)] hover:bg-[position:100%_0] hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-[#DC143C] group/btn overflow-hidden transform-gpu"
          style={{
            clipPath: "polygon(8% 0%, 92% 0%, 100% 25%, 100% 75%, 92% 100%, 8% 100%, 0% 75%, 0% 25%)",
          }}
        >
          {/* Triple shine effect */}
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FF0000]/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1200" style={{ transitionDelay: '0.2s' }} />
          
          {/* Pulsing blood particles in button */}
          <span className="absolute top-1/2 left-1/4 w-1 h-1 bg-white rounded-full opacity-0 group-hover/btn:opacity-100 group-hover/btn:animate-ping" />
          <span className="absolute top-1/3 right-1/3 w-1 h-1 bg-white rounded-full opacity-0 group-hover/btn:opacity-100 group-hover/btn:animate-ping" style={{ animationDelay: '0.3s' }} />
          
          <span className="relative mr-2 group-hover/btn:tracking-[0.2em] transition-all duration-500">OPEN CRYPT</span>
          <span className="relative text-lg transition-all duration-500 group-hover/btn:translate-x-3 group-hover/btn:scale-150 group-hover/btn:rotate-12">→</span>
        </a>
      </ElectricBorder>
    </div>
  ))}
</div>


          {/* Bottom accent with animation */}
          <div className="mt-16 text-center">
            <div className="inline-block px-8 py-3 border-2 border-[#8B0000]/40 bg-gradient-to-r from-black/60 via-black/80 to-black/60 rounded-full shadow-[0_0_30px_rgba(139,0,0,0.4)] hover:shadow-[0_0_50px_rgba(139,0,0,0.8)] transition-all duration-500">
              <span className="text-sm text-[#8B0000] tracking-[0.3em] font-light animate-pulse">
                † FORGED IN ETERNAL DARKNESS †
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
