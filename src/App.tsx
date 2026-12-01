import { useEffect, useState } from 'react';
import portraitImg from '@/assets/razan-portrait.jpg';
import nexaPreview from '@/assets/nexa-preview.png';
import casemixPreview from '@/assets/casemix-preview.png';
import blogPreview from '@/assets/blog-preview.png';

const navItems = [
  ['about', 'Tentang'],
  ['work', 'Proyek'],
  ['stack', 'Stack'],
  ['homelab', 'Homelab'],
  ['experience', 'Pengalaman'],
  ['contact', 'Kontak'],
];

const skills = [
  { roman: 'I', icon: 'code', title: 'Bahasa', items: 'Go · Java · TypeScript · Python', level: 'Daily' },
  { roman: 'II', icon: 'layers', title: 'Framework', items: 'Gin · Spring · FastAPI · React · Next.js', level: 'Comfortable' },
  { roman: 'III', icon: 'database', title: 'Data', items: 'PostgreSQL · MySQL · MongoDB · Prisma', level: 'Comfortable' },
  { roman: 'IV', icon: 'server', title: 'Infrastruktur', items: 'Linux · Proxmox VE · Docker · Cloudflare', level: 'Daily' },
  { roman: 'V', icon: 'network', title: 'Jaringan', items: 'TCP/IP · Tailscale · Cisco · Troubleshooting', level: 'Comfortable' },
];

const projects = [
  {
    index: '01',
    title: 'Nexa',
    kicker: 'Casemix & BPJS Claims Platform',
    copy: 'Platform klaim rumah sakit multi-peran yang menyatukan alur Casemix, RBAC, dan audit log dalam satu sistem yang dapat dilacak.',
    metric: '47K+',
    metricLabel: 'simulated patient records',
    stack: ['Go', 'Gin', 'PostgreSQL', 'Vue 3', 'Docker'],
    repository: 'https://github.com/archaicpetra23/Nexa',
    liveUrl: '',
  },
  {
    index: '02',
    title: 'Casemix',
    kicker: 'Hospital Management Information System',
    copy: 'Sistem rekam medis dan klaim BPJS dengan integrasi ICD, monitoring INA-CBGs, serta dashboard operasional real-time.',
    metric: '24/7',
    metricLabel: 'deployment ready',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'MySQL', 'Cloudflare'],
    repository: 'https://github.com/archaicpetra23/Casemix-Website',
    liveUrl: '',
  },
  {
    index: '03',
    title: 'Blog Sunyi Yang Di Usik',
    kicker: 'Personal Blog & Writing Platform',
    copy: 'Blog untuk membagikan tulisan, pengalaman, dan catatan tentang teknologi, perjalanan, serta hal-hal yang mengusik pikiran.',
    metric: '03',
    metricLabel: 'featured article collection',
    stack: ['React', 'TypeScript', 'Vite'],
    repository: 'https://github.com/archaicpetra23/Blog-SunyiYangDiUsik',
    liveUrl: 'https://blog-sunyi-yang-di-usik.vercel.app/',
  },
];

function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={up ? 'M12 19V5m-6 6 6-6 6 6' : 'M5 12h14m-6-6 6 6-6 6'} />
    </svg>
  );
}

type IconName = 'code' | 'layers' | 'database' | 'server' | 'network' | 'shield' | 'users' | 'file' | 'terminal' | 'box' | 'link' | 'briefcase' | 'book' | 'mail' | 'copy' | 'spark';

