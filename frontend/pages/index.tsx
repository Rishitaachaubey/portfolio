import Head from 'next/head'
import { useState, useEffect } from 'react'

interface ContactForm {
  name: string; email: string; subject: string; message: string;
}

const metrics = [
  { value: '25%', label: 'Faster sprint delivery' },
  { value: '40%', label: 'Faster procurement decisions' },
  { value: '99.9%', label: 'System uptime achieved' },
  { value: '2h→10m', label: 'Reporting delay slashed' },
]

const skills = [
  { category: 'Product Management', items: ['PRDs & User Stories','Roadmap Prioritization','Agile / Scrum','Market Research','Competitor Analysis','Process Flow Mapping'] },
  { category: 'Analytics & Data', items: ['SQL & PostgreSQL','User Behavior Analytics','Data-driven Decisions','Enterprise Workflows','KPI Tracking'] },
  { category: 'Tools & Platforms', items: ['Figma','Jira','Git / GitHub','Next.js','Node.js','SAP ERP','VPS Deployment','Excel'] },
  { category: 'QA & Testing', items: ['UAT Design','Regression Testing','Functional Testing','CI/CD Pipelines','Zero-defect Launches'] },
]

const projects = [
  {
    title: 'Demand & Supply Analytics Mobile App',
    stack: ['SQL','SAP','Figma','Mobile'],
    color: '#C2185B',
    achievements: [
      '40% reduction in procurement decision time via real-time dashboard',
      'Reporting delays cut from 2 hours to under 10 minutes',
      'Automated cross-regional data consolidation via SQL schema restructure',
      'Led deep user research + iterative Figma prototyping cycles',
    ],
  },
  {
    title: 'Cash Management Corporate Application',
    stack: ['Next.js','Node.js','PostgreSQL','VPS'],
    color: '#880E4F',
    achievements: [
      'Full-stack internal financial tool from discovery to launch',
      '100% compliance & audit traceability via ledger reconciliation specs',
      'Deployment time cut from 1 full day to under 1 hour with CI/CD',
      'Zero post-release defects through deep regression & UAT cycles',
    ],
  },
]

function SectionLabel({ label }: { label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
      <div style={{ width: 30, height: 2, background: '#C2185B', borderRadius: 1 }} />
      <span style={{ fontSize: '0.75rem', textTransform: 'uppercase' as const, letterSpacing: '0.12em', color: '#C2185B', fontWeight: 700 }}>{label}</span>
    </div>
  )
}

