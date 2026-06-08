import heroImg from '../assets/hero.png'

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-inner container-grid">
        <div className="hero-text">
          <h2>KSHITI SHETTY</h2>
          <p className="subtitle">Software Engineering • AI & Web Development</p>
          <p className="objective">
            Enthusiastic Information Science engineering student with a strong
            passion for AI and web development. Seeking opportunities to apply
            technical knowledge and contribute to innovative projects.
          </p>

          <div className="contact-links">
            <a href="mailto:kshitishetty8@gmail.com">kshitishetty8@gmail.com</a>
            <a href="tel:+917019648219">+91 7019648219</a>
            <a href="https://www.linkedin.com/in/kshiti-shetty" target="_blank">LinkedIn</a>
          </div>
        </div>

        <div className="hero-photo">
          <img src={heroImg} alt="Kshiti Shetty" />
        </div>
      </div>
    </section>
  )
}
