
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#080b14]/90 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        <a href="#home" className="text-2xl font-bold text-white">
          Rudransh<span className="text-cyan-400">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map(([name, link]) => (
            <a
              key={name}
              href={link}
              className="text-gray-400 hover:text-cyan-400 transition duration-300"
            >
              {name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:block px-5 py-2 rounded-full bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition"
        >
          Let's Talk
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-2xl"
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-5 px-6 pb-6 bg-[#080b14]">
          {links.map(([name, link]) => (
            <a
              key={name}
              href={link}
              onClick={() => setMenuOpen(false)}
              className="text-gray-300 hover:text-cyan-400"
            >
              {name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
