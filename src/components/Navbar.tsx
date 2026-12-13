import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import "./Navbar.css";

type NavbarProps = {
  onOpenCVModal: () => void;
};

const navigationLinks = [
  { label: "Research", to: "/#research" },
  { label: "Projects", to: "/#projects" },
  { label: "Skills", to: "/#skills" },
  { label: "AI Assistant", to: "/#ai-assistant" },
];

function Navbar({ onOpenCVModal }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);


  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const handleCVClick = () => {
    closeMenu();
    onOpenCVModal();
  };

  return (
    <header className="navbar">
      {/* Personal logo */}
      <Link
        to="/#home"
        className="navbar-logo"
        aria-label="Ilham Feysel - Home"
        onClick={closeMenu}
      >
        <span
          className="logo-ring logo-ring-outer"
          aria-hidden="true"
        />

        <span
          className="logo-ring logo-ring-inner"
          aria-hidden="true"
        />

        <span className="logo-text">
          IF<span className="logo-dot">.</span>
        </span>
      </Link>

      {/* Mobile menu toggle */}
      <button
        ref={menuButtonRef}
        type="button"
        className="navbar-menu-button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((previous) => !previous)}
      >
        {menuOpen ? (
          <HiX size={26} aria-hidden="true" />
        ) : (
          <HiMenu size={26} aria-hidden="true" />
        )}
      </button>

      {/* Main navigation */}
      <nav
        id="main-navigation"
        className={`navbar-links ${
          menuOpen ? "navbar-links-open" : ""
        }`}
        aria-label="Main navigation"
      >
        {navigationLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            onClick={closeMenu}
          >
            {link.label}
          </Link>
        ))}

        <button
          type="button"
          className="navbar-mobile-cv"
          onClick={handleCVClick}
        >
          Download CV
        </button>
      </nav>

      {/* Desktop CV button */}
      <button
        type="button"
        className="cv-button navbar-desktop-cv"
        onClick={handleCVClick}
      >
        Download CV
      </button>
    </header>
  );
}

export default Navbar;