import { useState } from 'react'
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowUpRight, Menu, X, Play } from 'lucide-react'
import { projects, demoImages } from './data/projects'
import { services } from './data/services'
import { clients } from './data/clients'
import { galleryItems } from './data/gallery'
import CircularGallery from './components/gallery/CircularGallery.jsx'

const heroImage = '/assets/gallery/high-rise-site.webp'
function Header() {
  const [open, setOpen] = useState(false)
  return <header className="nav"><Link className="wordmark" to="/" aria-label="Winstar home">WINSTAR<span>®</span></Link><button className="mobile-menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X /> : <Menu />}</button><nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation"><Link onClick={() => setOpen(false)} to="/projects">Projects</Link><Link onClick={() => setOpen(false)} to="/services">Services</Link><Link onClick={() => setOpen(false)} to="/about">About</Link><Link onClick={() => setOpen(false)} to="/contact">Contact</Link><Link onClick={() => setOpen(false)} to="/contact" className="nav-contact" aria-label="Contact Winstar"><ArrowUpRight size={17} /></Link></nav></header>
}
function Eyebrow({ children }: { children: React.ReactNode }) { return <div className="eyebrow"><span />{children}</div> }
function Hero() { return <section className="hero"><div className="hero-image" style={{ backgroundImage: `url(${heroImage})` }} role="img" aria-label="Tower crane above a reinforced high-rise construction deck"><div className="hero-vignette" /></div><div className="hero-copy">
    <h1><span>Built with<br />precision.</span><br />Designed to last.</h1>
    <p>Architectural metalwork and structural steel solutions crafted for ambitious spaces.</p>
    <Link className="text-link" to="/projects">EXPLORE OUR PROJECTS <ArrowUpRight size={16} /></Link>
  </div><div className="hero-meta"><span>01 / 06</span><span className="meta-line" /><span>SCROLL TO DISCOVER</span><ArrowDown size={14} /></div></section> }
function About() { return <section className="about section-pad" id="about"><div className="section-label"><Eyebrow>01 — ABOUT WINSTAR</Eyebrow><span>CAPABILITY / CRAFT / COORDINATION</span></div><div className="about-layout"><h2>Inside the<br /><em>workshop.</em></h2><div className="about-body"><p className="lead">At WINSTAR, our work starts with the drawings and continues on site.</p><p>In the workshop we turn those drawings into stair flights, platforms and steel frames. On site we fit the pieces together.</p><Link className="text-link" to="/about">MORE ABOUT WINSTAR <ArrowUpRight size={16} /></Link></div></div><div className="about-image"><img src="/assets/gallery/spiral-staircase-overview.webp" alt="Sculptural spiral staircase with timber treads and glazed balustrade" loading="lazy"/><div className="image-index">FIG. 01 <span>FORM / FUNCTION / FINISH</span></div></div></section> }
function ServicesPreview() { return <section className="services section-pad" id="services"><div className="section-label"><Eyebrow>02 — WHAT WE DO</Eyebrow><span>FROM DETAIL TO STRUCTURE</span></div><div className="services-heading"><h2>What we<br /><em>make.</em></h2></div><div className="service-list service-list--compact">{services.map((s) => <Link to="/services" className="service-card" key={s.number}><span className="service-number">{s.number} / 06</span><h3>{s.title}</h3><p>{s.detail}</p><span className="service-arrow"><ArrowUpRight /></span></Link>)}</div><Link className="text-link services-link" to="/services">VIEW ALL CAPABILITIES <ArrowUpRight size={16} /></Link></section> }

