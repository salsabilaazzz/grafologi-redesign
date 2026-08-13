import "./App.css";

function App() {
  return (
    <main className="hero">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          GRAFO<span>LOGI</span>
        </div>

        <div className="nav-links">
          <a href="#program">Program</a>
          <a href="#tentang">Tentang</a>
          <a href="#kontak">Kontak</a>
        </div>

        <button className="nav-button">
          Daftar
        </button>
      </nav>

      {/* Hero Content */}
      <section className="hero-content">

        <div className="hero-text">

          <p className="eyebrow">
            COMPREHENSIVE COURSE
          </p>

          <h1>
            Jadilah Profesional
            <br />
            yang Mampu Melihat
            <br />
            <span>Lebih Dalam.</span>
          </h1>

          <h2>
            Raih Sertifikasi Grafologi CHA
          </h2>

          <p className="description">
            Pelajari seni membaca karakter melalui tulisan tangan
            secara sistematis dan profesional bersama program
            Comprehensive Course.
          </p>

          <div className="cta-wrapper">
            <button className="cta">
              Daftar Sertifikasi
              <span>→</span>
            </button>
          </div>

        </div>

        {/* Visual */}
        <div className="hero-visual">

          <div className="paper-card">

            <p className="handwriting">
              Every stroke<br />
              tells a story.
            </p>

            <div className="signature">
              — handwriting analysis
            </div>

          </div>

          <div className="floating-card traits">
            <strong>100+</strong>
            <span>Traits</span>
          </div>

          <div className="floating-card certified">
            <strong>CHA</strong>
            <span>Certified</span>
          </div>

        </div>

      </section>

      {/* Features */}
      <section className="features">

        <div className="feature">
          <span>01</span>
          <div>
            <strong>100+ Traits</strong>
            <p>
              Pelajari berbagai karakteristik tulisan tangan.
            </p>
          </div>
        </div>

        <div className="feature">
          <span>02</span>
          <div>
            <strong>Sertifikasi CHA</strong>
            <p>
              Raih sertifikasi sebagai Certified Handwriting Analyst.
            </p>
          </div>
        </div>

        <div className="feature">
          <span>03</span>
          <div>
            <strong>Profesional</strong>
            <p>
              Bangun kemampuan analisis untuk kebutuhan profesional.
            </p>
          </div>
        </div>

      </section>

    </main>
  );
}

export default App;