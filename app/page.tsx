"use client"
import Link from "next/link"
import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowUp, ArrowRight } from "lucide-react"
import "./landing.css"

export default function LandingPage() {
  const [searchInput, setSearchInput] = useState("")
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    router.push("/chat")
  }

  return (
    <div className="x-container">
      {/* Header */}
      <header className={`x-header ${scrolled ? "scrolled" : ""}`}>
        <div className="x-logo">
          <Link href="/">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M28 4L4 28" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <path d="M4 4L28 28" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </Link>
        </div>
        <nav className="x-nav">
          <Link href="/mentor" className="x-nav-link">
            MENTOR
          </Link>
          <Link href="/api" className="x-nav-link">
            API
          </Link>
          <Link href="/company" className="x-nav-link">
            COMPANY
          </Link>
          <Link href="/colossus" className="x-nav-link">
            COLOSSUS
          </Link>
          <Link href="/careers" className="x-nav-link">
            CAREERS
          </Link>
          <Link href="/news" className="x-nav-link">
            NEWS
          </Link>
        </nav>
        <Link href="/chat" className="x-try-button">
          TRY MENTOR
        </Link>
      </header>

      {/* Hero Section */}
      <section className="x-hero">
        <div className="x-light-effect"></div>
        <div className="x-hero-content">
          <h1 className="x-hero-title">Mentor</h1>

          <form onSubmit={handleSubmit} className="x-search-container">
            <input
              type="text"
              className="x-search-input"
              placeholder="What do you want to know?"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button type="submit" className="x-search-button">
              <ArrowUp size={16} />
            </button>
          </form>

          <div className="x-hero-description">
            <p>We are thrilled to introduce Mentor, your advanced university assistant,</p>
            <p>blending superior reasoning with extensive university knowledge.</p>
          </div>

          <div className="x-hero-actions">
            <Link href="/chat" className="x-action-button primary">
              BUILD WITH MENTOR
            </Link>
            <Link href="/about" className="x-action-button secondary">
              LEARN MORE
            </Link>
          </div>

          <div className="x-scroll-indicator">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5V19" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path
                d="M19 12L12 19L5 12"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="x-section">
        <div className="x-section-header">
          <span className="x-section-label">[ PRODUCTS ]</span>
          <h2 className="x-section-title">AI for all university</h2>
        </div>

        <div className="x-cards">
          <div className="x-card">
            <h3>Mentor</h3>
            <p>
              Mentor is your cosmic guide, now accessible on mentor.com, iOS, and Android. Explore the university with
              AI.
            </p>
            <div className="x-card-image mentor-image"></div>
          </div>

          <div className="x-card">
            <h3>API</h3>
            <p>Supercharge your applications with Mentor's enhanced speed, precision, and multilingual capabilities.</p>
            <div className="x-card-image api-image"></div>
          </div>

          <div className="x-card">
            <h3>Developer Docs</h3>
            <p>
              Learn how to quickly install Mentor at the heart of your applications and explore guides covering common
              use cases.
            </p>
            <div className="x-card-image docs-image"></div>
          </div>
        </div>
      </section>

      {/* Universe Section */}
      <section className="x-universe-section">
        <div className="x-universe-visualization">
          <div className="x-starburst"></div>
        </div>
        <div className="x-universe-content">
          <h2 className="x-universe-title">
            <span>Understand</span>
            <span>The Universe</span>
          </h2>
        </div>
      </section>

      {/* SuperMentor Section */}
      <section className="x-super-section">
        <div className="x-super-content">
          <div className="x-super-logo">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="23" stroke="white" strokeWidth="2" />
              <path d="M24 8L40 24L24 40L8 24L24 8Z" stroke="white" strokeWidth="2" />
            </svg>
            <span>SuperMentor</span>
          </div>

          <div className="x-super-description">
            <p>Do more with Mentor.</p>
            <p>Unlock a SuperMentor subscription on Mentor.com</p>
          </div>

          <Link href="/signup" className="x-signup-button">
            SIGN UP NOW <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="x-footer">
        <div className="x-footer-content">
          <div className="x-footer-column">
            <h4>TRY MENTOR ON</h4>
            <Link href="#" className="x-footer-link">
              Web
            </Link>
            <Link href="#" className="x-footer-link">
              iOS
            </Link>
            <Link href="#" className="x-footer-link">
              Android
            </Link>
            <Link href="#" className="x-footer-link">
              Mentor on X
            </Link>
          </div>

          <div className="x-footer-column">
            <h4>PRODUCTS</h4>
            <Link href="#" className="x-footer-link">
              Mentor
            </Link>
            <Link href="#" className="x-footer-link">
              API
            </Link>
          </div>

          <div className="x-footer-column">
            <h4>COMPANY</h4>
            <Link href="#" className="x-footer-link">
              Company
            </Link>
            <Link href="#" className="x-footer-link">
              Careers
            </Link>
            <Link href="#" className="x-footer-link">
              Contact
            </Link>
            <Link href="#" className="x-footer-link">
              News
            </Link>
          </div>

          <div className="x-footer-column">
            <h4>RESOURCES</h4>
            <Link href="#" className="x-footer-link">
              Documentation
            </Link>
            <Link href="#" className="x-footer-link">
              Privacy policy
            </Link>
            <Link href="#" className="x-footer-link">
              Security
            </Link>
            <Link href="#" className="x-footer-link">
              Legal
            </Link>
            <Link href="#" className="x-footer-link">
              Status
            </Link>
          </div>
        </div>

        <div className="x-footer-bottom">
          <span className="x-footer-label">[ BLOG ]</span>
        </div>
      </footer>
    </div>
  )
}