export default function Home() {
  const [displayed, setDisplayed] = useState('')
  const [activeSection, setActiveSection] = useState('about')
  const [scrolled, setScrolled] = useState(false)
  const [form, setForm] = useState<ContactForm>({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle')
  const [msg, setMsg] = useState('')

  useEffect(() => {
    const fullText = 'Rishita Chaubey'
    let i = 0
    const t = setInterval(() => {
      setDisplayed(fullText.slice(0, i + 1))
      i++
      if (i >= fullText.length) clearInterval(t)
    }, 80)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['about','skills','projects','experience','contact']
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) })
    }, { threshold: 0.3 })
    sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) { setStatus('error'); setMsg('Please fill in all required fields.'); return }
    setStatus('loading')
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/contact`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form)
      })
      const data = await res.json()
      if (res.ok) { setStatus('success'); setMsg(data.message); setForm({ name: '', email: '', subject: '', message: '' }) }
      else { setStatus('error'); setMsg(data.error || 'Something went wrong.') }
    } catch { setStatus('error'); setMsg('Could not reach server. Please email directly.') }
  }

  const inp: React.CSSProperties = {
    width: '100%', padding: '0.875rem 1.25rem', border: '2px solid #FCE4EC',
    borderRadius: 12, fontSize: '0.95rem', fontFamily: 'Inter, sans-serif',
    color: '#1A1A2E', background: '#fff', outline: 'none', transition: 'border-color 0.2s',
  }
  const navLinks = ['About','Skills','Projects','Experience','Contact']

  return (
    <>
      <Head>
        <title>Rishita Chaubey — Associate Product Manager</title>
        <meta name="description" content="Portfolio of Rishita Chaubey, APM specializing in enterprise B2B products." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Inter:wght@300;400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { font-family: 'Inter', sans-serif; background: #FAFAFA; color: #1A1A2E; line-height: 1.6; -webkit-font-smoothing: antialiased; }
        h1,h2,h3,h4 { font-family: 'Playfair Display', serif; }
        a { color: inherit; text-decoration: none; }
        ::selection { background: #F8BBD9; color: #880E4F; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #FCE4EC; }
        ::-webkit-scrollbar-thumb { background: #C2185B; border-radius: 3px; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @media(max-width:768px) {
          .nav-links { display: none !important; }
          .hero-grid { grid-template-columns: 1fr !important; }
          .projects-grid { grid-template-columns: 1fr !important; }
          .exp-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        background: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid #FCE4EC' : 'none',
        transition: 'all 0.3s', padding: '0 2rem',
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <span style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1.4rem', color: '#C2185B' }}>RC.</span>
          <div className="nav-links" style={{ display: 'flex', gap: '2rem' }}>
            {navLinks.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', color: activeSection === l.toLowerCase() ? '#C2185B' : '#4A4A5A', textTransform: 'uppercase', transition: 'color 0.2s' }}>{l}</a>
            ))}
          </div>
          <a href="mailto:rishitachaubey591@gmail.com" style={{ background: '#C2185B', color: '#fff', padding: '0.5rem 1.25rem', borderRadius: 50, fontSize: '0.8rem', fontWeight: 600 }}>Hire Me</a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section id="about" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', background: 'linear-gradient(135deg, #FFF5F8 0%, #FAFAFA 50%, #FCE4EC 100%)', padding: '5rem 2rem 3rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '10%', right: '5%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(240,98,146,0.12), transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%' }}>
          <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: '#FCE4EC', color: '#C2185B', padding: '0.35rem 1rem', borderRadius: 50, fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#C2185B', display: 'inline-block', animation: 'pulse 1.5s infinite' }} />
                Available for opportunities
              </div>
              <h1 style={{ fontSize: 'clamp(2.8rem, 5vw, 4.2rem)', fontWeight: 900, color: '#1A1A2E', lineHeight: 1.1, marginBottom: '0.5rem' }}>
                {displayed}<span style={{ color: '#C2185B', animation: 'blink 1s infinite' }}>|</span>
              </h1>
              <p style={{ fontSize: '1.2rem', color: '#C2185B', fontWeight: 600, fontFamily: 'Playfair Display, serif', fontStyle: 'italic', marginBottom: '1.25rem' }}>Associate Product Manager</p>
              <p style={{ fontSize: '1rem', color: '#4A4A5A', lineHeight: 1.8, maxWidth: 480, marginBottom: '2rem' }}>
                Nearly 2 years translating complex operational workflows into high-impact enterprise software. I bridge the gap between business objectives, engineering teams, and data analytics.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a href="#projects" style={{ background: '#C2185B', color: '#fff', padding: '0.8rem 2rem', borderRadius: 50, fontWeight: 600, fontSize: '0.95rem' }}>View My Work</a>
                <a href="https://linkedin.com/in/rishitachaubey" target="_blank" rel="noreferrer" style={{ border: '2px solid #C2185B', color: '#C2185B', padding: '0.8rem 2rem', borderRadius: 50, fontWeight: 600, fontSize: '0.95rem' }}>LinkedIn ↗</a>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {metrics.map((m, i) => (
                <div key={i} style={{ background: '#fff', borderRadius: 20, padding: '1.5rem', boxShadow: '0 4px 24px rgba(194,24,91,0.1)', border: '1px solid #FCE4EC' }}>
                  <div style={{ fontSize: '2rem', fontWeight: 900, color: '#C2185B', fontFamily: 'Playfair Display, serif', lineHeight: 1 }}>{m.value}</div>
                  <div style={{ fontSize: '0.78rem', color: '#9E9EAE', marginTop: '0.4rem', lineHeight: 1.4 }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={{ padding: '5rem 2rem', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionLabel label="What I Bring" />
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: '3rem' }}>Skills & <span style={{ color: '#C2185B' }}>Expertise</span></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {skills.map((s, i) => (
              <div key={i} style={{ background: i % 2 === 0 ? '#FFF5F8' : '#fff', border: '1px solid #FCE4EC', borderRadius: 20, padding: '1.75rem' }}>
                <div style={{ width: 36, height: 4, background: '#C2185B', borderRadius: 2, marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1A1A2E', marginBottom: '1rem', fontFamily: 'Inter, sans-serif' }}>{s.category}</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {s.items.map((item, j) => (
                    <span key={j} style={{ background: '#FCE4EC', color: '#C2185B', padding: '0.3rem 0.75rem', borderRadius: 50, fontSize: '0.78rem', fontWeight: 500 }}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ padding: '5rem 2rem', background: 'linear-gradient(180deg, #FFF5F8 0%, #FAFAFA 100%)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionLabel label="What I've Built" />
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: '3rem' }}>Featured <span style={{ color: '#C2185B' }}>Projects</span></h2>
          <div className="projects-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))', gap: '2rem' }}>
            {projects.map((p, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: 24, overflow: 'hidden', boxShadow: '0 4px 24px rgba(194,24,91,0.08)', border: '1px solid #FCE4EC' }}>
                <div style={{ background: `linear-gradient(135deg, ${p.color}, #F06292)`, padding: '2rem', color: '#fff' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', lineHeight: 1.3 }}>{p.title}</h3>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {p.stack.map((t, j) => (
                      <span key={j} style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', padding: '0.25rem 0.75rem', borderRadius: 50, fontSize: '0.75rem', fontWeight: 600 }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div style={{ padding: '1.75rem' }}>
                  <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9E9EAE', fontWeight: 600, marginBottom: '1rem' }}>Key Achievements</p>
                  {p.achievements.map((a, j) => (
                    <div key={j} style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem', alignItems: 'flex-start' }}>
                      <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#FCE4EC', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                        <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#C2185B' }} />
                      </div>
                      <span style={{ fontSize: '0.9rem', color: '#4A4A5A', lineHeight: 1.5 }}>{a}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" style={{ padding: '5rem 2rem', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionLabel label="My Journey" />
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: '3rem' }}>Experience & <span style={{ color: '#C2185B' }}>Education</span></h2>
          <div className="exp-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#C2185B', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.5rem' }}>Work</h3>
              <div style={{ borderLeft: '2px solid #FCE4EC', paddingLeft: '1.5rem', position: 'relative' }}>
                <div style={{ position: 'absolute', left: -6, top: 4, width: 10, height: 10, borderRadius: '50%', background: '#C2185B' }} />
                <div style={{ background: '#FFF5F8', border: '1px solid #FCE4EC', borderRadius: 16, padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1A1A2E' }}>Associate Product Manager</h4>
                      <p style={{ color: '#C2185B', fontWeight: 600, fontSize: '0.9rem' }}>RK Business Group</p>
                    </div>
                    <span style={{ background: '#FCE4EC', color: '#C2185B', padding: '0.25rem 0.75rem', borderRadius: 50, fontSize: '0.75rem', fontWeight: 600, whiteSpace: 'nowrap' }}>Dec 2024 – Present</span>
                  </div>
                  {['25% acceleration in sprint cycles via precise PRDs', '14% optimization in tool adoption via SQL analytics', '30% reduction in supply integration gaps across SAP ERP', '99.9% system uptime via rapid escalation protocols'].map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', marginTop: '0.6rem' }}>
                      <span style={{ color: '#C2185B', fontWeight: 700, flexShrink: 0 }}>→</span>
                      <span style={{ fontSize: '0.88rem', color: '#4A4A5A' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#C2185B', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.5rem' }}>Education & Certifications</h3>
              <div style={{ background: 'linear-gradient(135deg, #C2185B, #F06292)', borderRadius: 16, padding: '1.5rem', color: '#fff', marginBottom: '1rem' }}>
                <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.85, marginBottom: '0.4rem' }}>2021 – 2025</p>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>B.Tech, Computer Science</h4>
                <p style={{ opacity: 0.9, fontSize: '0.9rem', marginTop: '0.25rem' }}>Amity University</p>
              </div>
              {[{ title: 'CCNA', issuer: 'Cisco', desc: 'Networking, TCP/IP, LAN/WAN Configuration' }, { title: 'Software Testing', issuer: 'NPTEL / IIT', desc: 'Testing methodologies, test case design, QA processes' }].map((cert, i) => (
                <div key={i} style={{ background: '#FFF5F8', border: '1px solid #FCE4EC', borderRadius: 16, padding: '1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: '#FCE4EC', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: '1.1rem' }}>🏅</div>
                  <div>
                    <h4 style={{ fontWeight: 700, color: '#1A1A2E', fontSize: '0.95rem' }}>{cert.title}</h4>
                    <p style={{ color: '#C2185B', fontSize: '0.8rem', fontWeight: 600 }}>{cert.issuer}</p>
                    <p style={{ color: '#9E9EAE', fontSize: '0.8rem', marginTop: '0.2rem' }}>{cert.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: '5rem 2rem', background: 'linear-gradient(135deg, #FFF5F8, #FAFAFA)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionLabel label="Let's Connect" />
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: '0.75rem' }}>Get In <span style={{ color: '#C2185B' }}>Touch</span></h2>
          <p style={{ color: '#4A4A5A', marginBottom: '3rem', maxWidth: 480 }}>Whether you have a product challenge to solve, a role to discuss, or just want to say hello — my inbox is open.</p>
          <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem', alignItems: 'start' }}>
            <div>
              {[
                { icon: '📧', label: 'Email', value: 'rishitachaubey591@gmail.com', href: 'mailto:rishitachaubey591@gmail.com' },
                { icon: '📱', label: 'Phone', value: '+91 8604574882', href: 'tel:+918604574882' },
                { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/rishitachaubey', href: 'https://linkedin.com/in/rishitachaubey' },
              ].map((c, i) => (
                <a key={i} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: '#fff', border: '1px solid #FCE4EC', borderRadius: 16, padding: '1.25rem', marginBottom: '1rem' }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: '#FCE4EC', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', flexShrink: 0 }}>{c.icon}</div>
                  <div>
                    <p style={{ fontSize: '0.75rem', color: '#9E9EAE', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{c.label}</p>
                    <p style={{ fontSize: '0.9rem', color: '#1A1A2E', fontWeight: 500 }}>{c.value}</p>
                  </div>
                </a>
              ))}
            </div>
            <div style={{ background: '#fff', border: '1px solid #FCE4EC', borderRadius: 24, padding: '2rem' }}>
              <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#4A4A5A', display: 'block', marginBottom: '0.4rem' }}>Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" style={inp} onFocus={e => (e.target.style.borderColor='#C2185B')} onBlur={e => (e.target.style.borderColor='#FCE4EC')} />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#4A4A5A', display: 'block', marginBottom: '0.4rem' }}>Email *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" style={inp} onFocus={e => (e.target.style.borderColor='#C2185B')} onBlur={e => (e.target.style.borderColor='#FCE4EC')} />
                </div>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#4A4A5A', display: 'block', marginBottom: '0.4rem' }}>Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange} placeholder="What's this about?" style={inp} onFocus={e => (e.target.style.borderColor='#C2185B')} onBlur={e => (e.target.style.borderColor='#FCE4EC')} />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#4A4A5A', display: 'block', marginBottom: '0.4rem' }}>Message *</label>
                <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell me about the opportunity..." rows={5} style={{ ...inp, resize: 'vertical' }} onFocus={e => (e.target.style.borderColor='#C2185B')} onBlur={e => (e.target.style.borderColor='#FCE4EC')} />
              </div>
              {status !== 'idle' && (
                <div style={{ padding: '0.875rem 1rem', borderRadius: 10, marginBottom: '1rem', fontSize: '0.9rem', background: status === 'success' ? '#FCE4EC' : '#FFF5F5', color: status === 'success' ? '#C2185B' : '#D32F2F', border: `1px solid ${status === 'success' ? '#F8BBD9' : '#FFCDD2'}` }}>{msg}</div>
              )}
              <button onClick={handleSubmit} disabled={status === 'loading'} style={{ width: '100%', background: status === 'loading' ? '#F8BBD9' : '#C2185B', color: '#fff', border: 'none', borderRadius: 50, padding: '0.95rem', fontSize: '1rem', fontWeight: 600, cursor: status === 'loading' ? 'not-allowed' : 'pointer', fontFamily: 'Inter, sans-serif' }}>
                {status === 'loading' ? 'Sending...' : 'Send Message →'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: '#1A1A2E', color: '#fff', padding: '2.5rem 2rem', textAlign: 'center' }}>
        <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', fontWeight: 700, color: '#F06292', marginBottom: '0.5rem' }}>Rishita Chaubey</p>
        <p style={{ color: '#9E9EAE', fontSize: '0.85rem' }}>Associate Product Manager · Built with Next.js + Node.js + PostgreSQL</p>
        <p style={{ color: '#4A4A5A', fontSize: '0.75rem', marginTop: '1rem' }}>© {new Date().getFullYear()} Rishita Chaubey. All rights reserved.</p>
      </footer>
    </>
  )
}
