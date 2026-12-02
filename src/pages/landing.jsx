import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Building2,
  FileCheck2,
  Fingerprint,
  History,
  LockKeyhole,
  PackageCheck,
  QrCode,
  ShieldCheck,
  Wrench,
} from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useApp } from "../App"
import { InteractiveTileField } from "../components/interactive-tile-field"
import architectureArtwork from "../assets/uams-architecture.png"

const services = [
  {
    icon: PackageCheck,
    title: "Receive with confidence",
    description:
      "Capture goods received, supplier details and line items in a clear, reviewable record.",
  },
  {
    icon: QrCode,
    title: "Give every asset an identity",
    description:
      "Create PAIN records and barcode or QR labels for reliable lookup throughout the lifecycle.",
  },
  {
    icon: History,
    title: "Keep custody connected",
    description:
      "Record authorized issues, signed receipts, movements and the people responsible.",
  },
  {
    icon: Wrench,
    title: "Care for the whole lifecycle",
    description:
      "Follow maintenance, insurance, valuation and controlled disposal in one connected history.",
  },
]

const lifecycle = [
  [
    "01",
    "Receive",
    "Goods intake and SRV",
    "Store Officers record the receipt, supplier details and line items in a draft voucher.",
  ],
  [
    "02",
    "Identify",
    "PAIN, barcode and QR",
    "The approved receipt creates a unique asset identity for tag inscription and lookup.",
  ],
  [
    "03",
    "Issue",
    "SIV and signed receipt",
    "An approved issue and custodian confirmation establish the asset's destination and service record.",
  ],
  [
    "04",
    "Manage",
    "Custody and maintenance",
    "Authorized teams record movement, maintenance, insurance and changes in asset condition.",
  ],
  [
    "05",
    "Account",
    "Depreciation and insurance",
    "Finance teams maintain valuation records and review asset coverage over time.",
  ],
  [
    "06",
    "Dispose",
    "Survey and authorization",
    "Survey and separate approvals support controlled write-off and disposal.",
  ],
]

const roles = [
  "Store Officer",
  "Works Inspection Officer",
  "Departmental Custodian",
  "Bursary Asset Accountant",
  "Board of Survey Member",
  "Internal Auditor",
  "Bursar",
  "Vice-Chancellor",
  "System Administrator",
]

const governance = [
  {
    icon: Fingerprint,
    title: "Separation of duties",
    text: "Voucher creators cannot approve their own SRV or SIV. Operational permissions stay role-specific.",
  },
  {
    icon: FileCheck2,
    title: "Controlled authorization",
    text: "Write-off requires separate Bursar and Vice-Chancellor approval before disposal can proceed.",
  },
  {
    icon: ShieldCheck,
    title: "Independent assurance",
    text: "Auditors review activity history and physical checks without changing operational records.",
  },
]

function Brand({ inverse = false }) {
  return (
    <Link
      to="/"
      className={`uams-brand ${inverse ? "uams-brand-inverse" : ""}`}
      aria-label="FUNAAB UAMS home"
    >
      <span className="uams-brand-mark">
        <PackageCheck className="size-[18px]" />
      </span>
      <span className="uams-brand-copy">
        <span>FUNAAB UAMS</span>
        <small>UNIVERSITY ASSET MANAGEMENT</small>
      </span>
    </Link>
  )
}

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    if (!("IntersectionObserver" in window)) {
      element.classList.add("is-visible")
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible")
          observer.unobserve(element)
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`uams-reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` }}
    >
      {children}
    </div>
  )
}