const iconPaths: Record<IconName, React.ReactNode> = {
  code: <><path d="m8 9-3 3 3 3M16 9l3 3-3 3M14 5l-4 14" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  database: <><ellipse cx="12" cy="5" rx="7.5" ry="3" /><path d="M4.5 5v7c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V5M4.5 12v7c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-7" /></>,
  server: <><rect x="3" y="4" width="18" height="6" rx="1" /><rect x="3" y="14" width="18" height="6" rx="1" /><path d="M7 7h.01M7 17h.01M11 7h7M11 17h7" /></>,
  network: <><circle cx="12" cy="5" r="2.5" /><circle cx="5" cy="18" r="2.5" /><circle cx="19" cy="18" r="2.5" /><path d="m10.5 7-4 8.5M13.5 7l4 8.5M7.5 18h9" /></>,
  shield: <><path d="M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 20v-2c0-3 2.7-5 6-5s6 2 6 5v2M16 4a3 3 0 0 1 0 6M17 13c2.4.4 4 2.2 4 5v2" /></>,
  file: <><path d="M6 3h8l4 4v14H6V3Z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></>,
  terminal: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m7 9 3 3-3 3M12 15h5" /></>,
  box: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" /></>,
  link: <><path d="M10 13a5 5 0 0 0 7.5.5l2-2a5 5 0 0 0-7-7l-1.1 1.1M14 11a5 5 0 0 0-7.5-.5l-2 2a5 5 0 0 0 7 7l1.1-1.1" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2" /></>,
  book: <><path d="M4 4h6a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4V4ZM20 4h-4a3 3 0 0 0-3 3v14a3 3 0 0 1 3-3h4V4Z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>,
  spark: <><path d="m12 3 1.3 5.7L19 10l-5.7 1.3L12 17l-1.3-5.7L5 10l5.7-1.3L12 3ZM19 16l.5 2.5L22 19l-2.5.5L19 22l-.5-2.5L16 19l2.5-.5L19 16Z" /></>,
};

