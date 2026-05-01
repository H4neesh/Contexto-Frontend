import { useRef } from "react";

export default function Landing({ onEnterApp }) {
  const featuresRef = useRef(null);

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="landing">

      {/* ── NAV ── */}
      <nav className="landing-nav">
        <div className="nav-logo">
          <span className="logo-dot" />
          Contexto
        </div>
        <div className="nav-links">
          <a href="#features" onClick={(e) => { e.preventDefault(); scrollToFeatures(); }}>Features</a>
          <a href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollToFeatures(); }}>How it works</a>
        </div>
        <button className="nav-cta" onClick={onEnterApp}>
          Launch App →
        </button>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-badge">Built for Education · 100% Offline · No API Keys</div>
        <h1 className="hero-title">
          Your documents.<br />
          <span className="gradient-text">Your answers.</span>
        </h1>
        <p className="hero-sub">
          Contexto is a private AI assistant that reads your lesson plans,
          curricula, and assessments — then answers your questions instantly.
          No data leaves your machine.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={onEnterApp}>
            Get Started Free
          </button>
          <button className="btn-ghost" onClick={scrollToFeatures}>
            See how it works
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-num">100%</span>
            <span className="stat-label">Offline & Private</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">0</span>
            <span className="stat-label">API Costs</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">PDF + DOCX</span>
            <span className="stat-label">Supported formats</span>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features-section" id="features" ref={featuresRef}>
        <div className="section-label">Features</div>
        <h2 className="section-title">
          Everything educators need,<br />nothing they don't
        </h2>
        <p className="section-sub">
          Contexto is purpose-built for educators who need fast, reliable answers
          from their own documents — without worrying about privacy or costs.
        </p>

        <div className="features-grid">
          <div className="feature-card feature-card--highlight">
            <div className="feature-icon">🔒</div>
            <h3>Fully Private</h3>
            <p>
              Everything runs locally on your machine. Your lesson plans,
              student data, and questions never touch a remote server.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📄</div>
            <h3>Document Upload</h3>
            <p>
              Drop in your PDF or DOCX files. Contexto reads, chunks, and
              indexes them instantly into a local vector store.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🧠</div>
            <h3>RAG-Powered Answers</h3>
            <p>
              Retrieval-Augmented Generation means answers come from your
              actual documents.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Local LLM</h3>
            <p>
              Powered by Ollama running Mistral or Llama3 on your hardware.
              No internet required after setup.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Safety Filters</h3>
            <p>
              Built-in safety checks block harmful or off-topic queries,
              keeping the tool focused on educational use.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📌</div>
            <h3>Source Attribution</h3>
            <p>
              Every answer shows which document it came from, so you can
              verify and trust what Contexto tells you.
            </p>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-section" id="how-it-works">
        <div className="section-label">How it works</div>
        <h2 className="section-title">Three steps to smarter planning</h2>

        <div className="steps">
          <div className="step">
            <div className="step-number">01</div>
            <h3>Upload your documents</h3>
            <p>
              Add any PDF or DOCX — lesson plans, curricula, rubrics, or
              assessment guides. Contexto processes them locally.
            </p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">02</div>
            <h3>Ask anything</h3>
            <p>
              Type your question in plain English. Contexto retrieves the
              most relevant chunks from your documents.
            </p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">03</div>
            <h3>Get grounded answers</h3>
            <p>
              Receive structured, educator-friendly responses based only
              on your documents — with source attribution included.
            </p>
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="cta-banner">
        <h2>Ready to teach smarter?</h2>
        <p>No sign-up. No cloud. No cost. Just upload and ask.</p>
        <button className="btn-primary btn-large" onClick={onEnterApp}>
          Launch Contexto →
        </button>
      </section>

      {/* ── FOOTER ── */}
      <footer className="landing-footer">
        <div className="footer-logo">
          <span className="logo-dot" />
          Contexto
        </div>
        <p>Built for educators. Runs offline. Open and private.</p>
        <p className="footer-small">© {new Date().getFullYear()} Contexto. All rights reserved.</p>
      </footer>
    </div>
  );
}
