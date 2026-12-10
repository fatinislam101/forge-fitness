
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Programs", href: "#programs" },
  { name: "Transformations", href: "#transformations" },
  { name: "Pricing", href: "#pricing" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#101010]/95 backdrop-blur-xl">
      <nav className="container flex h-20 items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex items-center">
          <span className="font-heading text-2xl font-bold tracking-tight text-[#F5F5F0]">
            FORGE<span className="text-[#C6FF4D]">.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#A1A1A1] transition-colors duration-300 hover:text-[#C6FF4D]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden items-center justify-center gap-2 rounded-sm bg-[#C6FF4D] px-6 py-3 text-sm font-bold !text-[#101010] transition-all duration-300 hover:bg-white lg:flex"
        >
          <span className="!text-[#101010]">
            View Coaching Options
          </span>
          <ArrowUpRight size={17} color="#101010" />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-[#F5F5F0] transition-colors hover:text-[#C6FF4D] lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-[#101010] transition-all duration-300 lg:hidden ${
          menuOpen
            ? "max-h-96 opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="container flex flex-col gap-1 py-5">

          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-sm font-medium text-[#A1A1A1] transition-colors hover:text-[#C6FF4D]"
            >
              {link.name}
            </a>
          ))}

          {/* Mobile CTA */}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-sm bg-[#C6FF4D] px-6 py-3 font-bold !text-[#101010]"
          >
            <span className="!text-[#101010]">
              View Coaching Options
            </span>
            <ArrowUpRight size={17} color="#101010" />
          </a>

        </div>
      </div>
    </header>
  );
}

export default Navbar;
