import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "WORK", href: "#work" },
    { name: "ABOUT", href: "#about" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <nav className="bg-[#F5F3ED] border-b-2 border-black px-6 md:px-12 py-5 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* LOGO */}
        <a href="#" className="text-2xl font-black tracking-tighter">
          suprime<span className="text-blue-600">.</span>
        </a>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-black tracking-wide hover:text-blue-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* GITHUB */}
        <a
          href="https://github.com/supreMe7492"
          target="_blank"
          rel="noreferrer"
          className="hidden md:block bg-blue-600 text-white border-2 border-black px-5 py-2.5 text-sm font-black shadow-[4px_4px_0px_#171717] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
        >
          GITHUB ↗
        </a>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="md:hidden border-2 border-black px-3 py-2 font-black bg-white"
        >
          {menuOpen ? "CLOSE ✕" : "MENU ☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#F5F3ED] border-b-2 border-black p-6 flex flex-col gap-5 shadow-[0px_5px_0px_#171717]">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-black text-lg hover:text-blue-600"
            >
              {link.name} ↗
            </a>
          ))}

          <a
            href="https://github.com/supreMe7492"
            target="_blank"
            rel="noreferrer"
            className="bg-blue-600 text-white border-2 border-black p-3 text-center font-black"
          >
            GITHUB ↗
          </a>
        </div>
      )}
    </nav>
  );
}
