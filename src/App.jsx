import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Services", "Work", "Contact"];

const SERVICES = [
  {
    number: "01",
    title: "Web Design",
    desc: "Pixel-perfect interfaces crafted to captivate users and convert visitors into clients.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Frontend Dev",
    desc: "Fast, responsive, and accessible React & Next.js applications built to last.",
    icon: "⬡",
  },
  {
    number: "03",
    title: "Backend Systems",
    desc: "Scalable APIs and server-side solutions engineered for performance and security.",
    icon: "◈",
  },
  {
    number: "04",
    title: "Full-Stack Solutions",
    desc: "End-to-end delivery — from database schema to polished deployment.",
    icon: "◉",
  },
];

const PROJECTS = [
  { title: "E-Commerce Platform", tags: ["React", "Node.js", "MongoDB"], year: "2024" },
  { title: "SaaS Dashboard", tags: ["Next.js", "Tailwind", "Prisma"], year: "2024" },
  { title: "Brand Landing Page", tags: ["React", "Framer Motion"], year: "2023" },
  { title: "REST API Suite", tags: ["Express", "PostgreSQL", "JWT"], year: "2023" },
];

const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
};

const FadeIn = ({ children, delay = 0, className = "" }) => {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div style={styles.root}>
      {/* Background texture */}
      <div style={styles.bgNoise} />
      <div style={styles.bgGrid} />

      {/* NAV */}
      <nav style={{ ...styles.nav, background: scrolled ? "rgba(5,5,8,0.92)" : "transparent", backdropFilter: scrolled ? "blur(16px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,220,80,0.08)" : "1px solid transparent" }}>
        <a href="#" style={styles.logo}>
          <span style={styles.logoAccent}>lexx</span>
          <span style={styles.logoDot}> solutionz</span>
        </a>
        <ul style={{ ...styles.navLinks, display: menuOpen ? "flex" : undefined }}>
          {NAV_LINKS.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} style={styles.navLink} onClick={() => setMenuOpen(false)}>{l}</a>
            </li>
          ))}
          <li>
            <a href="#contact" style={styles.navCta} onClick={() => setMenuOpen(false)}>Hire Me</a>
          </li>
        </ul>
        <button style={styles.burger} onClick={() => setMenuOpen(o => !o)} aria-label="menu">
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <div style={styles.heroTag}>
            <span style={styles.dot} /> Available for freelance work
          </div>
          <h1 style={styles.heroTitle}>
            <span style={styles.heroHi}>Hi, I'm </span>
            <span style={styles.heroName}>Luis.</span>
            <br />
            <span style={styles.heroSub}>I build&nbsp;</span>
            <span style={styles.heroHighlight}>remarkable</span>
            <br />
            <span style={styles.heroSub}>web experiences.</span>
          </h1>
          <p style={styles.heroParagraph}>
            Freelance full-stack developer crafting fast, beautiful, and scalable digital products for ambitious brands and startups.
          </p>
          <div style={styles.heroCtas}>
            <a href="#work" style={styles.btnPrimary}>See My Work</a>
            <a href="#contact" style={styles.btnGhost}>Let's Talk →</a>
          </div>
        </div>
        {/* Decorative orb */}
        <div style={styles.orb} />
        <div style={styles.orb2} />
        <div style={styles.heroScroll}>scroll ↓</div>
      </section>

      {/* ABOUT */}
      <section id="about" style={styles.section}>
        <FadeIn>
          <div style={styles.sectionLabel}>// about me</div>
          <div style={styles.aboutGrid}>
            <div style={styles.aboutLeft}>
              <div style={styles.avatarWrap}>
                <div style={styles.avatar}>L</div>
                <div style={styles.avatarRing} />
              </div>
            </div>
            <div style={styles.aboutRight}>
              <h2 style={styles.sectionTitle}>Turning ideas into<br /><span style={styles.accent}>digital reality.</span></h2>
              <p style={styles.bodyText}>
                I'm Luis, the developer behind <strong style={{ color: "#FFD84D" }}>Lexx Solutionz</strong>. With a passion for clean code and stunning design, I help businesses build web products that stand out and deliver results.
              </p>
              <p style={styles.bodyText}>
                Whether you need a blazing-fast landing page, a complex SaaS platform, or a custom API — I've got you covered from concept to deployment.
              </p>
              <div style={styles.statsRow}>
                {[["3+", "Years"], ["30+", "Projects"], ["100%", "Dedication"]].map(([n, l]) => (
                  <div key={l} style={styles.stat}>
                    <span style={styles.statNum}>{n}</span>
                    <span style={styles.statLabel}>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ ...styles.section, background: "rgba(255,216,77,0.03)" }}>
        <FadeIn>
          <div style={styles.sectionLabel}>// services</div>
          <h2 style={styles.sectionTitle}>What I <span style={styles.accent}>do best.</span></h2>
        </FadeIn>
        <div style={styles.servicesGrid}>
          {SERVICES.map((s, i) => (
            <FadeIn key={s.number} delay={i * 0.1}>
              <div style={styles.serviceCard}>
                <span style={styles.serviceIcon}>{s.icon}</span>
                <span style={styles.serviceNumber}>{s.number}</span>
                <h3 style={styles.serviceTitle}>{s.title}</h3>
                <p style={styles.serviceDesc}>{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* WORK */}
      <section id="work" style={styles.section}>
        <FadeIn>
          <div style={styles.sectionLabel}>// selected work</div>
          <h2 style={styles.sectionTitle}>Recent <span style={styles.accent}>Projects.</span></h2>
        </FadeIn>
        <div style={styles.projectsGrid}>
          {PROJECTS.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.1}>
              <div style={styles.projectCard}>
                <div style={styles.projectTop}>
                  <span style={styles.projectYear}>{p.year}</span>
                  <span style={styles.projectArrow}>↗</span>
                </div>
                <h3 style={styles.projectTitle}>{p.title}</h3>
                <div style={styles.projectTags}>
                  {p.tags.map((t) => (
                    <span key={t} style={styles.tag}>{t}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ ...styles.section, paddingBottom: "100px" }}>
        <FadeIn>
          <div style={styles.sectionLabel}>// contact</div>
          <h2 style={styles.sectionTitle}>Let's build something <span style={styles.accent}>great.</span></h2>
          <p style={styles.bodyText} style={{ maxWidth: 520, marginBottom: 40, color: "#aaa" }}>
            Have a project in mind? Reach out and let's make it happen. I typically respond within 24 hours.
          </p>
        </FadeIn>
        <FadeIn delay={0.1}>
          <div style={styles.contactWrap}>
            {sent ? (
              <div style={styles.sentMsg}>
                <span style={{ fontSize: 40 }}>✦</span>
                <p>Message received! I'll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={styles.form}>
                <div style={styles.formRow}>
                  <input
                    style={styles.input}
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={e => setFormData(f => ({ ...f, name: e.target.value }))}
                    required
                  />
                  <input
                    style={styles.input}
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={e => setFormData(f => ({ ...f, email: e.target.value }))}
                    required
                  />
                </div>
                <textarea
                  style={{ ...styles.input, ...styles.textarea }}
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={e => setFormData(f => ({ ...f, message: e.target.value }))}
                  required
                />
                <button type="submit" style={styles.btnPrimary}>Send Message →</button>
              </form>
            )}
            <div style={styles.contactInfo}>
              <div style={styles.contactItem}>
                <span style={styles.contactIcon}>✉</span>
                <span>luis@lexxsolutionz.dev</span>
              </div>
              <div style={styles.contactItem}>
                <span style={styles.contactIcon}>⬡</span>
                <span>Available worldwide, remote</span>
              </div>
              <div style={styles.contactItem}>
                <span style={styles.contactIcon}>◉</span>
                <span>Open to new projects</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <span style={styles.logo}><span style={styles.logoAccent}>lexx</span><span style={styles.logoDot}> solutionz</span></span>
        <span style={{ color: "#555", fontSize: 13 }}>© 2026 — Built with ♥ by Luis</span>
      </footer>
    </div>
  );
}

const styles = {
  root: {
    fontFamily: "'DM Mono', 'Courier New', monospace",
    background: "#050508",
    color: "#E8E8E0",
    minHeight: "100vh",
    position: "relative",
    overflowX: "hidden",
  },
  bgNoise: {
    position: "fixed", inset: 0, zIndex: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
    pointerEvents: "none",
  },
  bgGrid: {
    position: "fixed", inset: 0, zIndex: 0,
    backgroundImage: "linear-gradient(rgba(255,216,77,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,216,77,0.03) 1px, transparent 1px)",
    backgroundSize: "60px 60px",
    pointerEvents: "none",
  },
  nav: {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "0 6vw", height: 68,
    transition: "background 0.4s, border-bottom 0.4s",
  },
  logo: {
    textDecoration: "none", fontSize: 20, fontWeight: 700, letterSpacing: "-0.5px",
  },
  logoAccent: { color: "#FFD84D" },
  logoDot: { color: "#E8E8E0", fontFamily: "'DM Mono', monospace" },
  navLinks: {
    display: "flex", gap: 32, listStyle: "none", margin: 0, padding: 0,
    alignItems: "center",
    "@media(max-width:768px)": { display: "none" },
  },
  navLink: {
    color: "#aaa", textDecoration: "none", fontSize: 13, letterSpacing: "0.05em",
    transition: "color 0.2s",
  },
  navCta: {
    background: "#FFD84D", color: "#050508", padding: "8px 18px",
    borderRadius: 4, fontWeight: 700, fontSize: 13, textDecoration: "none",
    letterSpacing: "0.04em",
  },
  burger: {
    display: "none", background: "none", border: "none", color: "#E8E8E0",
    fontSize: 22, cursor: "pointer",
    "@media(max-width:768px)": { display: "block" },
  },

  // HERO
  hero: {
    minHeight: "100vh", display: "flex", alignItems: "center",
    padding: "0 8vw", position: "relative", zIndex: 1,
  },
  heroInner: { maxWidth: 700, position: "relative", zIndex: 2 },
  heroTag: {
    display: "inline-flex", alignItems: "center", gap: 8,
    background: "rgba(255,216,77,0.08)", border: "1px solid rgba(255,216,77,0.2)",
    padding: "6px 14px", borderRadius: 100, fontSize: 12, color: "#FFD84D",
    marginBottom: 32, letterSpacing: "0.08em",
    animation: "fadeSlideDown 0.8s ease 0.2s both",
  },
  dot: {
    width: 8, height: 8, borderRadius: "50%",
    background: "#4ADE80", display: "inline-block",
    boxShadow: "0 0 6px #4ADE80",
  },
  heroTitle: {
    fontSize: "clamp(44px, 7vw, 88px)", fontWeight: 800, lineHeight: 1.05,
    margin: "0 0 24px", fontFamily: "'DM Mono', monospace",
    animation: "fadeSlideDown 0.8s ease 0.4s both",
    letterSpacing: "-2px",
  },
  heroHi: { color: "#666" },
  heroName: { color: "#FFD84D" },
  heroSub: { color: "#E8E8E0" },
  heroHighlight: {
    color: "transparent",
    WebkitTextStroke: "2px #FFD84D",
    fontStyle: "italic",
  },
  heroParagraph: {
    color: "#888", fontSize: 17, lineHeight: 1.7, maxWidth: 480,
    marginBottom: 40,
    animation: "fadeSlideDown 0.8s ease 0.6s both",
  },
  heroCtas: {
    display: "flex", gap: 16, flexWrap: "wrap",
    animation: "fadeSlideDown 0.8s ease 0.8s both",
  },
  btnPrimary: {
    background: "#FFD84D", color: "#050508", padding: "14px 28px",
    borderRadius: 6, fontWeight: 700, fontSize: 14, textDecoration: "none",
    border: "none", cursor: "pointer", letterSpacing: "0.04em",
    transition: "transform 0.2s, box-shadow 0.2s",
    display: "inline-block",
  },
  btnGhost: {
    color: "#E8E8E0", padding: "14px 28px", borderRadius: 6,
    fontWeight: 600, fontSize: 14, textDecoration: "none",
    border: "1px solid rgba(255,255,255,0.15)", letterSpacing: "0.04em",
    transition: "border-color 0.2s, color 0.2s",
    display: "inline-block",
  },
  orb: {
    position: "absolute", right: "5%", top: "20%",
    width: 480, height: 480, borderRadius: "50%",
    background: "radial-gradient(circle, rgba(255,216,77,0.12) 0%, transparent 70%)",
    pointerEvents: "none", zIndex: 0,
    animation: "pulse 6s ease-in-out infinite",
  },
  orb2: {
    position: "absolute", right: "20%", bottom: "10%",
    width: 200, height: 200, borderRadius: "50%",
    background: "radial-gradient(circle, rgba(74,222,128,0.06) 0%, transparent 70%)",
    pointerEvents: "none", zIndex: 0,
  },
  heroScroll: {
    position: "absolute", bottom: 32, left: "8vw",
    fontSize: 11, color: "#444", letterSpacing: "0.15em", zIndex: 2,
    animation: "fadeSlideDown 1s ease 1.2s both",
  },

  // SECTIONS
  section: {
    padding: "100px 8vw", position: "relative", zIndex: 1,
  },
  sectionLabel: {
    color: "#FFD84D", fontSize: 12, letterSpacing: "0.15em",
    marginBottom: 16, fontFamily: "'DM Mono', monospace",
  },
  sectionTitle: {
    fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 800, margin: "0 0 40px",
    letterSpacing: "-1.5px", lineHeight: 1.1,
  },
  accent: { color: "#FFD84D" },
  bodyText: {
    color: "#aaa", fontSize: 16, lineHeight: 1.8, marginBottom: 20,
  },

  // ABOUT
  aboutGrid: {
    display: "grid", gridTemplateColumns: "1fr 2fr", gap: 64, alignItems: "center",
  },
  aboutLeft: { display: "flex", justifyContent: "center" },
  avatarWrap: { position: "relative", width: 160, height: 160 },
  avatar: {
    width: 160, height: 160, borderRadius: "50%",
    background: "linear-gradient(135deg, #FFD84D, #FF8C42)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 64, fontWeight: 900, color: "#050508",
    position: "relative", zIndex: 1,
  },
  avatarRing: {
    position: "absolute", inset: -8, borderRadius: "50%",
    border: "2px dashed rgba(255,216,77,0.3)",
    animation: "spin 20s linear infinite",
  },
  aboutRight: {},
  statsRow: { display: "flex", gap: 40, marginTop: 40 },
  stat: { display: "flex", flexDirection: "column" },
  statNum: { fontSize: 36, fontWeight: 900, color: "#FFD84D", lineHeight: 1 },
  statLabel: { fontSize: 12, color: "#666", letterSpacing: "0.1em", marginTop: 4 },

  // SERVICES
  servicesGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24, marginTop: 16,
  },
  serviceCard: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: 12, padding: 32,
    transition: "border-color 0.3s, transform 0.3s",
    position: "relative", overflow: "hidden",
    cursor: "default",
  },
  serviceIcon: { fontSize: 28, color: "#FFD84D", display: "block", marginBottom: 16 },
  serviceNumber: {
    position: "absolute", top: 20, right: 24,
    fontSize: 48, fontWeight: 900, color: "rgba(255,216,77,0.06)", lineHeight: 1,
  },
  serviceTitle: { fontSize: 20, fontWeight: 700, margin: "0 0 12px", color: "#E8E8E0" },
  serviceDesc: { color: "#777", fontSize: 14, lineHeight: 1.7 },

  // PROJECTS
  projectsGrid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, marginTop: 16,
  },
  projectCard: {
    background: "rgba(255,255,255,0.02)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 10, padding: "28px 28px 24px",
    cursor: "pointer",
    transition: "border-color 0.3s, transform 0.3s",
  },
  projectTop: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  projectYear: { fontSize: 11, color: "#555", letterSpacing: "0.1em" },
  projectArrow: { fontSize: 20, color: "#FFD84D" },
  projectTitle: { fontSize: 20, fontWeight: 700, margin: "0 0 16px", color: "#E8E8E0" },
  projectTags: { display: "flex", flexWrap: "wrap", gap: 8 },
  tag: {
    background: "rgba(255,216,77,0.08)", border: "1px solid rgba(255,216,77,0.15)",
    color: "#FFD84D", padding: "4px 10px", borderRadius: 100, fontSize: 11,
    letterSpacing: "0.05em",
  },

  // CONTACT
  contactWrap: {
    display: "grid", gridTemplateColumns: "2fr 1fr", gap: 64, alignItems: "start",
  },
  form: { display: "flex", flexDirection: "column", gap: 16 },
  formRow: { display: "flex", gap: 16 },
  input: {
    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 8, padding: "14px 18px", color: "#E8E8E0",
    fontSize: 14, outline: "none", flex: 1, fontFamily: "'DM Mono', monospace",
    transition: "border-color 0.2s",
  },
  textarea: { minHeight: 130, resize: "vertical", flex: "unset" },
  sentMsg: {
    textAlign: "center", color: "#FFD84D", fontSize: 18, padding: "60px 0",
  },
  contactInfo: { display: "flex", flexDirection: "column", gap: 24, paddingTop: 8 },
  contactItem: {
    display: "flex", gap: 16, alignItems: "center",
    color: "#888", fontSize: 14,
  },
  contactIcon: { color: "#FFD84D", fontSize: 18, width: 24, textAlign: "center" },

  // FOOTER
  footer: {
    borderTop: "1px solid rgba(255,255,255,0.06)",
    padding: "32px 8vw",
    display: "flex", justifyContent: "space-between", alignItems: "center",
    position: "relative", zIndex: 1,
  },
};

// Inject keyframes
const styleTag = document.createElement("style");
styleTag.innerHTML = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&display=swap');
  @keyframes fadeSlideDown { from { opacity:0; transform:translateY(-20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes pulse { 0%,100% { transform:scale(1); opacity:1; } 50% { transform:scale(1.1); opacity:0.7; } }
  @keyframes spin { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
  * { box-sizing:border-box; }
  body { margin:0; background:#050508; }
  a:hover { opacity:0.85; }
  button[type=submit]:hover { transform:translateY(-2px); box-shadow:0 8px 32px rgba(255,216,77,0.25); }
  .service-card:hover { border-color:rgba(255,216,77,0.25) !important; transform:translateY(-4px) !important; }
  input:focus, textarea:focus { border-color:rgba(255,216,77,0.4) !important; }
  @media(max-width:768px) {
    nav ul { display:none; flex-direction:column; position:fixed; top:68px; left:0; right:0; background:#050508; padding:24px; gap:24px; }
    button[style*="display: none"] { display:block !important; }
    .about-grid { grid-template-columns:1fr !important; }
    .contact-wrap { grid-template-columns:1fr !important; }
    .form-row { flex-direction:column; }
  }
`;
document.head.appendChild(styleTag);
