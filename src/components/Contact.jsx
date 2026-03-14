function Contact({ email }) {
  return (
    <section id="contact" className="section">
      <div className="contactCard">
        <div>
          <h2>Let’s talk</h2>
          <p className="muted">
            Have a school project, collaboration, or idea in mind? Send me an
            email and I’ll get back to you as soon as I can.
          </p>
        </div>
        <div className="contactActions">
          <a className="btn" href={`mailto:${email}`}>
            {email}
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact

