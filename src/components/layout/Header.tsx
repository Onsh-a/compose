import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const menuItems = [
  { path: "/", name: "Main" },
  { path: "/chord-applicature", name: "Chord Applicature" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node))
        setIsOpen(false);
    };
    document.addEventListener("click", closeOnOutsideClick);
    return () => document.removeEventListener("click", closeOnOutsideClick);
  }, []);

  return (
    <header>
      <div className="container header-inner">
        <div className={`nav ${isOpen ? "active" : ""}`} ref={menuRef}>
          <button
            className="burger"
            aria-label="Open navigation"
            onClick={() => setIsOpen((value) => !value)}
          >
            <i />
            <i />
            <i />
          </button>
          {isOpen && (
            <ul className="nav-menu">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link
                    className="nav-menu__item-link"
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
        <h1 className="header-title">compose.io</h1>
      </div>
    </header>
  );
}
