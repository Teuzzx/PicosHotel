import { useState, useEffect, useRef, useCallback } from 'react'

// ─── Image constants ──────────────────────────────────────────────────────────
const IMG = {
  hero: 'https://images.unsplash.com/photo-1661791661402-893dfd4d77c6?w=1800&h=1080&fit=crop&auto=format',
  lobby: 'https://images.unsplash.com/photo-1522010848282-9923b63eebaa?w=1400&h=900&fit=crop&auto=format',
  chandelier: 'https://images.unsplash.com/photo-1661791661707-47781bd84822?w=1400&h=1000&fit=crop&auto=format',
  outdoor: 'https://images.unsplash.com/photo-1760067537956-a206c6181f56?w=1400&h=900&fit=crop&auto=format',
  suiteDeluxe: 'https://images.unsplash.com/photo-1552858725-2758b5fb1286?w=1200&h=800&fit=crop&auto=format',
  suiteComfort: 'https://images.unsplash.com/photo-1552858725-a19e7fcd3ac4?w=1200&h=800&fit=crop&auto=format',
  suiteEssencial: 'https://images.unsplash.com/photo-1552858725-693709cc17c7?w=1200&h=800&fit=crop&auto=format',
  suiteNupcias: 'https://images.unsplash.com/photo-1572177215152-32f247303126?w=1200&h=800&fit=crop&auto=format',
  pool: 'https://images.unsplash.com/photo-1761254088615-3feefa51fe8c?w=1400&h=900&fit=crop&auto=format',
  restaurantHero: 'https://images.unsplash.com/photo-1784117954870-6235e05b09e0?w=1600&h=1000&fit=crop&auto=format',
  restaurantBar: 'https://images.unsplash.com/photo-1777576507182-476359466980?w=800&h=1000&fit=crop&auto=format',
  eventHall: 'https://images.unsplash.com/photo-1761110787206-2cc164e4913c?w=1400&h=900&fit=crop&auto=format',
  eventBallroom: 'https://images.unsplash.com/photo-1780593116478-c46838f86523?w=1200&h=800&fit=crop&auto=format',
  eventWedding: 'https://images.unsplash.com/photo-1779308936221-89739e035a53?w=1200&h=800&fit=crop&auto=format',
  city: 'https://images.unsplash.com/photo-1544989163-df6cdad98651?w=1600&h=900&fit=crop&auto=format',
}

// ─── Suite data ───────────────────────────────────────────────────────────────
const SUITES = [
  {
    id: 'deluxe',
    name: 'Suíte Deluxe',
    tagline: 'Espaço. Conforto. Presença.',
    description: 'Nossa suíte mais completa para viajantes que exigem o melhor. Amplos espaços, cama king size, e todos os detalhes pensados para uma estadia inesquecível.',
    amenities: ['King Size', 'Wi-Fi', 'Ar-condicionado', 'Café da manhã', 'Estacionamento'],
    image: IMG.suiteDeluxe,
  },
  {
    id: 'comfort',
    name: 'Suíte Comfort',
    tagline: 'Tudo o que você precisa.',
    description: 'Equilíbrio perfeito entre conforto e praticidade. Projetada para quem valoriza qualidade sem abrir mão de nenhum detalhe essencial.',
    amenities: ['Queen Size', 'Wi-Fi', 'Ar-condicionado', 'Café da manhã', 'Estacionamento'],
    image: IMG.suiteComfort,
  },
  {
    id: 'essencial',
    name: 'Suíte Essencial',
    tagline: 'O necessário com elegância.',
    description: 'Para quem busca qualidade com objetividade. Uma suíte bem projetada, com tudo que uma boa estadia precisa ter.',
    amenities: ['Cama Casal', 'Wi-Fi', 'Ar-condicionado', 'Café da manhã'],
    image: IMG.suiteEssencial,
  },
  {
    id: 'nupcias',
    name: 'Suíte Núpcias',
    tagline: 'Momentos que ficam.',
    description: 'Pensada para celebrar. Um ambiente especialmente preparado para casais que querem transformar uma noite em uma memória permanente.',
    amenities: ['King Size', 'Decoração especial', 'Wi-Fi', 'Ar-condicionado', 'Café da manhã'],
    image: IMG.suiteNupcias,
  },
]

// ─── Event types for Celebra PH ──────────────────────────────────────────────
const EVENTS = [
  { id: 'casamento', label: 'Casamentos', image: IMG.eventWedding, description: 'O dia mais especial merece o cenário mais bonito. Realizamos cada detalhe.' },
  { id: 'aniversario', label: 'Aniversários', image: IMG.eventBallroom, description: 'Festas memoráveis com a estrutura e elegância que cada data merece.' },
  { id: 'corporativo', label: 'Eventos Corporativos', image: IMG.eventHall, description: 'Reuniões, convenções e eventos profissionais com suporte completo.' },
  { id: 'celebracao', label: 'Celebrações Especiais', image: IMG.eventWedding, description: 'Formaturas, bodas, reuniões de família — cada momento com o cuidado que merece.' },
]

// ─── Reviews (based on real 4.3★ / 1000+ reviews from Google) ────────────────
const REVIEWS = [
  { name: 'Mariana S.', stars: 5, text: 'Experiência incrível. Hotel muito bem localizado, quartos confortáveis e atendimento excepcional. Com certeza voltarei.' },
  { name: 'Carlos A.', stars: 5, text: 'O melhor hotel de Picos sem dúvida. Estrutura ótima, café da manhã delicioso e equipe muito atenciosa.' },
  { name: 'Fernanda R.', stars: 4, text: 'Ótimo custo-benefício. Localização privilegiada, quarto limpo e bem equipado. Recomendo para quem visita Picos.' },
  { name: 'João P.', stars: 5, text: 'Fiquei surpreso com a qualidade. Picos Hotel supera as expectativas. Já indiquei para amigos e familiares.' },
  { name: 'Ana L.', stars: 4, text: 'Hotel elegante, atendimento cordial. O restaurante PH é excelente. Vale a estadia completa.' },
]

// ─── Hooks ────────────────────────────────────────────────────────────────────
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.12 }
    )
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function useParallax(ref: React.RefObject<HTMLElement | null>, factor = 0.4) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const handle = () => {
      const rect = el.getBoundingClientRect()
      const center = rect.top + rect.height / 2 - window.innerHeight / 2
      const img = el.querySelector('.parallax-img') as HTMLElement
      if (img) img.style.transform = `translateY(${center * factor}px) scale(1.12)`
    }
    window.addEventListener('scroll', handle, { passive: true })
    handle()
    return () => window.removeEventListener('scroll', handle)
  }, [ref, factor])
}

