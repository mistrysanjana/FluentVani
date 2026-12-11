
import { useState } from 'react'
import '../App.css'
import BrandLogo from '../components/BrandLogo'
import { useAuth } from '../context/AuthContext'
import ProfileDropdown from '../components/ProfileDropdown'
const CURRENT_YEAR = 2026

const features = [
  {
    number: '01',
    title: 'Speaking',
    description:
      'Express your thoughts clearly. Practise conversations and build confidence through regular speaking exercises.',
    label: 'Speak with confidence',
    symbol: '01',
  },
  {
    number: '02',
    title: 'Writing',
    description:
      'Improve your writing, typing speed and sentence structure with guided exercises and AI-generated topics.',
    label: 'Write with clarity',
    symbol: '02',
  },
  {
    number: '03',
    title: 'Listening',
    description:
      'Train your ears to understand spoken English, follow conversations and recognise different accents.',
    label: 'Understand better',
    symbol: '03',
  },
  {
    number: '04',
    title: 'Grammar & Vocabulary',
    description:
      'Strengthen your grammar, discover useful expressions and build a vocabulary you can use every day.',
    label: 'Learn something new',
    symbol: '04',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { user, authLoading } = useAuth()
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-wrapper">
      <header className="navbar">
        <BrandLogo />

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>

        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="nav-actions">
          {!authLoading && (
            user ? (
              <ProfileDropdown />
            ) : (
              <a className="login-link" href="/login">Log in</a>
            )
          )}

          <a
            className="button button-small"
            href={user ? '/dashboard' : '/register'}
          >
            Get Started <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot" />
              A BETTER WAY TO LEARN ENGLISH
            </div>

            <h1>
              Find your voice.
              <br />
              <span>Express yourself.</span>
            </h1>

            <p className="hero-description">
              Better communication begins with small steps. Practise
              speaking, writing, listening and understanding English
              with a learning experience built around you.
            </p>

            <div className="hero-actions">
              <a className="button" href="#features">
                Explore learning <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#how-it-works">
                Discover how it works <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="hero-note">
              <span className="note-line" />
              LEARN AT YOUR OWN PACE. GROW EVERY DAY.
            </div>
          </div>

          <div className="hero-visual" aria-label="FluentVani learning illustration">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="visual-card main-visual-card">
              <span className="visual-card-label">YOUR DAILY PRACTICE</span>
              <div className="visual-heading">
                <span>Small steps.</span>
                <span className="visual-highlight">Real progress.</span>
              </div>

              <div className="practice-list">
                <div className="practice-item">
                  <span className="practice-icon speaking-icon">S</span>
                  <div>
                    <strong>Speaking</strong>
                    <span>Find your words</span>
                  </div>
                  <span className="practice-arrow">↗</span>
                </div>

                <div className="practice-item">
                  <span className="practice-icon writing-icon">W</span>
                  <div>
                    <strong>Writing</strong>
                    <span>Build your sentences</span>
                  </div>
                  <span className="practice-arrow">↗</span>
                </div>

                <div className="practice-item">
                  <span className="practice-icon listening-icon">L</span>
                  <div>
                    <strong>Listening</strong>
                    <span>Understand with ease</span>
                  </div>
                  <span className="practice-arrow">↗</span>
                </div>
              </div>

              <div className="visual-bottom">
                <span>YOUR JOURNEY STARTS HERE</span>
                <span className="visual-star">✳</span>
              </div>
            </div>

            <div className="floating-note">
              <span className="floating-note-symbol">Aa</span>
              <div>
                <strong>One word at a time.</strong>
                <span>One step closer.</span>
              </div>
            </div>

            <div className="visual-decoration decoration-one">✳</div>
            <div className="visual-decoration decoration-two">·</div>
          </div>
        </section>

        <section className="intro-strip" id="about">
          <p>COMMUNICATION IS A SKILL.</p>
          <p>AND EVERY SKILL CAN BE DEVELOPED.</p>
        </section>

        <section className="features-section section-padding" id="features">
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">YOUR LEARNING SPACE</span>
              <h2>Every skill matters.<br /><span>Every word counts.</span></h2>
            </div>
            <p>
              English is more than knowing words. It is about
              understanding people, expressing ideas and connecting
              with the world.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <div className="feature-top">
                  <span className="feature-number">{feature.number}</span>
                  <span className="feature-symbol">{feature.symbol}</span>
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>

                <div className="feature-bottom">
                  <span>{feature.label}</span>
                  <span aria-hidden="true">↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="approach-section section-padding" id="how-it-works">
          <div className="approach-content">
            <span className="section-eyebrow">A SIMPLE APPROACH</span>
            <h2>Learn. Practise.<br /><span>Become better.</span></h2>
            <p>
              You don't need perfect English to begin. You need a place
              to practise, the willingness to improve and a little
              consistency every day.
            </p>
            <a className="text-link approach-link" href="#get-started">
              Begin your journey <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="steps-list">
            <div className="step-item">
              <span className="step-number">01</span>
              <div>
                <h3>Choose what to improve</h3>
                <p>Start with the communication skill you want to develop.</p>
              </div>
            </div>

            <div className="step-item">
              <span className="step-number">02</span>
              <div>
                <h3>Practise a little every day</h3>
                <p>Learn through guided exercises and meaningful activities.</p>
              </div>
            </div>

            <div className="step-item">
              <span className="step-number">03</span>
              <div>
                <h3>Learn from your progress</h3>
                <p>Understand your mistakes and keep moving forward.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section" id="get-started">
          <div className="cta-decoration">✳</div>
          <span className="section-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>There is no perfect time<br />to start. <span>Start today.</span></h2>
          <p>
            Give yourself the opportunity to learn, practise
            and communicate with greater confidence.
          </p>
          <a className="button button-light" href="#home">
            Explore FluentVani <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">fv.</span>
            <span className="brand-name">FluentVani</span>
          </a>

          <p>
            A little practice today.<br />
            A more confident voice tomorrow.
          </p>

          <a className="footer-back" href="#home">
            Back to top ↑
          </a>
        </div>

        <div className="footer-bottom">
          <span>© {CURRENT_YEAR} FluentVani. All rights reserved.</span>
          <span>Made for every voice.</span>
        </div>
      </footer>
    </div>
  )
}

export default App
