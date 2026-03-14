function Skills({ skills }) {
  return (
    <section id="skills" className="section">
      <div className="sectionHead">
        <h2>Skills</h2>
        <p className="muted">A balanced toolkit for shipping end-to-end.</p>
      </div>

      <div className="grid skillCards">
        {skills.map((s) => (
          <div key={s.label} className="card pad">
            <h3 className="cardH">{s.label}</h3>
            <div className="pillRow">
              {s.items.map((i) => (
                <span key={i} className="pill">
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills

