import { useState } from "react";
import { Menu, X, Terminal } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <a href="#home" className="nav-logo">
        <Terminal size={24} />
        <span>UTTAM<span className="logo-accent">_OS</span></span>
      </a>

      <nav
        id="main-navigation"
        className={`nav-links ${menuOpen ? "nav-open" : ""}`}
        aria-label="Main navigation"
      >
        {navLinks.map((link, index) => (
          <a
            key={link.name}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            <span className="nav-number">
              0{index + 1}.
            </span>
            {link.name}
          </a>
        ))}
      </nav>

      <div className="nav-availability">
        <span className="status-dot" />
        OPEN TO WORK
      </div>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}
