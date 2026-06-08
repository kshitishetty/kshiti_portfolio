import './App.css'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <div className="app">
      <header className="site-header">
        <div className="container">
          <h1 className="brand">Kshiti Shetty</h1>
          <nav className="nav">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main className="container">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} Kshiti Shetty</div>
      </footer>
    </div>
  )
}

export default App
