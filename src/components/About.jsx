function About() {
  return (
    <section id="about" className="section">
      <div className="sectionHead">
        <h2>About</h2>
        <p className="muted">
          I am a student who is passionate about learning how to build useful
          and user-friendly applications. I enjoy creating projects that are
          simple, reliable, and easy for people to use. I also like exploring
          design, clean layouts, and improving my coding skills through
          continuous practice.
        </p>
      </div>

      <div className="aboutGrid">
        <div className="card pad">
          <h3 className="cardH">How I work</h3>
          <ul className="list">
            <li>Plan and design ideas before starting development.</li>
            <li>Keep projects simple, organized, and easy to understand.</li>
            <li>Write clean and readable code.</li>
            <li>Continuously improve projects through testing and updates.</li>
          </ul>
        </div>
        <div className="card pad">
          <h3 className="cardH">What I’m looking for</h3>
          <ul className="list">
            <li>Opportunities to learn and gain hands-on experience.</li>
            <li>Collaboration with others on meaningful projects.</li>
            <li>Building applications that solve real problems.</li>
            <li>Developing stronger technical and development skills.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About

