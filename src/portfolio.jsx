import { useState, useEffect, useRef } from "react";

const CYAN = "#00e5ff";
const GREEN = "#22d3a5";
const PURPLE = "#a78bfa";
const DIM = "#4d6074";
const BG = "#080c10";
const BG2 = "#0d1117";
const BG3 = "#141b24";
const BORDER = "#1e2d3d";
const TEXT = "#cdd9e5";
const BRIGHT = "#e6f0fa";

const skills = [
  {
    category: "QA & Testing",
    color: CYAN,
    items: [
      { name: "Playwright", level: 60, note: "em aprendizado" },
      { name: "Cypress", level: 75, note: "intermediário" },
      { name: "Postman / REST", level: 80, note: "sólido" },
      { name: "BDD / Gherkin", level: 65, note: "em aprendizado" },
      { name: "Page Object Model", level: 75, note: "aplicado em projetos" },
    ],
  },
  {
    category: "Dev & Backend",
    color: GREEN,
    items: [
      { name: "JavaScript / TypeScript", level: 70, note: "intermediário" },
      { name: "Java + Spring", level: 55, note: "em desenvolvimento" },
      { name: "Python", level: 50, note: "para automação" },
      { name: "React", level: 60, note: "intermediário" },
      { name: "Git / GitHub Actions", level: 70, note: "CI/CD básico" },
    ],
  },
  {
    category: "Suporte & Processos",
    color: PURPLE,
    items: [
      { name: "Suporte Técnico", level: 90, note: "3 anos de experiência" },
      { name: "SQL", level: 65, note: "consultas e validações" },
      { name: "Scrum / Agile", level: 75, note: "atuação em times" },
    ],
  },
];

const courses = [
  { title: "Full Stack Development", school: "Curso completo", tags: ["JS/TS", "React", "Java", "Spring"], color: GREEN, year: "2024" },
  { title: "QA Automation", school: "Curso completo", tags: ["Cypress", "Postman", "Appium"], color: CYAN, year: "2024" },
  { title: "Tecnologo em Jogos Digitais", school: "Graduação", tags: ["Lógica", "Design", "Programação"], color: PURPLE, year: "Concluído" },
  { title: "ISTQB CTFL", school: "Certificação (em preparo)", tags: ["Testing fundamentals", "CTFL"], color: "#e3b341", year: "2026" },
];

const projects = [
  {
    name: "OrangeHRM Tests",
    desc: "Testes E2E com Cypress, POM, Chance.js e fixtures. Cobre login e dados pessoais.",
    tags: ["Cypress", "POM", "Fixtures"],
    color: CYAN,
    link: "#",
  },
  {
    name: "Realworld App Tests",
    desc: "Fluxos de registro, login e transferências financeiras com cenários negativos.",
    tags: ["Cypress", "E2E", "Negative cases"],
    color: GREEN,
    link: "#",
  },
  {
    name: "Relatech",
    desc: "App de criação de máscaras de atendimento. Front-end em React e back-end em Java com Spring Boot. Dois repositórios separados com arquitetura cliente-servidor.",
    tags: ["React", "Java", "Spring Boot", "REST API"],
    color: PURPLE,
    links: [
      { label: "frontend", url: "https://github.com/sagradev/relatech-frontend" },
      { label: "backend", url: "https://github.com/sagradev/relatech-backend" },
    ],
  },
];

function SkillBar({ name, level, note, color }) {
  const [animated, setAnimated] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setAnimated(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ color: BRIGHT, fontSize: 13, fontFamily: "'JetBrains Mono', monospace" }}>{name}</span>
        <span style={{ color: DIM, fontSize: 11 }}>{note}</span>
      </div>
      <div style={{ height: 4, background: BG3, borderRadius: 2, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: animated ? `${level}%` : "0%",
            background: `linear-gradient(90deg, ${color}, ${color}aa)`,
            borderRadius: 2,
            transition: "width 1.2s cubic-bezier(0.16,1,0.3,1)",
            boxShadow: `0 0 8px ${color}66`,
          }}
        />
      </div>
    </div>
  );
}

