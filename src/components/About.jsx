import { useState, useRef } from "react";
import htmlCssImage from "../assets/htmlcss.png";
import htmlCssVideo from "../assets/Skeleton_Wears_Clothes_GIF.mp4";

const About = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [confetti, setConfetti] = useState([]);
  const confettiInterval = useRef(null); 

  const skills = ["HTML & CSS", "JavaScript", "React", "Three.js"];

  const startConfetti = () => {
    if (confettiInterval.current) return; // prevent multiple intervals
    confettiInterval.current = setInterval(() => {
      setConfetti((prev) => [
        ...prev,
        {
          id: Math.random(),
          left: Math.random() * 100,
          color: `hsl(${Math.random() * 360}, 70%, 60%)`,
          size: 12 + Math.random() * 16,
        },
      ]);
    }, 200); // every 200ms a new word
  };

  const stopConfetti = () => {
    clearInterval(confettiInterval.current);
    confettiInterval.current = null;
    setConfetti([]); // remove all confetti
  };

  return (
    <section
      id="about"
      className="py-16 sm:py-20 px-4"
      style={{ backgroundColor: "var(--color-bg-light)" }}
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2
          className="text-[clamp(2rem,5vw,2.5rem)] font-bold mb-6"
          style={{ color: "var(--color-primary-500)" }}
        >
          About Me
        </h2>

        {/* Description */}
        <p
          className="text-[clamp(1rem,2.5vw,1.125rem)] mb-8 leading-relaxed max-w-2xl mx-auto cursor-pointer"
          style={{ color: "var(--color-text-dark)" }}
        >
          I turn curiosity into code and build immersive web experiences with
          <strong>React</strong>, <strong>Three.js</strong> ,{" "}
          <strong>GSAP</strong>, and full-stack tools like{" "}
          <strong>Express</strong>, <strong>MongoDB</strong>,
          <strong>Vite</strong>, and <strong>npm</strong>.
        </p>

        {/* Skills Grid */}
        <div className="grid fond-semibold grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-10">
          {skills.map((skill) => (
            <div
              key={skill}
              className="py-4 cursor-pointer rounded shadow font-medium hover:scale-110 ease-in-out transition-all relative"
              style={{
                backgroundColor: "var(--color-bg-dark)",
                color: "var(--color-text-light)",
              }}
              onMouseEnter={() => {
                setHoveredSkill(skill);
                if (skill === "JavaScript") startConfetti(); // start generating confetti
              }}
              onMouseLeave={() => {
                setHoveredSkill(null);
                if (skill === "JavaScript") stopConfetti(); // stop and clear confetti
              }}
            >
              {skill}

              {/* Show image only for HTML & CSS on hover */}
              {skill === "HTML & CSS" && hoveredSkill === "HTML & CSS" && (
                <video
                  src={htmlCssVideo}
                  className="absolute -top-42 left-1/2 transform -translate-x-1/2 w-40 h-40 object-cover rounded shadow-lg fade-video"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              )}

              {skill === "JavaScript" &&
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
                    logic
                  </span>
                ))}

                
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
