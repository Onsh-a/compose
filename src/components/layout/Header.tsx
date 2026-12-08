import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            ⌁
          </span>
          compose<span className="brand-suffix">.io</span>
        </NavLink>
        <nav className="header-nav" aria-label="Main navigation">
          <NavLink to="/" end>
            Scale explorer
          </NavLink>
          <NavLink to="/chord-applicature">Chords</NavLink>
        </nav>
        <span className="header-caption">
          A little theory. More possibilities.
        </span>
      </div>
    </header>
  );
}
