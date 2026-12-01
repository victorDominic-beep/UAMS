import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowRight,
  BarChart3,
  Boxes,
  Building2,
  CheckCircle2,
  FileCheck2,
  Fingerprint,
  History,
  LockKeyhole,
  PackageCheck,
  QrCode,
  ScanLine,
  ShieldCheck,
  Wrench,
} from "lucide-react"
import { useApp } from "../App"

const services = [
  {
    icon: PackageCheck,
    title: "Intake and control",
    description:
      "Record goods received, prepare SRVs and preserve the evidence behind every acquisition.",
  },
  {
    icon: QrCode,
    title: "Identity and custody",
    description:
      "Create PAIN records, print barcode and QR labels, issue through SIVs and track custody.",
  },
  {
    icon: Wrench,
    title: "Lifecycle management",
    description:
      "Follow maintenance, transfers, insurance and asset condition from store to service.",
  },
  {
    icon: BarChart3,
    title: "Financial accountability",
    description:
      "Reconcile invoices, calculate depreciation and retain disposal gain or loss information.",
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

function Brand() {
  return (
    <Link
      to="/"
      className="flex items-center gap-3"
      aria-label="FUNAAB UAMS home"
    >
      <span className="grid size-9 place-items-center rounded-md bg-navy text-white">
        <PackageCheck className="size-5" />
      </span>
      <span>
        <span className="block text-sm font-bold tracking-wide text-navy">
          FUNAAB UAMS
        </span>
        <span className="block text-[11px] text-muted-foreground">
          University Asset Management System
        </span>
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
      { threshold: 0.01, rootMargin: "0px" },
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

function PreviewPanel() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="uams-preview overflow-hidden rounded-lg border border-[#ccd7e4] bg-white shadow-[0_22px_55px_rgba(17,43,73,0.14)]">
        <div className="flex h-14 items-center justify-between border-b border-[#d9e2ec] px-4 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded bg-navy text-white">
              <PackageCheck className="size-4" />
            </span>
            <div className="min-w-0">
              <div className="truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-[#64758a]">
                FUNAAB UAMS
              </div>
              <div className="truncate text-xs font-semibold text-[#172b43]">
                Asset management workspace
              </div>
            </div>
          </div>
          <span className="ml-2 shrink-0 border border-[#c9d8e9] bg-[#f3f7fc] px-2 py-1 text-[9px] font-semibold tracking-wide text-[#234c78]">
            ROLE CONTROLLED
          </span>
        </div>

        <div className="grid min-h-[340px] grid-cols-[48px_minmax(0,1fr)] sm:grid-cols-[58px_minmax(0,1fr)]">
          <aside className="flex flex-col items-center gap-4 bg-[#142f50] py-4 text-[#c7d5e5]">
            {[Boxes, PackageCheck, ScanLine, History, ShieldCheck].map(
              (Icon, index) => (
                <span
                  key={index}
                  className={`grid size-8 place-items-center ${
                    index === 1
                      ? "border-l-2 border-white bg-white/10 text-white"
                      : "text-[#b7c9dd]"
                  }`}
                >
                  <Icon className="size-4" />
                </span>
              ),
            )}
          </aside>

          <div className="min-w-0 bg-[#f4f7fb] p-3 sm:p-5">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#63748a]">
                  STORES / ASSET REGISTER
                </div>
                <div className="mt-1 text-base font-semibold tracking-tight text-[#182f4c] sm:text-lg">
                  Asset overview
                </div>
              </div>
              <div className="border border-[#c8d5e4] bg-white px-2.5 py-1.5 text-[9px] font-medium text-[#365778]">
                Reporting year 2026
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                ["Registered", "5,282", Boxes],
                ["In service", "4,731", CheckCircle2],
                ["Audit coverage", "100%", ShieldCheck],
              ].map(([label, value, Icon]) => (
                <div
                  key={label}
                  className="uams-preview-card min-w-0 border border-[#dce4ed] bg-white p-2.5 sm:p-3"
                >
                  <div className="flex items-center justify-between gap-1">
                    <div className="truncate text-[8px] font-medium text-[#63748a] sm:text-[9px]">
                      {label}
                    </div>
                    <Icon className="size-3.5 shrink-0 text-[#315f91]" />
                  </div>
                  <div className="mt-2 text-base font-semibold tabular-nums text-[#142f50] sm:text-xl">
                    {value}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 border border-[#dce4ed] bg-white p-3">
              <div className="flex flex-wrap items-center justify-between gap-1">
                <div className="text-[10px] font-semibold text-[#223c5a]">
                  Acquisition record
                </div>
                <div className="font-mono text-[8px] text-[#59718d] sm:text-[9px]">
                  FUNAAB-COLPHYS-CSC-2026-00001
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1.5">
                {["SRV", "PAIN", "TAG", "STORE", "SIV", "SERVICE"].map(
                  (step, index) => (
                    <div className="min-w-0 flex-1" key={step}>
                      <div
                        className={`h-1 ${
                          index < 5 ? "bg-[#315f91]" : "bg-[#d6e0eb]"
                        }`}
                      />
                      <div className="mt-1.5 truncate text-center text-[7px] font-medium tracking-wide text-[#63748a]">
                        {step}
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>

            <div className="mt-3 overflow-hidden border border-[#dce4ed] bg-white">
              <div className="flex items-center justify-between border-b border-[#e2e8ef] px-3 py-2">
                <span className="text-[10px] font-semibold text-[#223c5a]">
                  Recently updated assets
                </span>
                <span className="text-[9px] font-medium text-[#315f91]">
                  View register
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[390px] text-left text-[9px]">
                  <thead className="bg-[#f7f9fc] text-[8px] uppercase tracking-wide text-[#64758a]">
                    <tr>
                      <th className="px-3 py-2 font-semibold">PAIN</th>
                      <th className="px-2 py-2 font-semibold">Asset</th>
                      <th className="px-2 py-2 font-semibold">Department</th>
                      <th className="px-3 py-2 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e8edf3] text-[#354b63]">
                    {[
                      [
                        "...00041",
                        "Desktop workstation",
                        "Central Stores",
                        "IN STORE",
                      ],
                      [
                        "...00038",
                        "Network printer",
                        "ICT Centre",
                        "IN SERVICE",
                      ],
                    ].map(([pain, asset, department, status]) => (
                      <tr key={pain}>
                        <td className="whitespace-nowrap px-3 py-2 font-mono text-[#315f91]">
                          {pain}
                        </td>
                        <td className="whitespace-nowrap px-2 py-2">{asset}</td>
                        <td className="whitespace-nowrap px-2 py-2">
                          {department}
                        </td>
                        <td className="whitespace-nowrap px-3 py-2">
                          <span className="border border-[#d2dfed] bg-[#f2f6fb] px-1.5 py-0.5 text-[8px] font-semibold text-[#315f91]">
                            {status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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
  const accessPath = user ? "/dashboard" : "/login"
  const accessLabel = user ? "Open dashboard" : "Sign in to UAMS"

  return (
    <div className="uams-landing min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-white">
        <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Brand />
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 text-[13px] font-medium text-[#52657c] md:flex"
          >
            <a
              className="uams-nav-link transition-colors hover:text-[#173c64]"
              href="#platform"
            >
              Platform
            </a>
            <a
              className="uams-nav-link transition-colors hover:text-[#173c64]"
              href="#lifecycle"
            >
              Lifecycle
            </a>
            <a
              className="uams-nav-link transition-colors hover:text-[#173c64]"
              href="#governance"
            >
              Governance
            </a>
            <a
              className="uams-nav-link transition-colors hover:text-[#173c64]"
              href="#roles"
            >
              Roles
            </a>
          </nav>
          <Link
            to={accessPath}
            className="uams-button inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-navy px-3 text-sm font-semibold text-white transition-colors hover:bg-[#214b77] sm:px-4"
          >
            <LockKeyhole className="size-4" />
            <span className="hidden sm:inline">{accessLabel}</span>
            <span className="sm:hidden">{user ? "Dashboard" : "Sign in"}</span>
          </Link>
        </div>
      </header>

      <main>
        <section className="uams-hero border-b border-[#dbe4ed] bg-white text-[#172c47]">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 sm:py-18 lg:grid-cols-[.92fr_1.08fr] lg:items-center lg:gap-14 lg:px-8 lg:py-20">
            <div className="uams-hero-copy max-w-2xl">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#315e8c]">
                <span className="h-px w-8 bg-[#315e8c]" />
                Federal University of Agriculture, Abeokuta
              </div>
              <h1 className="mt-5 text-[2.55rem] font-semibold leading-[1.08] tracking-[-0.04em] text-[#142d4a] sm:text-5xl lg:text-[3rem]">
                Every university asset,
                <span className="block text-[#0F43B0]">
                  clearly accounted for.
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-[15px] leading-7 text-[#52657b] sm:text-base">
                A unified system for receiving, identifying, issuing,
                maintaining, accounting for and auditing FUNAAB assets through
                their complete lifecycle.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={accessPath}
                  className="uams-button inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#0F43B0] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0D1C57]"
                >
                  {accessLabel} <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
            <Reveal className="uams-hero-preview" delay={130}>
              <div className="relative mx-auto w-full max-w-2xl px-3 pb-3 pt-12 sm:px-8 sm:pb-8 sm:pt-16">
                <div className="absolute inset-x-0 bottom-0 top-8 rounded-t-[48%] bg-[#0D1C57] sm:top-10" />
                <div className="absolute right-2 top-2 -z-0 grid grid-cols-6 gap-3 opacity-70 sm:right-5 sm:top-4" aria-hidden="true">
                  {Array.from({ length: 24 }, (_, index) => <span key={index} className="size-1 rounded-full bg-[#a8b9eb]" />)}
                </div>
                <div className="relative z-10"><PreviewPanel /></div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="platform" className="scroll-mt-24 py-18 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                One institutional platform
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Control the full asset lifecycle
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
                UAMS connects operational custody, financial accountability and
                independent assurance without blurring role responsibilities.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {services.map(({ icon: Icon, title, description }, index) => (
                <Reveal key={title} className="h-full" delay={index * 65}>
                  <article className="uams-card h-full rounded-lg border border-[#d9e2ec] bg-white p-5">
                    <div className="grid size-10 place-items-center rounded-md bg-[#edf3f9] text-[#315f91]">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mt-5 font-semibold text-[#1a3553]">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#5b6d82]">
                      {description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="lifecycle"
          className="scroll-mt-24 border-y border-[#dbe4ed] bg-[#f4f7fb] py-18 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:items-end">
              <Reveal>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                    Traceable by design
                  </div>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                    From delivery to disposal
                  </h2>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    Every handoff has a defined record, responsible role and
                    visible status. No asset enters service before inscription,
                    issue and signed receipt.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <div
                  className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3"
                  aria-label="Asset lifecycle stages"
                >
                  {lifecycle.map(([number, title, detail], index) => (
                    <button
                      className={`uams-stage min-h-[116px] border p-4 text-left transition-all duration-300 ${
                        activeStage === index
                          ? "border-[#173957] bg-[#173957] text-white shadow-[0_8px_20px_rgba(17,43,73,0.12)]"
                          : "border-[#d8e2ed] bg-white text-[#1a3553] hover:border-[#718da9]"
                      }`}
                      key={number}
                      type="button"
                      aria-pressed={activeStage === index}
                      onClick={() => setActiveStage(index)}
                    >
                      <span
                        className={`text-[11px] font-semibold tracking-[0.1em] ${
                          activeStage === index
                            ? "text-[#c8d9eb]"
                            : "text-[#315f91]"
                        }`}
                      >
                        {number}
                      </span>
                      <span className="mt-3 block font-semibold">{title}</span>
                      <span
                        className={`mt-1 block text-xs leading-5 ${
                          activeStage === index
                            ? "text-[#d7e3f0]"
                            : "text-[#64768a]"
                        }`}
                      >
                        {detail}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="mt-3 min-h-[76px] border border-[#d8e2ed] bg-white px-4 py-3 sm:px-5">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#315f91]">
                    Lifecycle control point
                  </div>
                  <p
                    className="mt-1 text-sm leading-6 text-[#40566e]"
                    aria-live="polite"
                  >
                    {lifecycle[activeStage][3]}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section
          id="governance"
          className="scroll-mt-24 bg-white py-18 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-3">
              {[
                {
                  icon: Fingerprint,
                  title: "Separation of duties",
                  text: "Voucher creators cannot approve their own SRV or SIV, and operational permissions remain role-specific.",
                },
                {
                  icon: FileCheck2,
                  title: "Controlled authorization",
                  text: "Write-off requires separate Bursar and Vice-Chancellor approval before disposal can proceed.",
                },
                {
                  icon: ShieldCheck,
                  title: "Independent assurance",
                  text: "Auditors review immutable activity history and record physical checks without changing operational records.",
                },
              ].map(({ icon: Icon, title, text }, index) => (
                <Reveal key={title} delay={index * 80}>
                  <article className="uams-card h-full rounded-lg border border-[#d9e2ec] bg-white p-6">
                    <Icon className="size-6 text-[#315f91]" />
                    <h3 className="mt-5 text-lg font-semibold text-[#1a3553]">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#5b6d82]">
                      {text}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="roles"
          className="scroll-mt-24 bg-navy py-18 text-white sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.75fr_1.25fr] lg:px-8">
            <Reveal>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                  Purpose-built access
                </div>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                  The right workspace for every responsibility
                </h2>
                <p className="mt-4 text-sm leading-6 text-blue-100/65">
                  Each user sees the records and actions required by their role.
                  System administration never automatically grants operational
                  authority.
                </p>
              </div>
            </Reveal>
            <div className="grid gap-2 sm:grid-cols-2">
              {roles.map((role, index) => (
                <Reveal key={role} delay={index * 35}>
                  <div className="uams-role-row flex items-center gap-3 border border-[#3b5878] bg-[#18395e] px-4 py-3 transition-colors hover:bg-[#20476f]">
                    <span className="grid size-7 place-items-center border border-[#587797] bg-[#23486f] text-[10px] font-bold text-[#d7e5f3]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium">{role}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-18 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <Reveal>
              <div className="rounded-lg border border-[#d6e0eb] bg-white p-7 sm:p-10">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#315f91]">
                      <Building2 className="size-4" /> Federal University of
                      Agriculture, Abeokuta
                    </div>
                    <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                      Enter the university asset workspace
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                      Authorized staff can sign in to access their role-specific
                      dashboard, records and outstanding work.
                    </p>
                  </div>
                  <Link
                    to={accessPath}
                    className="uams-button inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-[#214b77]"
                  >
                    {accessLabel} <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#d9e2ec] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-7 text-xs text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <Brand />
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <span>System Design v1.0</span>
            <span>Implementation-ready prototype</span>
            <span>Authorized access only</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