function Clients() { return <section className="clients section-pad"><div className="clients-label"><Eyebrow>PROJECT PARTNERS</Eyebrow></div><div className="marquee" role="region" aria-label="Project partner names" tabIndex={0}><div className="marquee-track">{[...clients,...clients].map((c,i)=><div className="client-mark" key={`${c.name}-${i}`} aria-hidden={i>=clients.length}>{c.logo?<img src={c.logo} alt={i<clients.length?c.name:''} />:<span>{c.name}</span>}</div>)}</div></div></section> }
function Workshop() { return <section className="workshop"><div className="workshop-image"><img src="/assets/gallery/curved-staircase-interior.webp" alt="Curved staircase sweeping through a finished interior" loading="lazy"/><div className="workshop-play"><Play fill="currentColor" size={15}/></div></div><div className="workshop-copy"><Eyebrow>04 — STAIRCASE DETAIL</Eyebrow><h2>Around<br /><em>the bend.</em></h2><p>Follow the timber handrail upstairs. Beneath it, the glass follows the same curve, leaving the room in view between the treads.</p><Link to="/#gallery" className="text-link">EXPLORE THE GALLERY <ArrowUpRight size={16}/></Link><div className="workshop-index">TIMBER / GLASS / METAL</div></div></section> }
function Contact() { return <section className="contact section-pad" id="contact"><div className="section-label"><Eyebrow>05 — EXPLORE WINSTAR</Eyebrow><span>PROJECTS / CAPABILITIES</span></div><h2>Planning a<br /><em>project?</em></h2><div className="contact-bottom"><p>See what we can fabricate, or browse the work we’ve installed.</p><div className="contact-details"><Link to="/projects">VIEW PROJECTS <ArrowUpRight size={15}/></Link><Link to="/services">EXPLORE CAPABILITIES <ArrowUpRight size={15}/></Link></div></div></section> }
function Footer() { return <footer className="footer"><div className="footer-top"><Link className="wordmark" to="/">WINSTAR<span>®</span></Link><span>ARCHITECTURAL METALWORK<br />STRUCTURAL STEEL</span><Link className="footer-up" to="/" aria-label="Back to top"><ArrowUpRight /></Link></div><div className="footer-bottom"><span>© {new Date().getFullYear()} WINSTAR</span><div><Link to="/projects">PROJECTS</Link><Link to="/services">SERVICES</Link><Link to="/about">ABOUT</Link><Link to="/contact">CONTACT</Link></div></div></footer> }
function Home() { return <><Hero/><About/><ServicesPreview/><GallerySection/><Clients/><Workshop/><Contact/></> }
function PageIntro({ index, title, desc }: {index: string;title: string;desc: string}) { return <div className="page-intro section-pad"><Eyebrow>{index}</Eyebrow><h1>{title}</h1><p>{desc}</p></div> }
function ProjectsPage() { return <><PageIntro index="PORTFOLIO / 01" title="A place for the work." desc="Selected project photography spanning a curved staircase and high-rise site works."/><div className="page-content section-pad">{projects.length ? <div className="project-grid">{projects.map(p=><Link to={`/projects/${p.id}`} className="project-tile" key={p.id}><img src={p.coverImage} alt={p.title}/><div><small>{p.category} <span>{p.location}</span></small><h3>{p.title}</h3></div></Link>)}</div> : <div className="empty-projects large"><div className="empty-mark"><span/><span/><span/></div><p>NO PROJECTS PUBLISHED</p><span>WINSTAR project photography and verified information have not been supplied yet.</span></div>}</div></> }
function ProjectDetail() { const { pathname } = useLocation(); const id = pathname.split('/').pop(); const project = projects.find(p=>p.id===id); return project ? <><PageIntro index={`${project.category} / ${project.location}`} title={project.title} desc={project.description}/><div className="section-pad"><img className="detail-cover" src={project.coverImage} alt={project.title}/><div className="detail-gallery">{project.images.map((src,i)=><img key={src} src={src} alt={`${project.title} detail ${i+1}`} loading="lazy"/>)}{project.videos.map((src,i)=><video key={src} controls preload="none" playsInline aria-label={`${project.title} project video ${i+1}`}><source src={src}/></video>)}</div></div></> : <><PageIntro index="PROJECT DETAIL" title="Project story coming soon." desc="Project information has not been added yet."/><div className="section-pad"><Link to="/projects" className="text-link"><ArrowLeft size={16}/> BACK TO PROJECTS</Link></div></> }
function ServicesPage() { return <><PageIntro index="CAPABILITIES / 02" title="Metalwork, made purposeful." desc="Architectural and structural capabilities, from custom components to fabrication and installation."/><div className="page-content section-pad"><div className="service-list service-list--compact">{services.map(s=><article className="service-card" key={s.number}><span className="service-number">{s.number} / 06</span><h3>{s.title}</h3><p>{s.detail}</p></article>)}</div></div></> }
function AboutPage() { return <><PageIntro index="ABOUT WINSTAR / 03" title="Engineering the structures behind modern spaces." desc="Architectural metalwork and structural steel solutions, coordinated around the requirements of each project."/><section className="section-pad about-long"><img src={demoImages[1]} alt="Curved staircase with timber treads and glazed balustrade"/><div><Eyebrow>CAPABILITY / CRAFT / COORDINATION</Eyebrow><h2>Built around<br /><em>the details.</em></h2><p>WINSTAR’s work spans architectural staircases, custom metal fabrication and high-rise site works.</p><p>Each project brings design coordination, fabrication and installation together around the requirements of the site and the finished space.</p></div></section></> }
function ContactPage() { return <Contact/> }
function GallerySection() {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(0)
  const categories = ['All', ...new Set(galleryItems.map(item => item.category))]
  const shown = filter === 'All' ? galleryItems : galleryItems.filter(item => item.category === filter)
  const activeItem = shown[active % shown.length]

  return <section className="gallery-page gallery-home section-pad" id="gallery">
    <div className="section-label"><Eyebrow>03 — SELECTED WORK</Eyebrow><span>PROJECTS / GALLERY</span></div>
    <div className="gallery-section-heading">
      <h2>Project<br /><em>photographs.</em></h2>
      <div><p>A walk around Pandhal, a look down the curved staircase and a view from the high-rise deck.</p><Link className="text-link" to="/projects">ALL PROJECTS <ArrowUpRight size={16} /></Link></div>
    </div>
    <div className="gallery-intro-row">
      <div className="filter-bar" aria-label="Filter gallery">
        {categories.map(category => <button className={filter === category ? 'selected' : ''} key={category} onClick={() => { setFilter(category); setActive(0) }}>{category}</button>)}
      </div>
      <span className="gallery-instruction">DRAG · SCROLL · SELECT</span>
    </div>
    <div className="circular-gallery-wrap">
      <CircularGallery
        key={filter}
        items={shown.map(item => ({ image: item.src, text: item.text, description: item.description, alt: item.alt }))}
        bend={1.7}
        textColor="#f5f5f5"
        borderRadius={0.025}
        font={'300 23px "Space Grotesk"'}
        scrollSpeed={2.1}
        scrollEase={0.065}
        itemSize={0.9}
        itemAspect={0.96}
        gap={0.18}
        wave={0.28}
        fadeEdges={0.16}
        shadow={0.2}
        grayscale={false}
        showTitles
        snap
        autoScroll={0.12}
        openOnClick
        intro
        onActiveChange={setActive}
        aria-label="WINSTAR project gallery"
      />
    </div>
    {activeItem && <div className="gallery-active-caption" aria-live="polite"><span>{activeItem.category}</span><strong>{activeItem.text}</strong><small>{String((active % shown.length) + 1).padStart(2, '0')} / {String(shown.length).padStart(2, '0')}</small></div>}
  </section>
}
function App() { const location=useLocation(); return <><Header/><main key={location.pathname}><Routes><Route path="/" element={<Home/>}/><Route path="/projects" element={<ProjectsPage/>}/><Route path="/projects/:id" element={<ProjectDetail/>}/><Route path="/services" element={<ServicesPage/>}/><Route path="/about" element={<AboutPage/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="/gallery" element={<Navigate to="/#gallery" replace/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/></> }
export default App
