import React, { useEffect, useRef, useState } from "react";
import LightRays from "./LightRays";
import SplitText from "./SplitText";

const Home = () => {
  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };
  const sectionRef = useRef(null);
  const [animateKey, setAnimateKey] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Trigger when section reaches top area
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
          setAnimateKey((prev) => prev + 1); // force re-mount
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-svh w-full relative overflow-hidden">
      <LightRays
        raysOrigin="top-center"
        raysColor="#ffffff"
        raysSpeed={1}
        lightSpread={1}
        rayLength={2}
        pulsating={false}
        fadeDistance={1}
        saturation={1}
        followMouse
        mouseInfluence={0.05} // reduced for mobile
        noiseAmount={0}
        distortion={0}
      />

      <section
        ref={sectionRef}
        id="home"
        className="
      absolute inset-0
      flex flex-col items-center justify-center
      px-4 sm:px-6 lg:px-8
      text-center
    "
        style={{
          backgroundColor: "var(--color-bg-dark)",
          color: "var(--color-text-light)",
        }}
      >
        <SplitText
          key={animateKey}
          text="Hello, I'm Bansari Panchal"
          className="
        font-Stump
        mb-4
        text-[clamp(2.5rem,6vw,3.75rem)]
        text-primary-500
        leading-loose
        z-10
      "
          delay={100}
          duration={0.6}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
          onLetterAnimationComplete={handleAnimationComplete}
        />

        <p
          className="
        mb-6
        max-w-xl
        text-[clamp(1.1rem,3vw,1.5rem)]
      "
          style={{ color: "var(--color-text-light)" }}
        >
          Web Developer | Problem Solver | Lifelong Learner
        </p>

        <a
          href="#projects"
          className="
        px-6 py-3
        rounded
        shadow
        transition
        duration-300
        text-sm sm:text-base
        z-10
      "
          style={{
            backgroundColor: "var(--color-primary-500)",
            color: "var(--color-text-light)",
          }}
          onMouseOver={(e) =>
            (e.currentTarget.style.backgroundColor = "var(--color-accent-500)")
          }
          onMouseOut={(e) =>
            (e.currentTarget.style.backgroundColor = "var(--color-primary-500)")
          }
        >
          View My Work
        </a>
      </section>
    </div>
  );
};

export default Home;