function HeroVisual({ scrollYProgress }) {
  const reduceMotion = useReducedMotion()
  const artY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  const moveWithPointer = (event) => {
    if (reduceMotion || event.pointerType === "touch") return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    event.currentTarget.style.setProperty("--scene-x", `${x * 12}px`)
    event.currentTarget.style.setProperty("--scene-y", `${y * 12}px`)
  }

  const resetPointer = (event) => {
    event.currentTarget.style.setProperty("--scene-x", "0px")
    event.currentTarget.style.setProperty("--scene-y", "0px")
  }

  return (
    <div
      className="uams-hero-visual"
      onPointerMove={moveWithPointer}
      onPointerLeave={resetPointer}
    >
      <div className="uams-hero-visual-label">
        <span className="uams-live-dot" />
        THE UNIVERSITY ASSET RECORD
        <span className="ml-auto">01 — 06</span>
      </div>
      <div className="uams-hero-art-frame">
        <div className="uams-hero-art-glow" />
        <InteractiveTileField className="uams-hero-grid" />
        <motion.img
          src={architectureArtwork}
          alt=""
          className="uams-hero-art"
          style={{
            y: reduceMotion ? 0 : artY,
            scale: reduceMotion ? 1 : artScale,
          }}
          draggable="false"
        />
        <div className="uams-art-crosshair uams-art-crosshair-one" />
        <div className="uams-art-crosshair uams-art-crosshair-two" />
        <div className="uams-art-note uams-art-note-top">
          <Boxes className="size-3.5" />
          <span>ONE CONNECTED RECORD</span>
        </div>
        <div className="uams-art-note uams-art-note-bottom">
          <span className="uams-art-note-line" />
          <span>RECEIVE → IDENTIFY → CARE → ACCOUNT</span>
        </div>
      </div>
      <div className="uams-float-card uams-float-card-left">
        <span className="uams-float-icon"><QrCode className="size-4" /></span>
        <span><small>ASSET IDENTITY</small><strong>PAIN · QR · BARCODE</strong></span>
      </div>
      <div className="uams-float-card uams-float-card-right">
        <span className="uams-float-status"><ShieldCheck className="size-4" /></span>
        <span><small>RECORD STATUS</small><strong>Accountable by design</strong></span>
      </div>
      <div className="uams-hero-visual-foot">
        <span>FUNAAB / INSTITUTIONAL PLATFORM</span>
        <span>ABK · NIGERIA</span>
      </div>
    </div>
  )
}