function Tag({ label, color }) {
  return (
    <span style={{
      display: "inline-block",
      padding: "2px 10px",
      borderRadius: 3,
      border: `1px solid ${color}44`,
      color: color,
      fontSize: 11,
      fontFamily: "'JetBrains Mono', monospace",
      background: `${color}0d`,
      marginRight: 6,
      marginBottom: 6,
    }}>{label}</span>
  );
}

function Section({ id, children, style }) {
  return (
    <section id={id} style={{
      padding: "80px 0",
      borderBottom: `1px solid ${BORDER}`,
      ...style,
    }}>
      {children}
    </section>
  );
}

function SectionLabel({ text, color = CYAN }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 40 }}>
      <span style={{ color, fontFamily: "'JetBrains Mono', monospace", fontSize: 11 }}>▸</span>
      <span style={{ color, fontFamily: "'JetBrains Mono', monospace", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase" }}>{text}</span>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(90deg, ${color}33, transparent)` }} />
    </div>
  );
}

function NavDot({ label, href, active }) {
  return (
    <a href={href} style={{
      display: "flex", alignItems: "center", gap: 8,
      textDecoration: "none", color: active ? CYAN : DIM,
      fontSize: 11, letterSpacing: "0.1em",
      fontFamily: "'JetBrains Mono', monospace",
      transition: "color 0.2s",
      padding: "4px 0",
    }}>
      <span style={{
        width: active ? 20 : 8, height: 1,
        background: active ? CYAN : DIM,
        display: "inline-block",
        transition: "width 0.3s",
      }} />
      {label}
    </a>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [typed, setTyped] = useState("");
  const fullText = "QA Automation Engineer\n& Back-end Developer";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTyped(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "skills", "courses", "projects", "contact"];
      const mid = window.innerHeight / 2;
      let closest = null;
      let closestDist = Infinity;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const dist = Math.abs((rect.top + rect.bottom) / 2 - mid);
          if (dist < closestDist) { closestDist = dist; closest = id; }
        }
      }
      if (closest) setActiveSection(closest);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const move = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const navItems = [
    { label: "HOME", href: "#home" },
    { label: "SKILLS", href: "#skills" },
    { label: "CURSOS", href: "#courses" },
    { label: "PROJETOS", href: "#projects" },
    { label: "CONTATO", href: "#contact" },
  ];

  const container = { maxWidth: 860, margin: "0 auto", padding: "0 32px" };

  return (
    <div style={{ background: BG, minHeight: "100vh", color: TEXT, fontFamily: "'JetBrains Mono', monospace", position: "relative" }}>

      {/* Radial glow following mouse */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, ${CYAN}07, transparent 70%)`,
        transition: "background 0.1s",
      }} />

      {/* Grid background */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: `linear-gradient(${BORDER}55 1px, transparent 1px), linear-gradient(90deg, ${BORDER}55 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
        opacity: 0.3,
      }} />

      {/* Scanlines */}
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1,
        backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, ${CYAN}08 2px, ${CYAN}08 4px)`,
      }} />

      {/* Nav sidebar */}
      <nav style={{
        position: "fixed", left: 32, top: "50%", transform: "translateY(-50%)",
        display: "flex", flexDirection: "column", gap: 16, zIndex: 50,
      }}>
        {navItems.map(n => (
          <NavDot key={n.label} label={n.label} href={n.href} active={activeSection === n.href.replace("#", "")} />
        ))}
      </nav>

      {/* Status bar top */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0,
        height: 36, background: `${BG2}ee`, borderBottom: `1px solid ${BORDER}`,
        display: "flex", alignItems: "center", padding: "0 32px", gap: 24,
        zIndex: 50, backdropFilter: "blur(8px)",
      }}>
        <span style={{ color: "#f85149", fontSize: 10 }}>●</span>
        <span style={{ color: "#e3b341", fontSize: 10 }}>●</span>
        <span style={{ color: GREEN, fontSize: 10 }}>●</span>
        <span style={{ color: DIM, fontSize: 11, marginLeft: 8 }}>~/gustavo-portfolio</span>
        <div style={{ flex: 1 }} />
        <span style={{ color: DIM, fontSize: 11 }}>Campo Grande, MS</span>
        <span style={{ color: GREEN, fontSize: 11 }}>● disponível</span>
      </div>

      <div style={{ position: "relative", zIndex: 10, paddingTop: 36 }}>

        {/* HERO */}
        <Section id="home" style={{ minHeight: "100vh", display: "flex", alignItems: "center", borderBottom: `1px solid ${BORDER}` }}>
          <div style={container}>
            <div style={{ paddingLeft: 120 }}>
              <div style={{ color: CYAN, fontSize: 12, letterSpacing: "0.3em", marginBottom: 16, opacity: 0.8 }}>
                $ whoami
              </div>
              <h1 style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(2.4rem, 6vw, 5rem)",
                fontWeight: 800,
                color: BRIGHT,
                lineHeight: 1.05,
                marginBottom: 8,
              }}>
                Gustavo
              </h1>
              <div style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
                color: CYAN,
                lineHeight: 1.5,
                marginBottom: 32,
                minHeight: "2.8em",
                whiteSpace: "pre-line",
              }}>
                {typed}<span style={{ animation: "blink 1s step-end infinite", color: CYAN }}>_</span>
              </div>
              <p style={{ color: TEXT, fontSize: 14, lineHeight: 1.8, maxWidth: 520, marginBottom: 40 }}>
                3 anos de suporte técnico. Graduado em Jogos Digitais. Migrando para tech com foco em{" "}
                <span style={{ color: CYAN }}>QA Automation</span> e{" "}
                <span style={{ color: GREEN }}>Back-end Development</span>.
                Construindo portfólio com Playwright, Python, Cypress, Java e CI/CD.
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <a href="#skills" style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "10px 24px", border: `1px solid ${CYAN}`,
                  color: CYAN, textDecoration: "none", fontSize: 12,
                  letterSpacing: "0.1em", background: `${CYAN}0d`,
                  transition: "background 0.2s, box-shadow 0.2s",
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                  ver habilidades →
                </a>
                <a href="#contact" style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "10px 24px", border: `1px solid ${BORDER}`,
                  color: TEXT, textDecoration: "none", fontSize: 12,
                  letterSpacing: "0.1em",
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                  entrar em contato
                </a>
              </div>
            </div>
          </div>
        </Section>

        {/* SKILLS */}
        <Section id="skills">
          <div style={container}>
            <div style={{ paddingLeft: 120 }}>
              <SectionLabel text="habilidades técnicas" color={CYAN} />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 32 }}>
                {skills.map((group) => (
                  <div key={group.category} style={{
                    background: BG2,
                    border: `1px solid ${BORDER}`,
                    borderTop: `2px solid ${group.color}`,
                    padding: 24,
                  }}>
                    <div style={{ color: group.color, fontSize: 11, letterSpacing: "0.2em", marginBottom: 20, textTransform: "uppercase" }}>
                      {group.category}
                    </div>
                    {group.items.map(skill => (
                      <SkillBar key={skill.name} {...skill} color={group.color} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* COURSES */}
        <Section id="courses">
          <div style={container}>
            <div style={{ paddingLeft: 120 }}>
              <SectionLabel text="formação & certificações" color={GREEN} />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
                {courses.map((c) => (
                  <div key={c.title} style={{
                    background: BG2,
                    border: `1px solid ${BORDER}`,
                    borderLeft: `3px solid ${c.color}`,
                    padding: 24,
                    position: "relative",
                    overflow: "hidden",
                  }}>
                    <div style={{ position: "absolute", top: 16, right: 16, color: DIM, fontSize: 11 }}>{c.year}</div>
                    <div style={{ color: BRIGHT, fontSize: 14, fontWeight: 600, marginBottom: 4, paddingRight: 40 }}>{c.title}</div>
                    <div style={{ color: DIM, fontSize: 11, marginBottom: 16 }}>{c.school}</div>
                    <div style={{ display: "flex", flexWrap: "wrap" }}>
                      {c.tags.map(t => <Tag key={t} label={t} color={c.color} />)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects">
          <div style={container}>
            <div style={{ paddingLeft: 120 }}>
              <SectionLabel text="projetos" color={PURPLE} />
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {projects.map((p, i) => (
                  <div key={p.name} style={{
                    background: BG2,
                    border: `1px solid ${BORDER}`,
                    padding: 28,
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 24,
                    position: "relative",
                    overflow: "hidden",
                  }}>
                    <div style={{
                      fontSize: 28, fontFamily: "'Syne', sans-serif", fontWeight: 800,
                      color: `${p.color}22`, lineHeight: 1, minWidth: 40, paddingTop: 2,
                    }}>
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, flexWrap: "wrap" }}>
                        <span style={{ color: BRIGHT, fontSize: 15, fontWeight: 600 }}>{p.name}</span>
                        <span style={{ width: 1, height: 12, background: BORDER, display: "inline-block" }} />
                        {p.links ? p.links.map((l, li) => (
                          <a key={li} href={l.url} target="_blank" rel="noopener noreferrer"
                            style={{ color: p.color, fontSize: 11, textDecoration: "none", marginRight: 8 }}>
                            {l.label} →
                          </a>
                        )) : (
                          <a href={p.link} target="_blank" rel="noopener noreferrer"
                            style={{ color: p.color, fontSize: 11, textDecoration: "none" }}>
                            ver no GitHub →
                          </a>
                        )}
                      </div>
                      <p style={{ color: TEXT, fontSize: 13, lineHeight: 1.7, marginBottom: 12 }}>{p.desc}</p>
                      <div style={{ display: "flex", flexWrap: "wrap" }}>
                        {p.tags.map(t => <Tag key={t} label={t} color={p.color} />)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* CONTACT */}
        <Section id="contact" style={{ borderBottom: "none" }}>
          <div style={container}>
            <div style={{ paddingLeft: 120 }}>
              <SectionLabel text="contato" color={CYAN} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
                <div>
                  <p style={{ color: TEXT, fontSize: 14, lineHeight: 1.9, marginBottom: 32 }}>
                    Aberto a oportunidades em{" "}
                    <span style={{ color: CYAN }}>QA Automation</span> e{" "}
                    <span style={{ color: GREEN }}>Back-end Development</span>.
                    Pode ser estágio, trainee ou júnior —
                    o que importa é crescer dentro de um time técnico.
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {[
                      { label: "email", value: "mmpguty.5@gmail.com", color: CYAN },
                      { label: "linkedin", value: "/in/gustavo-gutierrez-qa/", color: GREEN },
                      { label: "github", value: "github.com/sagradev", color: PURPLE },
                    ].map(c => (
                      <div key={c.label} style={{ display: "flex", gap: 16, alignItems: "center" }}>
                        <span style={{ color: DIM, fontSize: 11, minWidth: 60 }}>{c.label}</span>
                        <span style={{ color: c.color, fontSize: 13 }}>→ {c.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{
                  background: BG2,
                  border: `1px solid ${BORDER}`,
                  padding: 24,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 12,
                }}>
                  <div style={{ color: DIM, fontSize: 11, marginBottom: 8 }}>$ status</div>
                  {[
                    { key: "localização", value: "Campo Grande, MS", color: TEXT },
                    { key: "disponibilidade", value: "imediata", color: GREEN },
                    { key: "modo", value: "remoto / híbrido", color: CYAN },
                    { key: "foco", value: "QA Automation + Back-end", color: PURPLE },
                    { key: "próximo passo", value: "ISTQB CTFL 2026", color: "#e3b341" },
                  ].map(item => (
                    <div key={item.key} style={{ display: "flex", gap: 8, fontSize: 12 }}>
                      <span style={{ color: DIM }}>{item.key}:</span>
                      <span style={{ color: item.color }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Footer */}
        <div style={{
          borderTop: `1px solid ${BORDER}`,
          padding: "20px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <span style={{ color: DIM, fontSize: 11 }}>© 2026 Gustavo — Portfólio</span>
          <span style={{ color: DIM, fontSize: 11 }}>built with React</span>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;600;700&family=Syne:wght@400;700;800&display=swap');
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${BG}; }
        ::-webkit-scrollbar-thumb { background: ${BORDER}; }
        a:hover { opacity: 0.8; }
      `}</style>
    </div>
  );
}
