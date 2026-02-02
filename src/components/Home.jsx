import React, { useEffect, useRef, useState } from "react";
import LightRays from "./LightRays";
import SplitText from "./SplitText";

const Home = () => {
  const sectionRef = useRef(null);
  const [animateKey, setAnimateKey] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
          setAnimateKey((prev) => prev + 1);
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-svh w-full overflow-hidden bg-[#0a0a0a]">
      {/* Red-tinted LightRays for blood moon effect */}
      <LightRays
        raysOrigin="top-center"
        raysColor="#8B0000"
        raysSpeed={0.6}
        lightSpread={0.8}
        rayLength={3}
        pulsating={true}
        fadeDistance={0.9}
        saturation={1.2}
        followMouse
        mouseInfluence={0.12}
        noiseAmount={0.05}
        distortion={0.2}
      />

      {/* Vampire atmosphere layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {/* Deep crimson blood fog */}
        <div className="absolute inset-0 bg-[radial-gradient(1200px_circle_at_50%_-10%,rgba(139,0,0,0.35),transparent_45%),radial-gradient(1000px_circle_at_20%_80%,rgba(80,0,0,0.25),transparent_60%)]" />
        
        {/* Heavy black vignette for coffin feel */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(0,0,0,0.85)_100%)]" />
        
        {/* Animated blood drip overlay */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#8B0000]/20 to-transparent opacity-60 animate-blood-drip" />
      </div>

      {/* Floating animated bats scattered everywhere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5]">
        {/* Top section bats */}
        <div className="absolute top-[8%] left-[5%] text-4xl opacity-40 animate-float-bat-1">
          🦇
        </div>
        <div className="absolute top-[12%] left-[25%] text-3xl opacity-35 animate-float-bat-4">
          🦇
        </div>
        <div className="absolute top-[15%] right-[8%] text-5xl opacity-30 animate-float-bat-2">
          🦇
        </div>
        <div className="absolute top-[20%] right-[30%] text-3xl opacity-25 animate-float-bat-5">
          🦇
        </div>
        
        {/* Middle section bats */}
        <div className="absolute top-[40%] left-[12%] text-4xl opacity-35 animate-float-bat-6">
          🦇
        </div>
        <div className="absolute top-[45%] right-[18%] text-5xl opacity-30 animate-float-bat-3">
          🦇
        </div>
        <div className="absolute top-[50%] left-[70%] text-3xl opacity-28 animate-float-bat-7">
          🦇
        </div>
        
        {/* Bottom section bats */}
        <div className="absolute top-[65%] left-[15%] text-5xl opacity-25 animate-float-bat-3">
          🦇
        </div>
        <div className="absolute top-[70%] right-[25%] text-4xl opacity-32 animate-float-bat-8">
          🦇
        </div>
        <div className="absolute top-[75%] left-[40%] text-3xl opacity-28 animate-float-bat-1">
          🦇
        </div>
        <div className="absolute top-[80%] right-[10%] text-4xl opacity-35 animate-float-bat-2">
          🦇
        </div>
        <div className="absolute top-[85%] left-[60%] text-5xl opacity-30 animate-float-bat-4">
          🦇
        </div>
      </div>

      <section
        ref={sectionRef}
        id="home"
        className="absolute inset-0 z-10 flex items-center justify-center px-4 sm:px-6 lg:px-8"
      >
        {/* Gothic ornate frame container */}
        <div className="relative w-full max-w-5xl">
          {/* TOP LEFT - Gothic ornate corner */}
          <div className="absolute -top-6 -left-6 w-20 h-20 opacity-70">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_10px_rgba(139,0,0,0.8)]">
              <path d="M 0 0 L 0 40 Q 0 20, 20 20 L 40 20 Q 20 20, 20 0 Z" fill="currentColor" />
              <circle cx="15" cy="15" r="3" fill="#DC143C" className="animate-pulse-slow" />
              <path d="M 0 0 L 15 0 M 0 0 L 0 15" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          {/* TOP RIGHT - Gothic ornate corner */}
          <div className="absolute -top-6 -right-6 w-20 h-20 opacity-70 rotate-90">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_10px_rgba(139,0,0,0.8)]">
              <path d="M 0 0 L 0 40 Q 0 20, 20 20 L 40 20 Q 20 20, 20 0 Z" fill="currentColor" />
              <circle cx="15" cy="15" r="3" fill="#DC143C" className="animate-pulse-slow" />
              <path d="M 0 0 L 15 0 M 0 0 L 0 15" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          {/* BOTTOM LEFT - Gothic ornate corner */}
          <div className="absolute -bottom-6 -left-6 w-20 h-20 opacity-70 -rotate-90">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_10px_rgba(139,0,0,0.8)]">
              <path d="M 0 0 L 0 40 Q 0 20, 20 20 L 40 20 Q 20 20, 20 0 Z" fill="currentColor" />
              <circle cx="15" cy="15" r="3" fill="#DC143C" className="animate-pulse-slow" />
              <path d="M 0 0 L 15 0 M 0 0 L 0 15" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          {/* BOTTOM RIGHT - Gothic ornate corner */}
          <div className="absolute -bottom-6 -right-6 w-20 h-20 opacity-70 rotate-180">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_10px_rgba(139,0,0,0.8)]">
              <path d="M 0 0 L 0 40 Q 0 20, 20 20 L 40 20 Q 20 20, 20 0 Z" fill="currentColor" />
              <circle cx="15" cy="15" r="3" fill="#DC143C" className="animate-pulse-slow" />
              <path d="M 0 0 L 15 0 M 0 0 L 0 15" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          {/* Decorative spikes between corners */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-3xl text-[#8B0000] opacity-60 drop-shadow-[0_0_10px_rgba(139,0,0,0.8)]">
            ⚜
          </div>
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-3xl text-[#8B0000] opacity-60 drop-shadow-[0_0_10px_rgba(139,0,0,0.8)] rotate-180">
            ⚜
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -left-3 text-3xl text-[#8B0000] opacity-60 drop-shadow-[0_0_10px_rgba(139,0,0,0.8)] -rotate-90">
            ⚜
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-3 text-3xl text-[#8B0000] opacity-60 drop-shadow-[0_0_10px_rgba(139,0,0,0.8)] rotate-90">
            ⚜
          </div>

          {/* Main content coffin shape */}
          <div className="relative border-2 border-[#8B0000]/40 bg-black/60 p-10 sm:p-14 lg:p-20 shadow-[0_0_80px_rgba(139,0,0,0.4)] backdrop-blur-sm"
               style={{ clipPath: "polygon(15% 0%, 85% 0%, 100% 15%, 100% 85%, 85% 100%, 15% 100%, 0% 85%, 0% 15%)" }}>
            
            {/* Inner blood glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,0,0,0.15),transparent_70%)] animate-pulse-slow" />

            {/* Heading with GRAND ENTRY effect - SMALLER & ONE LINE */}
           {/* Heading with GRAND ENTRY effect - NO DRIPS */}
<div className="relative flex flex-col items-center justify-center">
<SplitText
  key={animateKey}
  text="Bansari Panchal"
  tag="h1"
  className="text-[clamp(2.5rem,7vw,5.5rem)] font-Stump leading-[1.1] tracking-[0.03em] text-[#DC143C] drop-shadow-[0_0_40px_rgba(220,20,60,1)] whitespace-nowrap font-extralight"
  delay={150}
  duration={1.4}
  ease="back.out(1.7)"
  splitType="chars"
  from={{ 
    opacity: 0, 
    y: 150, 
    rotateX: -120, 
    rotateZ: -15,
    scale: 0.3
  }}
  to={{ 
    opacity: 1, 
    y: 0, 
    rotateX: 0,
    rotateZ: 0, 
    scale: 1
  }}
  threshold={0.1}
  rootMargin="-80px"
  textAlign="center"
/>

</div>

{/* Continuously blinking subtitle */}
<p className="mt-8 text-center text-[clamp(1.1rem,3vw,1.5rem)] font-light tracking-[0.15em] text-[#B22222] drop-shadow-[0_0_10px_rgba(178,34,34,0.6)]">
  <span className="inline-block animate-blink-continuous">
    CODE
  </span>
  <span className="mx-3 text-[#DC143C]">†</span>
  <span className="inline-block animate-blink-continuous" style={{ animationDelay: '0.3s' }}>
    CONJURE
  </span>
  <span className="mx-3 text-[#DC143C]">†</span>
  <span className="inline-block animate-blink-continuous" style={{ animationDelay: '0.6s' }}>
    CONQUER
  </span>
</p>


            {/* Gothic divider line */}
            <div className="mx-auto my-8 flex w-64 items-center justify-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8B0000] to-transparent" />
              <span className="text-2xl text-[#8B0000]">⚰</span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8B0000] to-transparent" />
            </div>

            {/* Blood-stained CTAs */}
            <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
              {/* Primary blood button */}
              <a
                href="#projects"
                className="group relative inline-flex items-center justify-center overflow-hidden border-2 border-[#8B0000] bg-gradient-to-b from-[#8B0000] to-[#5a0000] px-10 py-4 text-base font-bold tracking-wider text-white shadow-[0_0_30px_rgba(139,0,0,0.5)] transition-all duration-300 hover:shadow-[0_0_50px_rgba(139,0,0,0.9)] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC143C]"
                style={{ clipPath: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)" }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  ENTER THE CRYPT
                  <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
                {/* Animated blood pulse */}
                <span className="absolute inset-0 bg-[#DC143C] opacity-0 transition-opacity duration-300 group-hover:opacity-30" />
              </a>

              {/* Secondary ghost button */}
              <a
                href="#contact"
                className="group inline-flex items-center justify-center border-2 border-[#8B0000]/50 bg-black/30 px-10 py-4 text-base font-medium tracking-wider text-[#DC143C] backdrop-blur-sm transition-all duration-300 hover:border-[#8B0000] hover:bg-[#8B0000]/20 hover:text-white"
                style={{ clipPath: "polygon(8% 0%, 100% 0%, 92% 100%, 0% 100%)" }}
              >
                SUMMON ME
              </a>
            </div>

            {/* Scroll indicator skull */}
            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 animate-bounce-slow text-4xl opacity-50">
              💀
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
