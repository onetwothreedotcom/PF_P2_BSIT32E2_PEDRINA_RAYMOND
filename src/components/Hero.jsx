function Hero({ profile, onNavClick }) {
  return (
    <section id="top" className="hero">
      <div className="heroGrid">
        <div className="heroCopy">
          <p className="kicker">
            {profile.title} · <span className="muted">{profile.location}</span>
          </p>
          <h1 className="headline">
            Building modern web experiences that feel effortless.
          </h1>
          <p className="lede">{profile.summary}</p>

          <div className="ctaRow">
            <a className="btn" href="#projects" onClick={onNavClick}>
              View projects
            </a>
            <a className="btn ghost" href={`mailto:${profile.email}`}>
              Email me
            </a>
          </div>

          <div className="socialRow" aria-label="Social links">
            <a
              className="chip"
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="heroVisual" aria-hidden="true">
          <div className="heroOrbit">
            <div className="heroBadge">
              <span className="heroInitials">RP</span>
              <span className="heroRole">BSIT Student</span>
            </div>
            <div className="heroRing heroRing--primary"></div>
            <div className="heroRing heroRing--secondary"></div>
            <div className="heroDot heroDot--one"></div>
            <div className="heroDot heroDot--two"></div>
          </div>
          <div className="heroNote">
            <p className="heroNoteLabel">Currently learning</p>
            <p className="heroNoteText">
              UI design · databases · real-world systems
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

