function Projects({ projects }) {
  return (
    <section id="projects" className="section">
      <div className="sectionHead">
        <h2>Featured projects</h2>
        <p className="muted">
          A few pieces of work that show my approach: clean UX, strong
          fundamentals, and thoughtful details.
        </p>
      </div>

      <div className="grid cards">
        {projects.map((p) => (
          <a key={p.title} className="card" href={p.href}>
            <div className="cardBody">
              <div className="cardTitleRow">
                <h3>{p.title}</h3>
                <span className="arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
              <p className="muted">{p.description}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

export default Projects

