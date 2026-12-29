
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
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-sm">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setMenuOpen(false)}
          className="text-2xl font-bold text-[#142D4E] tracking-tight"
        >
          Rudransh<span className="text-[#0D9488]">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">

          {links.map(([name, link]) => (
            <a
              key={name}
              href={link}
              className="relative text-[#263445] font-medium hover:text-[#0D9488] transition-all duration-300"
            >
              {name}
            </a>
          ))}

        </div>

        {/* Contact Button */}
        <a
          href="#contact"
          className="hidden md:block px-6 py-3 rounded-full bg-[#0D9488] text-white font-semibold hover:bg-[#0F766E] hover:shadow-lg transition-all duration-300"
        >
          Let's Talk →
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#142D4E] text-2xl p-2"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-5 px-6 pb-6 pt-4 bg-white border-t border-[#E2E8F0] shadow-lg">

          {links.map(([name, link]) => (
            <a
              key={name}
              href={link}
              onClick={() => setMenuOpen(false)}
              className="text-[#263445] font-medium hover:text-[#0D9488] transition-colors duration-300"
            >
              {name}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="bg-[#0D9488] hover:bg-[#0F766E] text-white text-center py-3 rounded-lg font-semibold transition-all"
          >
            Let's Talk →
          </a>

        </div>
      )}

    </nav>
  );
};

export default Navbar;
