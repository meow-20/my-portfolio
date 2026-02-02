import { useState, useRef, useEffect } from "react";
import htmlCssVideo from "../assets/Skeleton_Wears_Clothes_GIF.mp4";

const About = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [confetti, setConfetti] = useState([]);
  const confettiInterval = useRef(null);

  const skills = [
    { name: "HTML & CSS", word: "style" },
    { name: "JavaScript", word: "logic" },
    { name: "React", word: "component" },
    { name: "Three.js", word: "3D" }
  ];

  const startConfetti = (word) => {
    if (confettiInterval.current) return;
    confettiInterval.current = setInterval(() => {
      setConfetti((prev) => [
        ...prev,
        {
          id: Math.random(),
          left: Math.random() * 100,
          color: `hsl(${Math.random() * 360}, 70%, 60%)`,
          size: 12 + Math.random() * 16,
          word: word,
        },
      ]);
    }, 200);
  };

  const stopConfetti = () => {
    clearInterval(confettiInterval.current);
    confettiInterval.current = null;
    setConfetti([]);
  };

  useEffect(() => {
    return () => {
      if (confettiInterval.current) {
        clearInterval(confettiInterval.current);
      }
    };
  }, []);

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 px-4 overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {/* Blood fog */}
        <div className="absolute inset-0 bg-[radial-gradient(1000px_circle_at_80%_20%,rgba(139,0,0,0.25),transparent_60%)]" />
        
        {/* Dark vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.7)_100%)]" />
      </div>

      {/* Floating bats */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1]">
        <div className="absolute top-[15%] left-[8%] text-3xl opacity-30 animate-float-bat-1">
          🦇
        </div>
        <div className="absolute top-[70%] right-[12%] text-4xl opacity-25 animate-float-bat-2">
          🦇
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Gothic ornate container */}
        <div className="relative border-2 border-[#8B0000]/30 bg-black/50 backdrop-blur-sm p-8 sm:p-12 lg:p-16 shadow-[0_0_60px_rgba(139,0,0,0.3)]">
          
          {/* Corner decorations */}
          <div className="absolute -top-4 -left-4 w-16 h-16 opacity-60">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_8px_rgba(139,0,0,0.7)]">
              <path d="M 0 0 L 0 35 Q 0 18, 18 18 L 35 18 Q 18 18, 18 0 Z" fill="currentColor" />
              <circle cx="12" cy="12" r="2.5" fill="#DC143C" className="animate-pulse-slow" />
            </svg>
          </div>
          <div className="absolute -top-4 -right-4 w-16 h-16 opacity-60 rotate-90">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_8px_rgba(139,0,0,0.7)]">
              <path d="M 0 0 L 0 35 Q 0 18, 18 18 L 35 18 Q 18 18, 18 0 Z" fill="currentColor" />
              <circle cx="12" cy="12" r="2.5" fill="#DC143C" className="animate-pulse-slow" />
            </svg>
          </div>
          <div className="absolute -bottom-4 -left-4 w-16 h-16 opacity-60 -rotate-90">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_8px_rgba(139,0,0,0.7)]">
              <path d="M 0 0 L 0 35 Q 0 18, 18 18 L 35 18 Q 18 18, 18 0 Z" fill="currentColor" />
              <circle cx="12" cy="12" r="2.5" fill="#DC143C" className="animate-pulse-slow" />
            </svg>
          </div>
          <div className="absolute -bottom-4 -right-4 w-16 h-16 opacity-60 rotate-180">
            <svg viewBox="0 0 100 100" className="w-full h-full text-[#8B0000] drop-shadow-[0_0_8px_rgba(139,0,0,0.7)]">
              <path d="M 0 0 L 0 35 Q 0 18, 18 18 L 35 18 Q 18 18, 18 0 Z" fill="currentColor" />
              <circle cx="12" cy="12" r="2.5" fill="#DC143C" className="animate-pulse-slow" />
            </svg>
          </div>

          {/* Inner glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,0,0,0.1),transparent_65%)] animate-pulse-slow pointer-events-none" />

          <h2 className="font-bloodvictim text-[clamp(2rem,5vw,3rem)] text-center text-[#DC143C] mb-6 tracking-wide drop-shadow-[0_0_20px_rgba(220,20,60,0.8)] [text-shadow:_3px_3px_10px_rgb(0_0_0_/_80%)]">
  ABOUT ME
</h2>


          {/* Gothic divider */}
          <div className="mx-auto mb-10 flex w-48 items-center justify-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8B0000] to-transparent" />
            <span className="text-xl text-[#8B0000]">⚰</span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#8B0000] to-transparent" />
          </div>

          {/* Description */}
          <p className="text-[clamp(1.05rem,2.5vw,1.2rem)] text-center mb-12 leading-relaxed max-w-3xl mx-auto text-[#B22222] drop-shadow-[0_0_8px_rgba(178,34,34,0.5)]">
            I turn <span className="text-[#DC143C] font-semibold">curiosity</span> into code and build{" "}
            <span className="text-[#DC143C] font-semibold">immersive web experiences</span> with
            <strong className="text-[#DC143C]"> React</strong>,{" "}
            <strong className="text-[#DC143C]">Three.js</strong>,{" "}
            <strong className="text-[#DC143C]">GSAP</strong>, and full-stack tools like{" "}
            <strong className="text-[#DC143C]">Express</strong>,{" "}
            <strong className="text-[#DC143C]">MongoDB</strong>,{" "}
            <strong className="text-[#DC143C]">Vite</strong>, and{" "}
            <strong className="text-[#DC143C]">npm</strong>.
          </p>

          {/* Skills section heading */}
          <div className="text-center mb-8">
            <h3 className="font-bloodvictim text-[clamp(1.5rem,4vw,2rem)] text-[#B22222] tracking-wider drop-shadow-[0_0_15px_rgba(178,34,34,0.6)]">
              DARK SKILLS
            </h3>
          </div>

          {/* Skills Grid - Vampire cards with confetti for ALL */}
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 mt-10">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="group relative py-6 px-4 cursor-pointer rounded-lg border-2 border-[#8B0000]/40 bg-gradient-to-b from-black/80 to-black/60 font-medium backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-[#DC143C] hover:shadow-[0_0_30px_rgba(220,20,60,0.6)] overflow-hidden"
                style={{
                  clipPath: "polygon(10% 0%, 90% 0%, 100% 10%, 100% 90%, 90% 100%, 10% 100%, 0% 90%, 0% 10%)",
                }}
                onMouseEnter={() => {
                  setHoveredSkill(skill.name);
                  startConfetti(skill.word);
                }}
                onMouseLeave={() => {
                  setHoveredSkill(null);
                  stopConfetti();
                }}
              >
                {/* Blood glow on hover */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,20,60,0.15),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Skill name */}
                <span className="relative z-10 block text-center text-[clamp(0.95rem,2.2vw,1.1rem)] text-[#B22222] group-hover:text-[#DC143C] transition-colors duration-300 drop-shadow-[0_0_8px_rgba(178,34,34,0.5)]">
                  {skill.name}
                </span>

                {/* Bat icon appears on hover */}
                <span className="absolute top-2 right-2 text-lg opacity-0 group-hover:opacity-60 transition-opacity duration-300">
                  🦇
                </span>

                {/* HTML & CSS - Skeleton video */}
                {skill.name === "HTML & CSS" && hoveredSkill === "HTML & CSS" && (
                  <div className="absolute -top-44 left-1/2 transform -translate-x-1/2 z-50">
                    <video
                      src={htmlCssVideo}
                      className="w-40 h-40 object-cover rounded-lg shadow-[0_0_30px_rgba(139,0,0,0.8)] border-2 border-[#8B0000] fade-video"
                      autoPlay
                      loop
                      muted
                      playsInline
                    />
                  </div>
                )}

                {/* Confetti words for ALL skills */}
                {hoveredSkill === skill.name &&
                  confetti.map((c) => (
                    <span
                      key={c.id}
                      className="confetti-word"
                      style={{
                        left: `${c.left}%`,
                        color: c.color,
                        fontSize: `${c.size}px`,
                      }}
                    >
                      {c.word}
                    </span>
                  ))}
              </div>
            ))}
          </div>

          {/* Bottom accent */}
          <div className="mt-12 text-center">
            <div className="inline-block px-6 py-2 border border-[#8B0000]/30 bg-black/40 rounded-full">
              <span className="text-sm text-[#8B0000] tracking-widest font-light">
                † CRAFTED IN THE SHADOWS †
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
