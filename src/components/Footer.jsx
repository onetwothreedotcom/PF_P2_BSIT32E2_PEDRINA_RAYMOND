function Footer({ name }) {
  return (
    <footer className="footer">
      <p className="muted">
        © {new Date().getFullYear()} {name}. Built with React + Vite.
      </p>
      <a className="textLink" href="#top">
        Back to top
      </a>
    </footer>
  )
}

export default Footer

