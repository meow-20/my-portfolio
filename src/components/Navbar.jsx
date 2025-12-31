import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-primary-700 text-text-light shadow-md z-50 px-2">
      <div className="flex justify-between items-center p-4">
        {/* Logo */}
        <div className="text-4xl font-semibold font-bloodvictim">
          My Portfolio
        </div>

        {/* Desktop Menu */}
        <ul className="hidden text-1xl font-Halloween md:flex md:space-x-6">
          <li>
            <a
              href="#home"
              className="hover:text-accent-500 transition-colors duration-300"
            >
              HOME
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="hover:text-accent-500 transition-colors duration-300"
            >
              ABOUT
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className="hover:text-accent-500 transition-colors duration-300"
            >
              PROJECTS
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="hover:text-accent-500 transition-colors duration-300"
            >
              CONTACT
            </a>
          </li>
        </ul>

        {/* Mobile Menu Toggle */}
        <div
          className="md:hidden flex flex-col cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div
            className="w-6 h-0.5 bg-text-light mb-1 transition-transform duration-300"
            style={{
              transform: isOpen ? "rotate(45deg) translateY(6px)" : "rotate(0)",
            }}
          ></div>
          <div
            className={`w-6 h-0.5 bg-text-light mb-1 transition-opacity duration-300 ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          ></div>
          <div
            className="w-6 h-0.5 bg-text-light transition-transform duration-300"
            style={{
              transform: isOpen
                ? "rotate(-45deg) translateY(-6px)"
                : "rotate(0)",
            }}
          ></div>
        </div>
      </div>

      {/* Mobile Menu */}
      <ul
        className={`md:hidden w-full font-Halloween bg-primary-700 transition-max-height duration-300 overflow-hidden ${
          isOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <li>
          <a
            href="#home"
            className="block px-4 py-2 hover:text-primary-500 transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            HOME
          </a>
        </li>
        <li>
          <a
            href="#about"
            className="block px-4 py-2 hover:text-primary-500 transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            ABOUT
          </a>
        </li>
        <li>
          <a
            href="#projects"
            className="block px-4 py-2 hover:text-primary-500 transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            PROJECTS
          </a>
        </li>
        <li>
          <a
            href="#contact"
            className="block px-4 py-2 hover:text-primary-500 transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            CONTACT
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