function ProductWindow() {
  const actions = [
    ["ASSET REGISTER", "Browse authorized records", Boxes],
    ["INTAKE & SRV", "Record goods received", PackageCheck],
    ["CUSTODY & MOVEMENT", "Follow authorized handoffs", History],
    ["MAINTENANCE", "Record service activity", Wrench],
  ]

  return (
    <div className="uams-product-window">
      <div className="uams-window-topbar">
        <span className="uams-window-lights"><i /><i /><i /></span>
        <span className="uams-window-address">Asset management workspace</span>
        <span className="uams-window-state">AUTHORIZED</span>
      </div>
      <div className="uams-window-header">
        <span className="uams-window-mark"><PackageCheck className="size-4" /></span>
        <span><small>FUNAAB UAMS</small><strong>Institutional asset register</strong></span>
        <ArrowUpRight className="ml-auto size-4 text-[#8491a8]" />
      </div>
      <div className="uams-window-body">
        <div className="uams-window-sidebar">
          {[Boxes, PackageCheck, QrCode, History, ShieldCheck].map((Icon, index) => (
            <span className={index === 1 ? "is-active" : ""} key={index}>
              <Icon className="size-[15px]" />
            </span>
          ))}
        </div>
        <div className="uams-window-content">
          <div className="uams-window-title">
            <span><small>AUTHORIZED WORKSPACE</small><strong>Asset management</strong></span>
            <span className="uams-window-search">Search records <span>⌕</span></span>
          </div>
          <div className="uams-window-actions">
            {actions.map(([eyebrow, title, Icon], index) => (
              <div className={`uams-window-action ${index === 0 ? "is-featured" : ""}`} key={title}>
                <span><Icon className="size-4" /></span>
                <span><small>{eyebrow}</small><strong>{title}</strong></span>
                <ArrowRight className="ml-auto size-3.5 text-[#8c98ab]" />
              </div>
            ))}
          </div>
          <div className="uams-window-lifecycle">
            <div className="uams-window-lifecycle-title">
              <strong>Asset lifecycle</strong>
              <small>RECEIPT TO DISPOSAL</small>
            </div>
            <div className="uams-window-track">
              {["SRV", "PAIN", "SIV", "CUSTODY", "SERVICE", "SURVEY"].map((step, index) => (
                <span key={step}><i className={index < 3 ? "is-complete" : ""} /><small>{step}</small></span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function LandingPage() {
  const { user } = useApp()
  const [activeStage, setActiveStage] = useState(0)
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  const accessPath = user ? "/dashboard" : "/login"
  const accessLabel = user ? "Open dashboard" : "Sign in to UAMS"

  return (
    <div className="uams-landing min-h-screen">
      <header className="uams-site-header">
        <div className="uams-site-header-inner">
          <Brand inverse />
          <nav aria-label="Main navigation" className="uams-desktop-nav">
            <a href="#platform">Platform</a>
            <a href="#lifecycle">Lifecycle</a>
            <a href="#governance">Governance</a>
            <a href="#roles">Roles</a>
          </nav>
          <Link to={accessPath} className="uams-header-cta">
            <LockKeyhole className="size-3.5" />
            {accessLabel}
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
        <nav aria-label="Mobile navigation" className="uams-mobile-nav">
          <a href="#platform">Platform</a>
          <a href="#lifecycle">Lifecycle</a>
          <a href="#governance">Governance</a>
          <a href="#roles">Roles</a>
        </nav>
      </header>

      <main>
        <section id="top" className="uams-cinematic-hero" ref={heroRef}>
          <div className="uams-hero-orb uams-hero-orb-one" />
          <div className="uams-hero-orb uams-hero-orb-two" />
          <div className="uams-hero-inner">
            <div className="uams-hero-copy">
              <Reveal>
                <div className="uams-eyebrow uams-hero-eyebrow">
                  <Building2 className="size-4" />
                  FUNAAB · INSTITUTIONAL PLATFORM
                </div>
                <h1>
                  Every asset has
                  <span>a story.</span>
                  <span className="uams-hero-heading-outline">Keep the whole record.</span>
                </h1>
                <p className="uams-hero-description">
                  One connected system for the way university property is received,
                  identified, cared for and accounted for.
                </p>
                <div className="uams-hero-actions">
                  <Link to={accessPath} className="uams-primary-cta">
                    {accessLabel}
                    <ArrowRight className="size-4" />
                  </Link>
                  <a href="#platform" className="uams-text-cta">
                    Discover UAMS <ArrowDown className="size-4" />
                  </a>
                </div>
                <div className="uams-hero-proof">
                  <span><ShieldCheck className="size-4" /> ROLE-BASED ACCESS</span>
                  <i />
                  <span>BUILT FOR FUNAAB</span>
                </div>
              </Reveal>
            </div>
            <Reveal className="uams-hero-art-reveal" delay={140}>
              <HeroVisual scrollYProgress={scrollYProgress} />
            </Reveal>
          </div>
          <a className="uams-scroll-cue" href="#about" aria-label="Scroll to discover">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown className="size-4" />
          </a>
          <span className="uams-hero-index">01 / THE UAMS EXPERIENCE</span>
        </section>

        <div className="uams-process-ribbon" aria-label="Asset process">
          <div className="uams-process-ribbon-track">
            {[0, 1].map((iteration) => (
              <span className="uams-process-ribbon-set" key={iteration}>
                {["RECEIVE", "IDENTIFY", "ISSUE", "CARE", "ACCOUNT", "ASSURE"].map((word) => (
                  <span key={`${iteration}-${word}`}>{word}<i>✳</i></span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <section id="about" className="uams-intro-section">
          <div className="uams-section-container uams-intro-grid">
            <Reveal>
              <p className="uams-eyebrow uams-eyebrow-blue">01 / A CLEARER WAY TO SEE IT</p>
              <h2 className="uams-display-heading">
                Good stewardship
                <span>starts with a full picture.</span>
              </h2>
            </Reveal>
            <Reveal delay={90}>
              <p className="uams-intro-copy">
                From the moment an asset arrives to the day it leaves service,
                every handoff matters. UAMS brings the people, approvals and
                records behind that journey into one accountable workspace.
              </p>
              <a className="uams-inline-link" href="#lifecycle">
                Follow an asset through its lifecycle <ArrowRight className="size-4" />
              </a>
            </Reveal>
          </div>
        </section>

        <section id="platform" className="uams-platform-section">
          <div className="uams-section-container">
            <div className="uams-platform-heading">
              <Reveal>
                <p className="uams-eyebrow">02 / ONE CONNECTED PLATFORM</p>
                <h2 className="uams-display-heading">
                  Not just a register.
                  <span>The whole story.</span>
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p>
                  The right context for each responsibility, with a record that
                  stays connected at every step.
                </p>
              </Reveal>
            </div>
            <Reveal className="uams-product-showcase" delay={140}>
              <div className="uams-showcase-caption">
                <span>FUNAAB UAMS</span>
                <span>ASSET MANAGEMENT / WORKSPACE</span>
              </div>
              <ProductWindow />
              <div className="uams-showcase-index">THE RECORD, IN CONTEXT <ArrowUpRight className="size-4" /></div>
            </Reveal>
            <div className="uams-feature-grid">
              {services.map(({ icon: Icon, title, description }, index) => (
                <Reveal key={title} delay={index * 65}>
                  <article className="uams-feature-card">
                    <div className="uams-feature-topline">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <Icon className="uams-feature-icon size-5" />
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <span className="uams-feature-arrow"><ArrowUpRight className="size-4" /></span>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="lifecycle" className="uams-lifecycle-section">
          <div className="uams-section-container">
            <div className="uams-lifecycle-heading">
              <Reveal>
                <p className="uams-eyebrow uams-eyebrow-blue">03 / A RECORD THAT MOVES WITH IT</p>
                <h2 className="uams-display-heading">
                  From delivery
                  <span>to its next chapter.</span>
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <p>
                  Select a stage to see the responsibility and record behind each
                  controlled handoff.
                </p>
              </Reveal>
            </div>
            <Reveal className="uams-lifecycle-experience" delay={120}>
              <div className="uams-lifecycle-rail" aria-hidden="true">
                {lifecycle.map(([number, title], index) => (
                  <span className={index <= activeStage ? "is-active" : ""} key={number}>
                    <i />
                    <small>{title}</small>
                  </span>
                ))}
              </div>
              <div className="uams-lifecycle-cards" aria-label="Asset lifecycle stages">
                {lifecycle.map(([number, title, detail], index) => (
                  <button
                    className={`uams-lifecycle-card ${activeStage === index ? "is-active" : ""}`}
                    key={number}
                    type="button"
                    aria-pressed={activeStage === index}
                    onClick={() => setActiveStage(index)}
                  >
                    <span>{number}</span>
                    <strong>{title}</strong>
                    <small>{detail}</small>
                    <ArrowUpRight className="uams-lifecycle-card-arrow size-4" />
                  </button>
                ))}
              </div>
              <div className="uams-lifecycle-detail" aria-live="polite">
                <span><span className="uams-live-dot" /> CONTROL POINT / {lifecycle[activeStage][2]}</span>
                <p key={lifecycle[activeStage][0]}>{lifecycle[activeStage][3]}</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="governance" className="uams-governance-section">
          <div className="uams-section-container uams-governance-grid">
            <Reveal>
              <p className="uams-eyebrow">04 / ACCOUNTABILITY BY DESIGN</p>
              <h2 className="uams-display-heading">
                Clear roles.
                <span>Confident decisions.</span>
              </h2>
              <p className="uams-governance-intro">
                Strong records come from clear responsibilities and approvals
        across every part of the asset lifecycle.
              </p>
              <Link to={accessPath} className="uams-dark-cta">
                Enter your workspace <ArrowRight className="size-4" />
              </Link>
            </Reveal>
            <div className="uams-governance-list">
              {governance.map(({ icon: Icon, title, text }, index) => (
                <Reveal key={title} delay={index * 80}>
                  <article className="uams-governance-item">
                    <span className="uams-governance-icon"><Icon className="size-5" /></span>
                    <div><h3>{title}</h3><p>{text}</p></div>
                    <span className="uams-governance-number">{String(index + 1).padStart(2, "0")}</span>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="roles" className="uams-roles-section">
          <div className="uams-section-container uams-roles-grid">
            <Reveal>
              <p className="uams-eyebrow uams-eyebrow-blue">05 / PURPOSE-BUILT ACCESS</p>
              <h2 className="uams-display-heading">
                The right view
                <span>for every role.</span>
              </h2>
              <p className="uams-roles-intro">
                People see the records and actions required for their work.
                Administration never automatically grants operational authority.
              </p>
            </Reveal>
            <div className="uams-role-list">
              {roles.map((role, index) => (
                <Reveal key={role} delay={(index % 5) * 45}>
                  <div className="uams-role-item">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{role}</strong>
                    <ArrowUpRight className="size-4" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="uams-final-section">
          <div className="uams-section-container">
            <Reveal>
              <div className="uams-final-panel">
                <div className="uams-final-orbit uams-final-orbit-one" />
                <div className="uams-final-orbit uams-final-orbit-two" />
                <div className="uams-final-content">
                  <p className="uams-eyebrow">FEDERAL UNIVERSITY OF AGRICULTURE, ABEOKUTA</p>
                  <h2>Make every asset count.</h2>
                  <p>A clearer record. A more accountable university.</p>
                  <Link to={accessPath} className="uams-primary-cta uams-final-cta">
                    {accessLabel} <ArrowRight className="size-4" />
                  </Link>
                </div>
                <div className="uams-final-mark"><PackageCheck className="size-8" /></div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="uams-site-footer">
        <div className="uams-section-container uams-footer-inner">
          <Brand inverse />
          <p>One institution. One connected asset record.</p>
          <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }) }}>
            BACK TO TOP <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </footer>
    </div>
  )
}