function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return <svg className={`ui-icon ${className}`} viewBox="0 0 24 24" aria-hidden="true">{iconPaths[name]}</svg>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [paused, setPaused] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((value) => !value);
      }
      if (event.key === 'Escape') {
        setPaletteOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>('main section[id]')];
    const revealItems = [...document.querySelectorAll<HTMLElement>('.section-head, .about-grid, .stats, .project-card, .stack-intro, .strata-row, .terminal, .timeline-item, .contact > *')];

    revealItems.forEach((item, index) => {
      item.classList.add('scroll-reveal');
      item.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`);
    });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { threshold: [0.2, 0.45, 0.7], rootMargin: '-15% 0px -45% 0px' });

    revealItems.forEach((item) => revealObserver.observe(item));
    sections.forEach((section) => sectionObserver.observe(section));

    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty('--scroll-progress', `${max > 0 ? window.scrollY / max : 0}`);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener('scroll', updateProgress);
    };
  }, []);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: paused ? 'auto' : 'smooth' });
    setMenuOpen(false);
    setPaletteOpen(false);
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText('rafirazanakmaluzzuhair@gmail.com');
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={paused ? 'site motion-paused' : 'site'}>
      <div className="grain" aria-hidden="true" />
      <header className="topbar">
        <button className="brand" onClick={() => goTo('home')} aria-label="Kembali ke atas">
          {/* <span className="brand-mark">A</span> */}
          
          <span>archaicpetra</span>
        </button>
        <nav className="desktop-nav" aria-label="Navigasi utama">
          {navItems.slice(0, 4).map(([id, label]) => (
            <button key={id} onClick={() => goTo(id)}>
              {label}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <button className="command-key" onClick={() => setPaletteOpen(true)}>
            <Icon name="spark" /><span>Cari</span> <kbd>⌘ K</kbd>
          </button>
          <a className="availability" href="mailto:rafirazanakmaluzzuhair@gmail.com">
            <i />
            Available
          </a>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka menu">
            <span />
            <span />
          </button>
        </div>
      </header>

      <aside className="roman-nav" aria-label="Navigasi bagian">
        <span className="roman-nav-line" aria-hidden="true" />
        {[
          ['home', 'I', 'Awal'],
          ['about', 'II', 'Tentang'],
          ['work', 'III', 'Proyek'],
          ['stack', 'IV', 'Stack'],
          ['homelab', 'V', 'Homelab'],
          ['experience', 'VI', 'Jejak'],
          ['contact', 'VII', 'Kontak'],
        ].map(([id, roman, label]) => (
          <button className={activeSection === id ? 'active' : ''} key={id} onClick={() => goTo(id)} aria-label={label}>
            <span>{roman}</span><i /><small>{label}</small>
          </button>
        ))}
      </aside>

      {menuOpen && (
        <div className="mobile-menu">
          <span className="eyebrow">NAVIGATION / 2026</span>
          {navItems.map(([id, label], index) => (
            <button key={id} onClick={() => goTo(id)}>
              <small>0{index + 1}</small>
              {label}
            </button>
          ))}
        </div>
      )}

      {paletteOpen && (
        <div className="palette-backdrop" onMouseDown={() => setPaletteOpen(false)}>
          <div className="palette" role="dialog" aria-modal="true" aria-label="Command palette" onMouseDown={(e) => e.stopPropagation()}>
            <div className="palette-input">
              <span>›_</span>
              <input autoFocus placeholder="Ke mana kita pergi?" aria-label="Cari bagian" />
              <kbd>ESC</kbd>
            </div>
            <p>JUMP TO</p>
            {navItems.map(([id, label], index) => (
              <button key={id} onClick={() => goTo(id)}>
                <span>0{index + 1}</span> {label} <Arrow />
              </button>
            ))}
          </div>
        </div>
      )}

      <main>
        <section className="hero" id="home">
          <div className="fluid fluid-one" aria-hidden="true" />
          <div className="fluid fluid-two" aria-hidden="true" />
          <div className="hero-meta">
            <span>ARCHAICPETRA23</span>
            <span>TANGERANG, ID</span>
            <span>EST. MMXXV</span>
          </div>
          <div className="hero-title">
            <div className="title-row"><h1>RAZAN</h1><span className="title-index">01—03</span></div>
            <div className="title-row title-middle"><em>rafi</em><span className="hairline" /></div>
            <div className="title-row"><h1>AKMALUZZUHAIR</h1></div>
          </div>
          <div className="hero-bottom">
            <p className="hero-intro">Membangun aplikasinya, lalu menjalankan<br />infrastruktur di bawahnya.</p>
            <div className="hero-ctas">
              <button className="button button-primary" onClick={() => goTo('work')}><Icon name="layers" /> Lihat proyek <Arrow /></button>
              <button className="button button-ghost" onClick={() => goTo('contact')}><Icon name="mail" /> Hubungi saya</button>
            </div>
            <button className="scroll-note" onClick={() => goTo('about')}>
              <span>SCROLL TO DESCEND</span><i /><b>↓</b>
            </button>
          </div>
          <div className="status-ticker"><span>● SYSTEM ONLINE</span><p>&gt; building reliable systems after midnight...</p><span>LOCAL TIME · GMT+7</span></div>
        </section>

        <section className="section about" id="about">
          <SectionHead roman="I" title="Tentang" note="The builder beneath the surface" />
          <div className="about-grid">
            <div className="quote-mark">“</div>
            <div className="about-copy">
              <p className="large-copy">Saya merancang sistem yang tidak hanya <em>terlihat selesai</em>, tetapi siap hidup lama setelah layar ditutup.</p>
              <div className="body-columns">
                <p>Mahasiswa Informatika di Pradita University yang bergerak di antara backend engineering, full-stack development, dan infrastruktur. Fokus saya adalah arsitektur bersih, integritas data, dan sistem yang mudah dirawat.</p>
                <p>Dari alur klaim rumah sakit hingga home server, saya tertarik pada keseluruhan perjalanan sebuah produk—bagaimana ia dibangun, diuji, didokumentasikan, dan dijalankan.</p>
              </div>
            </div>
            <figure className="arch-art">
              <div className="arch-inner">
                <img src={portraitImg} alt="Portrait Razan Rafi Akmaluzzuhair" />
                <span className="portrait-index">PORTRAIT / 01</span>
              </div>
              <figcaption>RAZAN RAFI A.<br />TANGERANG · INDONESIA</figcaption>
            </figure>
          </div>
          <div className="stats">
            <div><Icon name="users" /><strong>47K<sup>+</sup></strong><span>DATA PASIEN<br />SIMULASI</span></div>
            <div><Icon name="shield" /><strong>02</strong><span>SISTEM RUMAH SAKIT<br />FULL-STACK</span></div>
            <div><Icon name="file" /><strong>100<sup>%</sup></strong><span>DIDOKUMENTASIKAN<br />DENGAN JELAS</span></div>
          </div>
        </section>

        <section className="section projects" id="work">
          <SectionHead roman="II" title="Proyek Unggulan" note="Selected systems / 2025—2026" />
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-no">{project.index}</div>
                <div className="project-main">
                  <p className="eyebrow"><Icon name={project.index === '01' ? 'shield' : 'database'} />{project.kicker}</p>
                  <h3>{project.title}</h3>
                  <p className="project-copy">{project.copy}</p>
                  <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <a href={project.repository} target="_blank" rel="noreferrer"><Icon name="code" /> View repository <Arrow /></a>
                  {project.liveUrl && (
                    <a className="live-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                      <Icon name="spark" /> Lihat live <Arrow up />
                    </a>
                  )}
                </div>
                <div className="project-visual">
                  {project.index === '01' ? (
                    <figure className="arch-screen project-shot">
                      <img src={nexaPreview} alt="Tampilan halaman utama platform Casemix Nexa" />
                      <figcaption><span>NEXA / CASEMIX SYSTEM</span><span>PRODUCT VIEW · 01</span></figcaption>
                    </figure>
                  ) : project.index === '02' ? (
                    <figure className="arch-screen project-shot">
                      <img src={casemixPreview} alt="Dashboard sistem informasi rumah sakit Casemix RS" />
                      <figcaption><span>CASEMIX RS / HMIS</span><span>PRODUCT VIEW · 02</span></figcaption>
                    </figure>
                  ) : (
                    <figure className="arch-screen project-shot">
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label="Buka situs Blog Sunyi Yang Di Usik">
                        <img src={blogPreview} alt="Blog Sunyi Yang Di Usik" />
                      </a>
                      <figcaption><span>BLOG SUNYI YANG DI USIK</span><span>PRODUCT VIEW · 03</span></figcaption>
                    </figure>
                  )}
                  <div className="project-metric"><strong>{project.metric}</strong><span>{project.metricLabel}</span></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section stack" id="stack">
          <SectionHead roman="III" title="Lapisan Teknologi" note="Tools shaped by use, not trends" />
          <div className="stack-intro">
            <p className="large-copy">Setiap lapisan dipilih untuk satu alasan: <em>ketahanan.</em></p>
            <p>Teknologi berubah. Prinsip bertahan. Saya memilih alat berdasarkan kebutuhan sistem, bukan sekadar kebaruan.</p>
          </div>
          <div className="strata">
            {skills.map((skill) => (
              <div className="strata-row" key={skill.roman}>
                <span className="roman">{skill.roman}</span>
                <h3><Icon name={skill.icon as IconName} />{skill.title}</h3>
                <p>{skill.items}</p>
                <span className="level"><i />{skill.level}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section homelab" id="homelab">
          <SectionHead roman="IV" title="Homelab" note="A small infrastructure, always awake" />
          <div className="terminal">
            <div className="terminal-bar"><span>ARCHAICPETRA — INFRA STATUS</span><span>● LIVE SIMULATION</span></div>
            <div className="terminal-body">
              <div className="terminal-log">
                <p><span>›</span> boot sequence initiated</p>
                <p><span>›</span> proxmox cluster <b>[ OK ]</b></p>
                <p><span>›</span> docker services <b>[ RUNNING ]</b></p>
                <p><span>›</span> tailscale network <b>[ CONNECTED ]</b></p>
                <p><span>›</span> backup routine <b>[ SCHEDULED ]</b></p>
                <p className="blink">_</p>
              </div>
              <div className="infra-cards">
                <div><span>01</span><Icon name="server" /><h3>Proxmox VE</h3><p>Virtualisasi layanan dan eksperimen isolasi sistem.</p></div>
                <div><span>02</span><Icon name="box" /><h3>Docker</h3><p>Deployment konsisten, dari mesin lokal hingga server.</p></div>
                <div><span>03</span><Icon name="link" /><h3>Tailscale</h3><p>Akses privat yang aman tanpa membuka permukaan publik.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section experience" id="experience">
          <SectionHead roman="V" title="Jejak Perjalanan" note="Experience & education" />
          <div className="timeline">
            <TimelineItem icon="briefcase" date="2026 — 2027" title="Research & Development" org="HIMTIKA · PRADITA UNIVERSITY" text="Riset dan evaluasi solusi teknologi untuk mendukung proyek organisasi, bekerja dalam ritme kolaboratif." />
            <TimelineItem icon="server" date="2026 — SEKARANG" title="IT Administrator" org="ARGOS CLUB · THE IO FOUNDATION" text="Menjaga sistem dan layanan IT tetap berjalan melalui troubleshooting hardware, software, dan jaringan." />
            <TimelineItem icon="book" date="2025 — SEKARANG" title="Bachelor of Informatics" org="PRADITA UNIVERSITY" text="Mendalami engineering, sistem informasi, dan fondasi komputasi dalam konteks produk nyata." />
            <TimelineItem icon="network" date="2022 — 2025" title="Computer & Network Engineering" org="SMK ISLAMIC VILLAGE" text="Fondasi jaringan komputer, administrasi sistem, dan praktik infrastruktur." />
          </div>
        </section>

        <section className="contact" id="contact">
          <p className="eyebrow">VI · THE LAST CHAPTER</p>
          <h2>Mari bangun sesuatu<br /><em>yang bertahan.</em></h2>
          <p className="contact-lead">Terbuka untuk peluang profesional, kolaborasi, dan percakapan tentang sistem yang layak dibangun.</p>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:rafirazanakmaluzzuhair@gmail.com"><Icon name="mail" /> Mulai percakapan <Arrow /></a>
            <button className="button button-ghost" onClick={copyEmail}><Icon name="copy" />{copied ? 'Email tersalin' : 'Salin email'}</button>
          </div>
          <div className="contact-email">rafirazanakmaluzzuhuhair<span>@gmail.com</span></div>
        </section>
      </main>

      <footer>
        <div className="footer-brand"><p>Designed in darkness.<br />Engineered for daylight.</p></div>
        <div><span className="footer-label">NAVIGATE</span>{navItems.slice(0, 4).map(([id, label]) => <button onClick={() => goTo(id)} key={id}>{label}</button>)}</div>
        <div><span className="footer-label">CONNECT</span><a href="https://github.com/archaicpetra23" target="_blank" rel="noreferrer">GitHub ↗</a><a href="mailto:rafirazanakmaluzzuhair@gmail.com">Email ↗</a></div>
        <div className="footer-end"><button onClick={() => setPaused(!paused)}>{paused ? 'Play motion' : 'Pause motion'} · {paused ? '▶' : 'Ⅱ'}</button><button onClick={() => goTo('home')}>Back to top ↑</button><p>© 2026 RAZAN RAFI A.</p></div>
      </footer>
    </div>
  );
}

function SectionHead({ roman, title, note }: { roman: string; title: string; note: string }) {
  return (
    <div className="section-head">
      <span className="section-roman">{roman}</span>
      <h2>{title}</h2>
      <span className="section-note">{note}</span>
    </div>
  );
}

function TimelineItem({ icon, date, title, org, text }: { icon: IconName; date: string; title: string; org: string; text: string }) {
  return (
    <article className="timeline-item">
      <span className="timeline-dot"><Icon name={icon} /></span>
      <p className="eyebrow">{date}</p>
      <h3>{title}</h3>
      <span className="timeline-org">{org}</span>
      <p>{text}</p>
    </article>
  );
}