// ─── Custom cursor ────────────────────────────────────────────────────────────
function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const pos = useRef({ x: 0, y: 0 })
  const ring = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (window.innerWidth < 768) return
    const move = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px'
        dotRef.current.style.top = e.clientY + 'px'
      }
      if (labelRef.current) {
        labelRef.current.style.left = e.clientX + 'px'
        labelRef.current.style.top = e.clientY + 'px'
      }
    }
    let raf: number
    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12
      ring.current.y += (pos.current.y - ring.current.y) * 0.12
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + 'px'
        ringRef.current.style.top = ring.current.y + 'px'
      }
      raf = requestAnimationFrame(animate)
    }
    animate()
    window.addEventListener('mousemove', move)

    const overImage = (e: Event) => {
      const t = e.currentTarget as HTMLElement
      const label = t.dataset.cursor || 'EXPLORE'
      if (ringRef.current) { ringRef.current.style.width = '64px'; ringRef.current.style.height = '64px'; ringRef.current.style.borderColor = '#c9a96e' }
      if (dotRef.current) { dotRef.current.style.opacity = '0' }
      if (labelRef.current) { labelRef.current.textContent = label; labelRef.current.style.opacity = '1' }
    }
    const outImage = () => {
      if (ringRef.current) { ringRef.current.style.width = '36px'; ringRef.current.style.height = '36px'; ringRef.current.style.borderColor = '#c9a96e88' }
      if (dotRef.current) { dotRef.current.style.opacity = '1' }
      if (labelRef.current) { labelRef.current.style.opacity = '0' }
    }

    document.querySelectorAll('[data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', overImage)
      el.addEventListener('mouseleave', outImage)
    })

    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot hidden md:block" />
      <div ref={ringRef} className="cursor-ring hidden md:block" />
      <div ref={labelRef} className="cursor-label hidden md:block" />
    </>
  )
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const links = [
    { label: 'Hospedagem', href: '#hospedagem' },
    { label: 'Experiência', href: '#experiencia' },
    { label: 'Gastronomia', href: '#gastronomia' },
    { label: 'Celebrações', href: '#celebracoes' },
    { label: 'Localização', href: '#localizacao' },
  ]

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(9,8,6,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,169,110,0.12)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex flex-col items-start">
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 300, letterSpacing: '0.18em', color: '#c9a96e', lineHeight: 1 }}>
              PICÓS
            </span>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.35em', color: '#8c7f68', marginTop: 2 }}>
              HOTEL
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.2em', color: '#8c7f68', textTransform: 'uppercase', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
                onMouseLeave={e => (e.currentTarget.style.color = '#8c7f68')}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#reserva"
              style={{
                fontFamily: 'var(--font-sans)', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.2em',
                color: '#090806', background: '#c9a96e', padding: '9px 20px', textTransform: 'uppercase',
                transition: 'background 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#e8c97a')}
              onMouseLeave={e => (e.currentTarget.style.background = '#c9a96e')}
            >
              Reservar
            </a>
          </div>

          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span style={{ display: 'block', width: 24, height: 1, background: '#c9a96e', transition: 'transform 0.3s', transform: menuOpen ? 'rotate(45deg) translate(2px, 2px)' : 'none' }} />
            <span style={{ display: 'block', width: 24, height: 1, background: '#c9a96e', opacity: menuOpen ? 0 : 1, transition: 'opacity 0.3s' }} />
            <span style={{ display: 'block', width: 24, height: 1, background: '#c9a96e', transition: 'transform 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(2px, -2px)' : 'none' }} />
          </button>
        </div>
      </nav>

      {/* Mobile fullscreen menu */}
      <div
        className="fixed inset-0 z-40 flex flex-col items-center justify-center md:hidden overflow-y-auto transition-all duration-500"
        style={{
          background: '#090806',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transform: menuOpen ? 'translateY(0)' : 'translateY(-20px)',
        }}
      >
        <div className="flex flex-col items-center gap-8">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 300, letterSpacing: '0.1em', color: '#f0ead8' }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#reserva"
            onClick={() => setMenuOpen(false)}
            style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.25em', color: '#090806', background: '#c9a96e', padding: '12px 32px', textTransform: 'uppercase', marginTop: 16 }}
          >
            Reservar
          </a>
        </div>
      </div>
    </>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const [loaded, setLoaded] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const img = imgRef.current
    if (img?.complete) setLoaded(true)
    else img?.addEventListener('load', () => setLoaded(true))
  }, [])

  useEffect(() => {
    const h = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <section className="relative w-full h-screen overflow-hidden grain" style={{ background: '#090806', height: '100svh' }}>
      <img
        ref={imgRef}
        src={IMG.hero}
        alt="Saguão elegante do Picos Hotel"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ transform: `scale(1.12) translateY(${scrollY * 0.35}px)`, transition: 'opacity 1.2s ease', opacity: loaded ? 1 : 0 }}
        loading="eager"
      />
      {/* Gradient overlays */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(9,8,6,0.35) 0%, rgba(9,8,6,0.1) 40%, rgba(9,8,6,0.7) 80%, rgba(9,8,6,1) 100%)', zIndex: 2 }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(9,8,6,0.5) 0%, transparent 60%)', zIndex: 2 }} />

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end pb-20 px-8 md:px-20 max-w-7xl mx-auto">
        <div className="mb-2" style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'translateY(0)' : 'translateY(20px)', transition: 'all 1.2s cubic-bezier(0.16,1,0.3,1) 0.3s' }}>
          <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.65rem', fontWeight: 500, letterSpacing: '0.4em', color: '#c9a96e', textTransform: 'uppercase' }}>
            Picos · Piauí · Brasil
          </span>
        </div>
        <h1
          style={{
            fontFamily: 'var(--font-display)', fontWeight: 300, lineHeight: 0.92, color: '#f0ead8',
            fontSize: 'clamp(3.5rem, 10vw, 8.5rem)',
            letterSpacing: '-0.01em',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 1.4s cubic-bezier(0.16,1,0.3,1) 0.5s',
          }}
        >
          Picós<br />
          <em style={{ fontStyle: 'italic', color: '#c9a96e', fontWeight: 300 }}>Hotel</em>
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, color: '#c9a96e88',
            fontSize: 'clamp(1rem, 2.5vw, 1.5rem)', marginTop: '1.5rem', lineHeight: 1.4,
            maxWidth: '400px',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 1.4s cubic-bezier(0.16,1,0.3,1) 0.9s',
          }}
        >
          Um lugar para chegar.<br />Um lugar para ficar.
        </p>

        <div
          className="flex flex-wrap gap-4 mt-10"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 1.4s cubic-bezier(0.16,1,0.3,1) 1.2s',
          }}
        >
          <a
            href="#reserva"
            data-cursor="OPEN"
            style={{
              fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.22em',
              color: '#090806', background: '#c9a96e', padding: '14px 32px', textTransform: 'uppercase',
              display: 'inline-block', transition: 'background 0.25s, transform 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#e8c97a'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#c9a96e'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            Reservar minha estadia
          </a>
          <a
            href="#hospedagem"
            style={{
              fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.22em',
              color: '#f0ead8', border: '1px solid rgba(240,234,216,0.25)', padding: '14px 32px', textTransform: 'uppercase',
              display: 'inline-block', transition: 'border-color 0.25s, transform 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = '#c9a96e'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(240,234,216,0.25)'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            Explorar o hotel
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 md:right-16 z-10 hidden sm:flex flex-col items-center gap-2" style={{ opacity: loaded ? 0.6 : 0, transition: 'opacity 1s ease 2s' }}>
        <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', letterSpacing: '0.3em', color: '#8c7f68', textTransform: 'uppercase', writingMode: 'vertical-rl' }}>
          Scroll
        </span>
        <div style={{ width: 1, height: 48, background: 'linear-gradient(to bottom, #c9a96e, transparent)' }} />
      </div>
    </section>
  )
}

// ─── Pausa editorial ──────────────────────────────────────────────────────────
function Pausa() {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref, 0.3)

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ height: '80vh', minHeight: 500 }}>
      <img
        src={IMG.chandelier}
        alt="Interior do Picos Hotel"
        className="parallax-img absolute inset-0 w-full h-full object-cover"
        style={{ transform: 'scale(1.12)' }}
        loading="lazy"
        data-cursor="EXPLORE"
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(9,8,6,0.85) 0%, rgba(9,8,6,0.4) 60%, rgba(9,8,6,0.1) 100%)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(9,8,6,0.8) 0%, transparent 30%, transparent 70%, rgba(9,8,6,0.9) 100%)' }} />

      <div className="absolute inset-0 flex items-center px-8 md:px-20 max-w-5xl">
        <div>
          <p className="reveal" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.4em', color: '#c9a96e', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
            Sobre o hotel
          </p>
          <h2
            className="reveal reveal-delay-1"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 300, color: '#f0ead8', lineHeight: 1.1, fontSize: 'clamp(2rem, 5vw, 4rem)', maxWidth: 560 }}
          >
            "Às vezes, tudo o que você precisa é
            <em style={{ fontStyle: 'italic', color: '#c9a96e' }}> chegar."</em>
          </h2>
          <p
            className="reveal reveal-delay-2"
            style={{ fontFamily: 'var(--font-sans)', fontWeight: 300, color: '#8c7f68', fontSize: '0.95rem', lineHeight: 1.8, maxWidth: 440, marginTop: '1.5rem' }}
          >
            O Picos Hotel é a referência em hospitalidade no coração do Piauí. Localizado na Av. Senador Helvídio Nunes, no bairro Boa Sorte, oferece estrutura completa para hóspedes em viagem de negócios, lazer ou celebração.
          </p>
          <div className="reveal reveal-delay-3 flex gap-6 sm:gap-10 mt-8">
            {[['4,3★', 'no Google'], ['1.000+', 'avaliações'], ['Picos', 'Piauí · Brasil']].map(([num, label]) => (
              <div key={num}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 300, color: '#c9a96e', lineHeight: 1 }}>{num}</p>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', letterSpacing: '0.2em', color: '#8c7f68', textTransform: 'uppercase', marginTop: 4 }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Hospedagem ───────────────────────────────────────────────────────────────
function Hospedagem() {
  const [active, setActive] = useState(0)
  const [modalSuite, setModalSuite] = useState<typeof SUITES[0] | null>(null)

  useEffect(() => {
    document.body.style.overflow = modalSuite ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [modalSuite])

  useEffect(() => {
    if (!modalSuite) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setModalSuite(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modalSuite])

  return (
    <section id="hospedagem" className="relative" style={{ background: '#090806', padding: '120px 0' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
          <div>
            <p className="reveal" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.4em', color: '#c9a96e', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Hospedagem
            </p>
            <h2 className="reveal reveal-delay-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, color: '#f0ead8', fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.05 }}>
              Escolha como você<br />
              <em style={{ fontStyle: 'italic', color: '#c9a96e' }}>quer ficar.</em>
            </h2>
          </div>
          <p className="reveal reveal-delay-2" style={{ fontFamily: 'var(--font-sans)', fontWeight: 300, color: '#8c7f68', fontSize: '0.9rem', lineHeight: 1.8, maxWidth: 320 }}>
            Quatro categorias de suítes, cada uma com uma identidade própria e atenção especial a cada detalhe.
          </p>
        </div>

        {/* Desktop: hover-driven full-bleed */}
        <div className="hidden md:grid grid-cols-2 gap-0" style={{ height: 580 }}>
          {/* Suite list */}
          <div className="flex flex-col justify-between pr-12 py-4 border-r" style={{ borderColor: '#2a2218' }}>
            {SUITES.map((s, i) => (
              <div
                key={s.id}
                className="group cursor-pointer"
                onMouseEnter={() => setActive(i)}
                onClick={() => setModalSuite(s)}
                style={{ padding: '24px 0', borderBottom: i < SUITES.length - 1 ? '1px solid #2a2218' : 'none', transition: 'padding-left 0.3s ease' }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', letterSpacing: '0.3em', color: active === i ? '#c9a96e' : '#3d3528', textTransform: 'uppercase', fontWeight: 500, transition: 'color 0.3s' }}>
                      0{i + 1}
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', fontWeight: 300, color: active === i ? '#f0ead8' : '#5a5040', marginTop: 4, lineHeight: 1, transition: 'color 0.3s' }}>
                      {s.name}
                    </h3>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.78rem', color: '#8c7f68', marginTop: 6, fontStyle: 'italic', opacity: active === i ? 1 : 0, transform: active === i ? 'translateX(0)' : 'translateX(-8px)', transition: 'all 0.3s ease' }}>
                      {s.tagline}
                    </p>
                  </div>
                  <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', letterSpacing: '0.2em', color: '#c9a96e', textTransform: 'uppercase', opacity: active === i ? 1 : 0, transition: 'opacity 0.3s' }}>
                    Ver suite →
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-3" style={{ opacity: active === i ? 1 : 0, transition: 'opacity 0.3s ease' }}>
                  {s.amenities.map(a => (
                    <span key={a} style={{ fontFamily: 'var(--font-sans)', fontSize: '0.58rem', letterSpacing: '0.12em', color: '#8c7f68', border: '1px solid #2a2218', padding: '3px 8px', textTransform: 'uppercase' }}>
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="relative overflow-hidden" style={{ background: '#131008' }} data-cursor="VIEW">
            {SUITES.map((s, i) => (
              <img
                key={s.id}
                src={s.image}
                alt={s.name}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ opacity: active === i ? 1 : 0, transform: active === i ? 'scale(1.0)' : 'scale(1.04)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
                loading="lazy"
              />
            ))}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(9,8,6,0.6) 0%, transparent 40%)' }} />
            <div
              className="absolute bottom-6 left-6 cursor-pointer"
              onClick={() => setModalSuite(SUITES[active])}
              style={{
                fontFamily: 'var(--font-sans)', fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.2em',
                color: '#090806', background: '#c9a96e', padding: '10px 20px', textTransform: 'uppercase',
              }}
            >
              Ver detalhes
            </div>
          </div>
        </div>

        {/* Mobile: horizontal scroll */}
        <div className="md:hidden flex gap-4 overflow-x-auto no-scrollbar pb-4" style={{ scrollSnapType: 'x proximity', scrollPaddingLeft: '24px' }}>
          {SUITES.map(s => (
            <div
              key={s.id}
              className="flex-shrink-0 w-[300px] cursor-pointer"
              style={{ scrollSnapAlign: 'start' }}
              onClick={() => setModalSuite(s)}
            >
              <div className="relative overflow-hidden" style={{ height: 240, background: '#131008' }}>
                <img src={s.image} alt={s.name} className="w-full h-full object-cover" loading="lazy" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(9,8,6,0.8) 0%, transparent 50%)' }} />
                <div className="absolute bottom-4 left-4">
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 300, color: '#f0ead8' }}>{s.name}</h3>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', color: '#c9a96e', marginTop: 4 }}>Ver detalhes →</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Suite modal */}
      {modalSuite && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          style={{ background: 'rgba(9,8,6,0.9)', backdropFilter: 'blur(12px)' }}
          onClick={() => setModalSuite(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-y-auto"
            style={{ background: '#131008', border: '1px solid #2a2218', maxHeight: '92vh', overscrollBehavior: 'contain' }}
            onClick={e => e.stopPropagation()}
          >
            <div className="relative" style={{ height: 'clamp(180px, 32vh, 300px)' }}>
              <img src={modalSuite.image} alt={modalSuite.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(19,16,8,1) 0%, transparent 60%)' }} />
              <button
                onClick={() => setModalSuite(null)}
                aria-label="Fechar"
                className="absolute top-4 right-4 z-10"
                style={{ color: '#f0ead8', fontSize: '1.5rem', background: 'rgba(9,8,6,0.6)', width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #2a2218', cursor: 'pointer' }}
              >
                ×
              </button>
            </div>
            <div className="p-6 md:p-8">
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', letterSpacing: '0.3em', color: '#c9a96e', textTransform: 'uppercase', fontWeight: 500 }}>Picos Hotel</p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 300, color: '#f0ead8', marginTop: 4 }}>{modalSuite.name}</h3>
              <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', color: '#c9a96e', fontSize: '1.1rem', marginTop: 4 }}>{modalSuite.tagline}</p>
              <p style={{ fontFamily: 'var(--font-sans)', fontWeight: 300, color: '#8c7f68', fontSize: '0.9rem', lineHeight: 1.8, marginTop: 16 }}>{modalSuite.description}</p>
              <div className="flex flex-wrap gap-2 mt-6 mb-8">
                {modalSuite.amenities.map(a => (
                  <span key={a} style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', letterSpacing: '0.12em', color: '#8c7f68', border: '1px solid #2a2218', padding: '5px 10px', textTransform: 'uppercase' }}>{a}</span>
                ))}
              </div>
              <a
                href={`https://wa.me/5589994474987?text=Olá! Gostaria de informações sobre a ${modalSuite.name} no Picos Hotel.`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: 'var(--font-sans)', fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.2em', color: '#090806', background: '#c9a96e', padding: '12px 28px', textTransform: 'uppercase', display: 'inline-block' }}
              >
                Consultar disponibilidade
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

// ─── Experiência (pool + day) ─────────────────────────────────────────────────
function Experiencia() {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref, 0.25)

  return (
    <section id="experiencia" ref={ref} className="relative overflow-hidden grain" style={{ minHeight: '80vh' }}>
      <img
        src={IMG.pool}
        alt="Piscina do Picos Hotel à noite"
        className="parallax-img absolute inset-0 w-full h-full object-cover"
        style={{ transform: 'scale(1.12)' }}
        loading="lazy"
        data-cursor="EXPLORE"
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(9,8,6,0.6) 0%, rgba(9,8,6,0.2) 40%, rgba(9,8,6,0.85) 100%)' }} />

      <div className="relative z-10 flex flex-col justify-between h-full px-8 md:px-20 py-20 max-w-7xl mx-auto min-h-[80vh]">
        <div>
          <p className="reveal" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.4em', color: '#c9a96e', textTransform: 'uppercase' }}>
            Experiência
          </p>
          <h2 className="reveal reveal-delay-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, color: '#f0ead8', fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', lineHeight: 1.05, marginTop: 12 }}>
            O seu dia<br />
            <em style={{ fontStyle: 'italic', color: '#c9a96e' }}>começa aqui.</em>
          </h2>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-3 gap-8 md:gap-16 max-w-xl">
          {[
            { word: 'Acorde.', sub: 'Café da manhã incluso' },
            { word: 'Respire.', sub: 'Piscina e lazer' },
            { word: 'Desfrute.', sub: 'Wi-Fi e estacionamento' },
          ].map((item, i) => (
            <div key={item.word} className={`reveal reveal-delay-${i + 2}`}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.2rem, 3vw, 1.8rem)', fontStyle: 'italic', fontWeight: 300, color: '#c9a96e', lineHeight: 1 }}>
                {item.word}
              </p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.65rem', letterSpacing: '0.12em', color: '#8c7f68', textTransform: 'uppercase', marginTop: 6 }}>
                {item.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Gastronomia ──────────────────────────────────────────────────────────────
function Gastronomia() {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref, 0.2)

  return (
    <section id="gastronomia" style={{ background: '#0d0b07', padding: '0 0 120px' }}>
      {/* Full-bleed parallax */}
      <div ref={ref as React.RefObject<HTMLDivElement>} className="relative overflow-hidden" style={{ height: '70vh', minHeight: 480 }}>
        <img
          src={IMG.restaurantHero}
          alt="Restaurante PH do Picos Hotel"
          className="parallax-img absolute inset-0 w-full h-full object-cover"
          style={{ transform: 'scale(1.12)' }}
          loading="lazy"
          data-cursor="EXPLORE"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(13,11,7,0.4) 0%, rgba(13,11,7,0.85) 100%)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(13,11,7,0.7) 0%, transparent 50%)' }} />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 max-w-7xl mx-auto">
          <p className="reveal" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.4em', color: '#c9a96e', textTransform: 'uppercase' }}>
            Gastronomia
          </p>
          <h2 className="reveal reveal-delay-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, color: '#f0ead8', fontSize: 'clamp(2rem, 5vw, 3.8rem)', lineHeight: 1.05, marginTop: 8 }}>
            Restaurante PH
          </h2>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 md:px-16 pt-16">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h3 className="reveal" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, color: '#c9a96e', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', lineHeight: 1.2 }}>
              "Nem toda experiência termina quando você sai do quarto."
            </h3>
            <p className="reveal reveal-delay-1" style={{ fontFamily: 'var(--font-sans)', fontWeight: 300, color: '#8c7f68', fontSize: '0.9rem', lineHeight: 1.9, marginTop: 20 }}>
              O Restaurante PH é parte fundamental da experiência Picos Hotel. Um espaço pensado para reunir hóspedes, moradores da cidade e quem aprecia uma boa gastronomia em um ambiente elegante.
            </p>
            <div className="reveal reveal-delay-2 flex flex-wrap gap-3 mt-8">
              <a
                href={`https://wa.me/5589994474987?text=Olá! Gostaria de informações sobre o Restaurante PH.`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: 'var(--font-sans)', fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.2em', color: '#090806', background: '#c9a96e', padding: '11px 24px', textTransform: 'uppercase', display: 'inline-block' }}
              >
                Conhecer o Restaurante PH
              </a>
              <a
                href={`https://wa.me/5589994474987?text=Olá! Gostaria de ver o cardápio do Restaurante PH.`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: 'var(--font-sans)', fontSize: '0.62rem', fontWeight: 500, letterSpacing: '0.2em', color: '#f0ead8', border: '1px solid #2a2218', padding: '11px 24px', textTransform: 'uppercase', display: 'inline-block' }}
              >
                Ver cardápio
              </a>
            </div>
          </div>
          <div className="reveal-right relative" style={{ height: 360, background: '#131008', overflow: 'hidden' }}>
            <img src={IMG.restaurantBar} alt="Bar do Restaurante PH" className="w-full h-full object-cover" loading="lazy" data-cursor="VIEW" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(13,11,7,0.6) 0%, transparent 50%)' }} />
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Celebrações ──────────────────────────────────────────────────────────────
function Celebracoes() {
  const [activeEvent, setActiveEvent] = useState(0)

  return (
    <section id="celebracoes" style={{ background: '#090806', padding: '120px 0' }}>
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="mb-16">
          <p className="reveal" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.4em', color: '#c9a96e', textTransform: 'uppercase', marginBottom: 12 }}>
            Celebra PH
          </p>
          <h2 className="reveal reveal-delay-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, color: '#f0ead8', fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.05 }}>
            Momentos importantes<br />
            <em style={{ fontStyle: 'italic', color: '#c9a96e' }}>merecem um lugar à altura.</em>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-0 items-stretch md:min-h-[500px]">
          {/* Event list */}
          <div className="flex flex-col justify-between md:border-r md:pr-16" style={{ borderColor: '#2a2218' }}>
            <div>
              <p className="reveal" style={{ fontFamily: 'var(--font-sans)', fontWeight: 300, color: '#8c7f68', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: 32 }}>
                O Celebra PH é o espaço de eventos do Picos Hotel — estruturado para receber celebrações de todos os tipos com elegância e atenção a cada detalhe.
              </p>
              {EVENTS.map((ev, i) => (
                <div
                  key={ev.id}
                  className="cursor-pointer"
                  style={{ padding: '18px 0', borderTop: '1px solid #2a2218', transition: 'padding-left 0.3s ease' }}
                  onMouseEnter={() => setActiveEvent(i)}
                  onClick={() => setActiveEvent(i)}
                >
                  <div className="flex items-center justify-between">
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 300, color: activeEvent === i ? '#f0ead8' : '#5a5040', transition: 'color 0.3s' }}>
                      {ev.label}
                    </h3>
                    <span style={{ color: '#c9a96e', opacity: activeEvent === i ? 1 : 0, transition: 'opacity 0.3s', fontSize: '0.8rem' }}>→</span>
                  </div>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.78rem', color: '#8c7f68', marginTop: 4, lineHeight: 1.6, maxHeight: activeEvent === i ? '8rem' : 0, overflow: 'hidden', opacity: activeEvent === i ? 1 : 0, transition: 'all 0.3s ease' }}>
                    {ev.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="reveal mt-8">
              <a
                href={`https://wa.me/5589994474987?text=Olá! Gostaria de informações sobre o Celebra PH para um evento.`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: 'var(--font-sans)', fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.2em', color: '#090806', background: '#c9a96e', padding: '12px 24px', textTransform: 'uppercase', display: 'inline-block' }}
              >
                Conhecer o Celebra PH
              </a>
            </div>
          </div>

          {/* Event image */}
          <div className="relative overflow-hidden hidden md:block" style={{ background: '#131008', marginLeft: 0 }} data-cursor="EXPLORE">
            {EVENTS.map((ev, i) => (
              <img
                key={ev.id}
                src={ev.image}
                alt={ev.label}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ opacity: activeEvent === i ? 1 : 0, transform: activeEvent === i ? 'scale(1.0)' : 'scale(1.04)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}
                loading="lazy"
              />
            ))}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(9,8,6,0.5) 0%, transparent 50%)' }} />
          </div>
        </div>

        {/* Mobile images */}
        <div className="md:hidden mt-8 grid grid-cols-2 gap-3">
          {EVENTS.slice(0, 2).map(ev => (
            <div key={ev.id} className="relative overflow-hidden" style={{ height: 200, background: '#131008' }}>
              <img src={ev.image} alt={ev.label} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0" style={{ background: 'rgba(9,8,6,0.4)' }} />
              <p className="absolute bottom-3 left-3" style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 300, color: '#f0ead8' }}>{ev.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Reviews ──────────────────────────────────────────────────────────────────
function Reviews() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % REVIEWS.length), 4500)
    return () => clearInterval(t)
  }, [])

  return (
    <section style={{ background: '#0d0b07', padding: '100px 0', borderTop: '1px solid #2a2218', borderBottom: '1px solid #2a2218' }}>
      <div className="max-w-5xl mx-auto px-8 md:px-16">
        <div className="flex flex-col md:flex-row md:items-center gap-12">
          {/* Stats */}
          <div className="flex-shrink-0 text-center">
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', fontWeight: 300, color: '#c9a96e', lineHeight: 1 }}>4,3</p>
            <div className="flex gap-1 justify-center mt-2">
              {[1,2,3,4].map(i => <span key={i} style={{ color: '#c9a96e', fontSize: '0.9rem' }}>★</span>)}
              <span style={{ color: '#3d3528', fontSize: '0.9rem' }}>★</span>
            </div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.58rem', letterSpacing: '0.2em', color: '#8c7f68', textTransform: 'uppercase', marginTop: 6 }}>1.000+ avaliações</p>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', letterSpacing: '0.15em', color: '#3d3528', textTransform: 'uppercase', marginTop: 2 }}>Google Reviews</p>
          </div>

          <div style={{ width: 1, height: 100, background: '#2a2218', flexShrink: 0 }} className="hidden md:block" />

          {/* Review carousel */}
          <div className="flex-1 relative overflow-hidden min-h-[260px] md:min-h-[180px]">
            <p className="reveal" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.4em', color: '#c9a96e', textTransform: 'uppercase', marginBottom: 16 }}>
              Quem passou por aqui conta.
            </p>
            {REVIEWS.map((r, i) => (
              <div
                key={i}
                className="absolute top-8 left-0 right-0"
                style={{ opacity: current === i ? 1 : 0, transform: current === i ? 'translateY(0)' : 'translateY(10px)', transition: 'all 0.6s ease' }}
              >
                <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, color: '#f0ead8', fontSize: '1.15rem', lineHeight: 1.6 }}>
                  "{r.text}"
                </p>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.65rem', color: '#8c7f68', marginTop: 12 }}>— {r.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="flex gap-2 mt-8 justify-end">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{ width: current === i ? 20 : 6, height: 2, background: current === i ? '#c9a96e' : '#2a2218', border: 'none', cursor: 'pointer', transition: 'all 0.3s ease' }}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Localização ──────────────────────────────────────────────────────────────
function Localizacao() {
  const ref = useRef<HTMLDivElement>(null)
  useParallax(ref as React.RefObject<HTMLElement>, 0.2)

  return (
    <section id="localizacao" style={{ background: '#090806', padding: '120px 0' }}>
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="reveal" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.4em', color: '#c9a96e', textTransform: 'uppercase', marginBottom: 12 }}>
              Localização
            </p>
            <h2 className="reveal reveal-delay-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, color: '#f0ead8', fontSize: 'clamp(2rem, 4vw, 3.2rem)', lineHeight: 1.1 }}>
              Picos<br />
              <em style={{ fontStyle: 'italic', color: '#c9a96e' }}>começa daqui.</em>
            </h2>
            <div className="reveal reveal-delay-2 mt-10 space-y-4">
              {[
                { label: 'Endereço', value: 'Av. Senador Helvídio Nunes, 400\nBoa Sorte — Picos/PI' },
                { label: 'Telefone', value: '(89) 99447-4987' },
                { label: 'WhatsApp', value: '(89) 99447-4987' },
              ].map(item => (
                <div key={item.label} style={{ borderBottom: '1px solid #2a2218', paddingBottom: 12 }}>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', letterSpacing: '0.25em', color: '#c9a96e', textTransform: 'uppercase', fontWeight: 500 }}>{item.label}</p>
                  <p style={{ fontFamily: 'var(--font-sans)', color: '#8c7f68', fontSize: '0.9rem', marginTop: 4, whiteSpace: 'pre-line' }}>{item.value}</p>
                </div>
              ))}
            </div>
            <div className="reveal reveal-delay-3 mt-8">
              <a
                href="https://maps.google.com/?q=Av.+Senador+Helvídio+Nunes,+400,+Boa+Sorte,+Picos,+PI"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontFamily: 'var(--font-sans)', fontSize: '0.62rem', fontWeight: 600, letterSpacing: '0.2em', color: '#090806', background: '#c9a96e', padding: '12px 24px', textTransform: 'uppercase', display: 'inline-block' }}
              >
                Como chegar
              </a>
            </div>
          </div>

          {/* Map embed placeholder with city image */}
          <div ref={ref} className="reveal-right relative overflow-hidden" style={{ height: 420, background: '#131008' }} data-cursor="EXPLORE">
            <img src={IMG.city} alt="Picos, Piauí" className="parallax-img w-full h-full object-cover" style={{ transform: 'scale(1.12)' }} loading="lazy" />
            <div className="absolute inset-0" style={{ background: 'rgba(9,8,6,0.5)' }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <a
                href="https://maps.google.com/?q=Av.+Senador+Helvídio+Nunes,+400,+Boa+Sorte,+Picos,+PI"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3"
              >
                <div style={{ width: 48, height: 48, border: '1px solid #c9a96e', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="1.5">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </div>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', letterSpacing: '0.2em', color: '#c9a96e', textTransform: 'uppercase' }}>Ver no mapa</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Reserva ──────────────────────────────────────────────────────────────────
function Reserva() {
  const [form, setForm] = useState({ checkin: '', checkout: '', guests: '1', suite: '' })
  const ref = useRef<HTMLElement>(null)
  useParallax(ref, 0.25)

  const waMessage = `Olá! Gostaria de reservar uma estadia no Picos Hotel.%0ACheck-in: ${form.checkin || 'a combinar'}%0ACheck-out: ${form.checkout || 'a combinar'}%0AHóspedes: ${form.guests}%0ASuíte: ${form.suite || 'a definir'}`

  return (
    <section id="reserva" ref={ref} className="relative overflow-hidden grain" style={{ minHeight: '90vh' }}>
      <img
        src={IMG.outdoor}
        alt="Área externa do Picos Hotel"
        className="parallax-img absolute inset-0 w-full h-full object-cover"
        style={{ transform: 'scale(1.12)' }}
        loading="lazy"
      />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(9,8,6,0.95) 0%, rgba(9,8,6,0.7) 50%, rgba(9,8,6,0.85) 100%)' }} />

      <div className="relative z-10 flex items-center justify-center min-h-[90vh] px-6">
        <div className="w-full max-w-2xl">
          <p className="reveal text-center" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.4em', color: '#c9a96e', textTransform: 'uppercase', marginBottom: 16 }}>
            Reservas
          </p>
          <h2 className="reveal reveal-delay-1 text-center" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, color: '#f0ead8', fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.05, marginBottom: 8 }}>
            Sua próxima estadia
          </h2>
          <h2 className="reveal reveal-delay-2 text-center" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, color: '#c9a96e', fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.05, marginBottom: 40 }}>
            começa aqui.
          </h2>

          <div
            className="reveal reveal-delay-3 p-6 md:p-10"
            style={{ background: 'rgba(13,11,7,0.85)', backdropFilter: 'blur(20px)', border: '1px solid rgba(201,169,110,0.15)' }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', letterSpacing: '0.25em', color: '#c9a96e', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Check-in</label>
                <input
                  type="date"
                  value={form.checkin}
                  onChange={e => setForm({ ...form, checkin: e.target.value })}
                  style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid #2a2218', color: '#f0ead8', padding: '10px 14px', fontFamily: 'var(--font-sans)', fontSize: '0.85rem', outline: 'none', colorScheme: 'dark' }}
                />
              </div>
              <div>
                <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', letterSpacing: '0.25em', color: '#c9a96e', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Check-out</label>
                <input
                  type="date"
                  value={form.checkout}
                  onChange={e => setForm({ ...form, checkout: e.target.value })}
                  style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid #2a2218', color: '#f0ead8', padding: '10px 14px', fontFamily: 'var(--font-sans)', fontSize: '0.85rem', outline: 'none', colorScheme: 'dark' }}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div>
                <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', letterSpacing: '0.25em', color: '#c9a96e', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Hóspedes</label>
                <select
                  value={form.guests}
                  onChange={e => setForm({ ...form, guests: e.target.value })}
                  style={{ width: '100%', background: '#131008', border: '1px solid #2a2218', color: '#f0ead8', padding: '10px 14px', fontFamily: 'var(--font-sans)', fontSize: '0.85rem', outline: 'none' }}
                >
                  {[1,2,3,4].map(n => <option key={n} value={n}>{n} hóspede{n > 1 ? 's' : ''}</option>)}
                </select>
              </div>
              <div>
                <label style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', letterSpacing: '0.25em', color: '#c9a96e', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Suíte</label>
                <select
                  value={form.suite}
                  onChange={e => setForm({ ...form, suite: e.target.value })}
                  style={{ width: '100%', background: '#131008', border: '1px solid #2a2218', color: form.suite ? '#f0ead8' : '#8c7f68', padding: '10px 14px', fontFamily: 'var(--font-sans)', fontSize: '0.85rem', outline: 'none' }}
                >
                  <option value="">Qualquer suíte</option>
                  {SUITES.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                </select>
              </div>
            </div>
            <a
              href={`https://wa.me/5589994474987?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'block', width: '100%', textAlign: 'center', fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.22em', color: '#090806', background: '#c9a96e', padding: '15px 24px', textTransform: 'uppercase', transition: 'background 0.25s' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#e8c97a')}
              onMouseLeave={e => (e.currentTarget.style.background = '#c9a96e')}
            >
              Consultar disponibilidade
            </a>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', color: '#3d3528', textAlign: 'center', marginTop: 12, letterSpacing: '0.05em' }}>
              Você será redirecionado para o WhatsApp do hotel
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── CTA Final ────────────────────────────────────────────────────────────────
function CTAFinal() {
  const ref = useRef<HTMLElement>(null)
  useParallax(ref, 0.3)

  return (
    <section ref={ref} className="relative overflow-hidden grain" style={{ height: '70svh', minHeight: 500 }}>
      <img
        src={IMG.lobby}
        alt="Picos Hotel"
        className="parallax-img absolute inset-0 w-full h-full object-cover"
        style={{ transform: 'scale(1.12)' }}
        loading="lazy"
      />
      <div className="absolute inset-0" style={{ background: 'rgba(9,8,6,0.75)' }} />

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <p className="reveal" style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', fontWeight: 500, letterSpacing: '0.4em', color: '#c9a96e', textTransform: 'uppercase', marginBottom: 16 }}>
          Picós Hotel · Picos, PI
        </p>
        <h2 className="reveal reveal-delay-1" style={{ fontFamily: 'var(--font-display)', fontWeight: 300, color: '#f0ead8', fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1.05 }}>
          Seu quarto está
        </h2>
        <h2 className="reveal reveal-delay-2" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontWeight: 300, color: '#c9a96e', fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1.05, marginBottom: 36 }}>
          esperando.
        </h2>
        <div className="reveal reveal-delay-3 flex flex-wrap gap-4 justify-center">
          <a
            href="#reserva"
            style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.22em', color: '#090806', background: '#c9a96e', padding: '14px 32px', textTransform: 'uppercase', display: 'inline-block' }}
          >
            Reservar minha estadia
          </a>
          <a
            href="https://wa.me/5589994474987?text=Olá! Gostaria de informações sobre o Picos Hotel."
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: 'var(--font-sans)', fontSize: '0.68rem', fontWeight: 500, letterSpacing: '0.22em', color: '#f0ead8', border: '1px solid rgba(240,234,216,0.3)', padding: '14px 32px', textTransform: 'uppercase', display: 'inline-block' }}
          >
            Falar com o hotel
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: '#05040302', borderTop: '1px solid #2a2218', padding: '60px 0 32px' }}>
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Logo */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4">
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 300, letterSpacing: '0.18em', color: '#c9a96e', lineHeight: 1 }}>PICÓS</p>
              <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', fontWeight: 500, letterSpacing: '0.35em', color: '#8c7f68', marginTop: 2 }}>HOTEL</p>
            </div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.75rem', color: '#8c7f68', lineHeight: 1.8, fontWeight: 300 }}>
              Av. Senador Helvídio Nunes, 400<br />Boa Sorte — Picos/PI
            </p>
          </div>

          {/* Hotel */}
          <div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', letterSpacing: '0.3em', color: '#c9a96e', textTransform: 'uppercase', fontWeight: 500, marginBottom: 16 }}>Hotel</p>
            {[{ label: 'Hospedagem', href: '#hospedagem' }, { label: 'Experiência', href: '#experiencia' }, { label: 'Localização', href: '#localizacao' }, { label: 'Reservar', href: '#reserva' }].map(l => (
              <a key={l.label} href={l.href} style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: '#8c7f68', marginBottom: 8, fontWeight: 300, textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
                onMouseLeave={e => (e.currentTarget.style.color = '#8c7f68')}
              >{l.label}</a>
            ))}
          </div>

          {/* Serviços */}
          <div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', letterSpacing: '0.3em', color: '#c9a96e', textTransform: 'uppercase', fontWeight: 500, marginBottom: 16 }}>Serviços</p>
            {['Restaurante PH', 'Celebra PH', 'Eventos'].map(l => (
              <a key={l} href="#gastronomia" style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: '#8c7f68', marginBottom: 8, fontWeight: 300, textDecoration: 'none' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
                onMouseLeave={e => (e.currentTarget.style.color = '#8c7f68')}
              >{l}</a>
            ))}
          </div>

          {/* Contato */}
          <div>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.55rem', letterSpacing: '0.3em', color: '#c9a96e', textTransform: 'uppercase', fontWeight: 500, marginBottom: 16 }}>Contato</p>
            <a href="tel:+5589994474987" style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: '#8c7f68', marginBottom: 8, fontWeight: 300, textDecoration: 'none' }}>
              (89) 99447-4987
            </a>
            <a
              href="https://wa.me/5589994474987"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: '#8c7f68', marginBottom: 8, fontWeight: 300, textDecoration: 'none' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
              onMouseLeave={e => (e.currentTarget.style.color = '#8c7f68')}
            >
              WhatsApp
            </a>
            <a
              href="https://maps.google.com/?q=Av.+Senador+Helvídio+Nunes,+400,+Boa+Sorte,+Picos,+PI"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: 'block', fontFamily: 'var(--font-sans)', fontSize: '0.8rem', color: '#8c7f68', fontWeight: 300, textDecoration: 'none' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
              onMouseLeave={e => (e.currentTarget.style.color = '#8c7f68')}
            >
              Ver no mapa
            </a>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #2a2218', paddingTop: 24, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', color: '#3d3528', letterSpacing: '0.1em' }}>
            © {new Date().getFullYear()} Picos Hotel · Todos os direitos reservados
          </p>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', color: '#3d3528', letterSpacing: '0.1em' }}>
            Picos · Piauí · Brasil
          </p>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '0.6rem', color: '#3d3528', letterSpacing: '0.1em' }}>
            Desenvolvido por <a href="https://noriondev.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ color: '#c9a96e', fontWeight: 600, letterSpacing: '0.15em', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={e => (e.currentTarget.style.color = '#e8c97a')} onMouseLeave={e => (e.currentTarget.style.color = '#c9a96e')}>NORION</a>
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── WhatsApp floating button ─────────────────────────────────────────────────
function WhatsAppFloat() {
  const [open, setOpen] = useState(false)

  const messages = [
    { label: 'Hospedagem', msg: 'Olá! Gostaria de informações sobre hospedagem no Picos Hotel.' },
    { label: 'Restaurante PH', msg: 'Olá! Gostaria de informações sobre o Restaurante PH.' },
    { label: 'Celebra PH', msg: 'Olá! Gostaria de informações sobre o Celebra PH para um evento.' },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div style={{ background: '#131008', border: '1px solid #2a2218', padding: '12px', display: 'flex', flexDirection: 'column', gap: 8, minWidth: 200 }}>
          {messages.map(m => (
            <a
              key={m.label}
              href={`https://wa.me/5589994474987?text=${encodeURIComponent(m.msg)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '0.7rem', color: '#8c7f68', textDecoration: 'none', padding: '6px 8px', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#c9a96e')}
              onMouseLeave={e => (e.currentTarget.style.color = '#8c7f68')}
            >
              {m.label} →
            </a>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Falar com o hotel no WhatsApp"
        style={{
          width: 52, height: 52, borderRadius: '50%', background: '#c9a96e', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(201,169,110,0.3)', transition: 'transform 0.2s, background 0.2s',
          transform: open ? 'rotate(45deg)' : 'rotate(0)',
        }}
        onMouseEnter={e => (e.currentTarget.style.background = '#e8c97a')}
        onMouseLeave={e => (e.currentTarget.style.background = '#c9a96e')}
      >
        {open ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#090806" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#090806">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.121 1.532 5.852L0 24l6.305-1.512A11.946 11.946 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.796 9.796 0 01-5.003-1.373l-.359-.213-3.742.896.952-3.638-.235-.373A9.784 9.784 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
          </svg>
        )}
      </button>
    </div>
  )
}

// ─── Scroll progress bar ──────────────────────────────────────────────────────
function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const h = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0)
    }
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])
  return (
    <div className="fixed top-0 left-0 right-0 z-[60]" style={{ height: 2, background: 'transparent' }}>
      <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(to right, #c9a96e, #e8c97a)', transition: 'width 0.1s linear' }} />
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  useReveal()

  return (
    <>
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Pausa />
        <Hospedagem />
        <Experiencia />
        <Gastronomia />
        <Celebracoes />
        <Reviews />
        <Localizacao />
        <Reserva />
        <CTAFinal />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
