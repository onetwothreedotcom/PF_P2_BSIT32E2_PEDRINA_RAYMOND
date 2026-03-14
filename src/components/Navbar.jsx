function Navbar({ name, onNavClick }) {
  return (
    <header className="navWrap">
      <nav className="nav" aria-label="Primary">
        <a className="brand" href="#top" onClick={onNavClick}>
          <span className="brandMark" aria-hidden="true"></span>
          <span className="brandText">{name}</span>
        </a>
        <div className="navLinks">
          <a href="#projects" onClick={onNavClick}>
            Projects
          </a>
          <a href="#skills" onClick={onNavClick}>
            Skills
          </a>
          <a href="#about" onClick={onNavClick}>
            About
          </a>
          <a className="btn small" href="#contact" onClick={onNavClick}>
            Contact
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar

