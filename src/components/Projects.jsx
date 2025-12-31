import React from "react";
import ElectricBorder from "./ElectricBorder";

const projects = [
  {
    title: "3D Solar System Experience",
    description:
      "An interactive 3D solar system built with modern web technologies, showcasing smooth animations and immersive visuals.",
    link: "https://solar-system-bansari-panchal.netlify.app/",
  },
  {
    title: "Ray-Ban Product Showcase",
    description:
      "A stylish landing page inspired by Ray-Ban, focusing on smooth UI interactions, modern layout, and clean design.",
    link: "https://ray-ban-bansari-panchal.netlify.app/",
  },
  {
    title: "Scroll-Based Video Animation",
    description:
      "An experimental project where video playback is controlled by scroll position, creating a cinematic storytelling experience.",
    link: "https://scrolling-video-black-cat.netlify.app/",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-20 px-4"
      style={{ backgroundColor: "var(--color-bg-dark)" }}
    >
      <div className="max-w-5xl mx-auto text-center">
        {/* Heading */}
        <h2
          className="text-[clamp(2rem,5vw,2.5rem)] font-bold mb-10"
          style={{ color: "var(--color-primary-500)" }}
        >
          My Projects
        </h2>

        {/* Projects Grid */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-8 px-12">
          {projects.map((project, index) => (
            <ElectricBorder
              key={index}
              color="#ff0000"
              speed={1.5}
              chaos={0.1}
              thickness={3}
              className="w-full sm:w-[calc(31%-1rem)] p-6 rounded flex justify-content-evenly items-center shadow transition-transform duration-300 hover:scale-105"
              style={{
                backgroundColor: "var(--color-bg-light)",
                color: "var(--color-text-light)",
                borderRadius: 16,
              }}
            >
              <h3
                className="text-xl sm:text-2xl font-semibold mb-2"
                style={{ color: "var(--color-primary-500)" }}
              >
                {project.title}
              </h3>
              <p
                className="text-sm sm:text-base mb-4"
                style={{ color: "var(--color-text-light)" }}
              >
                {project.description}
              </p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold transition-colors duration-300 bg-primary-500 px-4 py-1 rounded"
                style={{ color: "var(--color-accent-500)" }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.color = "var(--color-accent-600)")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.color = "var(--color-accent-500)")
                }
              >
                View Project
              </a>
            </ElectricBorder>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
