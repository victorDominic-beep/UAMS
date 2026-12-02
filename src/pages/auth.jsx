import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  PackageCheck,
  ShieldCheck,
} from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { useApp } from "../App"
import { Button, Input, Label, Spinner } from "../components/ui"
import { toast } from "sonner"
import { easeOut } from "../components/motion"
import { uamsService } from "../services/uamsService"
import architectureArtwork from "../assets/uams-architecture.png"

function LoginVisual({ compact = false }) {
  return (
    <div className={`uams-login-visual ${compact ? "uams-login-visual-compact" : ""}`}>
      <div className="uams-login-visual-top">
        <span>UAMS EXPERIENCE</span>
        <ArrowUpRight className="size-4" />
      </div>
      <div className="uams-login-art-frame">
        <img src={architectureArtwork} alt="" />
        <span className="uams-login-art-caption">ASSET INTELLIGENCE / FUNAAB</span>
      </div>
      <div className="uams-login-visual-copy">
        <h2>A smarter way to manage what matters.</h2>
        <p>One institutional workspace. Greater visibility. Better accountability.</p>
        <div className="uams-login-visual-progress" aria-hidden="true"><i /><i /><i /></div>
      </div>
    </div>
  )
}

function AuthShell({ children, heading, description }) {
  const reduceMotion = useReducedMotion()
  return (
    <div className="uams-auth-page min-h-screen bg-[#070a12] p-2 text-[#111318] sm:p-4 lg:p-5">
      <div className="uams-auth-shell mx-auto grid min-h-[calc(100svh-1rem)] max-w-[1480px] overflow-hidden rounded-2xl bg-white shadow-2xl sm:min-h-[calc(100svh-2rem)] sm:rounded-[28px] lg:min-h-[calc(100svh-2.5rem)] lg:grid-cols-[minmax(380px,1fr)_minmax(420px,1fr)]">
      <section className="auth-light-panel relative z-10 flex min-h-[calc(100svh-1rem)] flex-col px-6 py-7 sm:min-h-[calc(100svh-2rem)] sm:px-10 lg:min-h-[calc(100svh-2.5rem)] lg:px-12 xl:px-16">
        <Link to="/" className="inline-flex w-fit items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1749BB]">
          <span className="grid size-10 place-items-center rounded-md bg-[#101F59] text-white">
            <PackageCheck className="size-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold tracking-wide text-[#101F59]">FUNAAB UAMS</span>
            <span className="block text-[10px] text-slate-500">University Asset Management System</span>
          </span>
        </Link>

        <motion.div
          className="relative mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center py-10 lg:py-12"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: easeOut }}
        >
          <div className="mb-9">
            <div className="text-[11px] font-semibold uppercase tracking-[.2em] text-[#1749BB]">Secure institutional access</div>
            <h1 className="mt-4 text-[2.45rem] font-semibold leading-[1.04] tracking-[-.045em] text-[#101F59] sm:text-[2.8rem]">{heading}</h1>
            <p className="mt-4 max-w-sm text-[15px] leading-7 text-[#596274]">{description}</p>
          </div>
          {children}
        </motion.div>

        <aside className="mt-8 lg:hidden"><LoginVisual compact /></aside>
        <div className="flex items-center justify-between gap-4 border-t border-[#e7eaf0] pt-5 text-[11px] text-slate-500">
          <span>Federal University of Agriculture, Abeokuta</span>
          <span className="hidden items-center gap-1.5 sm:inline-flex"><ShieldCheck className="size-3.5 text-[#1749BB]" /> Authorized access</span>
        </div>
      </section>

      <aside className="hidden min-h-[calc(100svh-2.5rem)] p-2 sm:p-3 lg:col-start-2 lg:flex">
        <motion.div
        className="auth-blue-panel relative flex min-h-[calc(100svh-4rem)] flex-1 flex-col overflow-hidden rounded-[22px] bg-[#101F59] p-5 text-white sm:p-7 xl:p-8"
          initial={reduceMotion ? false : { opacity: 0, scale: .985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: .55, ease: easeOut }}
        >
          <LoginVisual />
        </motion.div>
      </aside>
      </div>
    </div>
  )
}

export function LoginPage() {
  const { login } = useApp()
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [show, setShow] = useState(false)
  const [stage, setStage] = useState("idle")
  const [error, setError] = useState("")
  const submit = async (e) => {
    e.preventDefault()
    setError("")
    setStage("signing")
    try {
      await login(email, password)
      setStage("success")
      toast.success("Welcome to FUNAAB UAMS")
      window.setTimeout(() => navigate("/dashboard"), 300)
    } catch (loginError) {
      setError(loginError.message || "Unable to sign in")
      setStage("idle")
    }
  }
  return (
    <AuthShell
      heading="Welcome back"
      description="Sign in with your institutional account to access your role-specific workspace."
    >
      <motion.form
        key="login-form"
        onSubmit={submit}
        className="space-y-4 sm:space-y-[1.125rem]"
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.22, ease: easeOut }}
      >
        <div>
          <Label htmlFor="email" className="text-xs font-semibold text-slate-700">
            Institutional email or staff number
          </Label>
          <Input
            id="email"
            icon={Mail}
            type="text"
            placeholder="Enter institutional email or staff number"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="uams-auth-input h-12 border-[#d5dbe5] bg-white text-[#111318] shadow-sm placeholder:text-[#939baa] focus:border-[#1749BB] focus:ring-[#1749BB]/20"
            required
          />
        </div>
        <div>
          <div className="flex justify-between">
            <Label htmlFor="password" className="text-xs font-semibold text-slate-700">
              Password
            </Label>
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-[#1749BB] hover:text-[#101F59] hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Input
              id="password"
              icon={LockKeyhole}
              type={show ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="uams-auth-input h-12 border-[#d5dbe5] bg-white pr-10 text-[#111318] shadow-sm placeholder:text-[#939baa] focus:border-[#1749BB] focus:ring-[#1749BB]/20"
              required
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#101F59]"
              aria-label={show ? "Hide password" : "Show password"}
              aria-pressed={show}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={show ? "visible" : "hidden"}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.14 }}
                  className="block"
                >
                  {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-md border border-[#d7a3a3] bg-[#fff8f8] px-3 py-2.5 text-sm text-[#8a2727]"
              role="alert"
              aria-live="polite"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>
        <Button
          className="uams-auth-submit h-12 w-full rounded-md bg-[#1749BB] text-white shadow-sm transition-colors hover:bg-[#101F59] active:scale-[.99]"
          disabled={stage !== "idle"}
          aria-busy={stage === "signing"}
        >
          {stage === "signing" ? (
            <>
              <Spinner /> Verifying account…
            </>
          ) : stage === "success" ? (
            <>
              <Check className="size-4" /> Access confirmed
            </>
          ) : (
            "Sign in to UAMS"
          )}
        </Button>
      </motion.form>
    </AuthShell>
  )
}

export function ForgotPasswordPage() {
  return (
    <AuthShell
      heading="Reset your password"
      description="Self-service password reset is not enabled for this backend."
    >
      <div className="rounded-md border border-slate-200 bg-slate-50 p-5 text-sm leading-6 text-slate-600">Contact your UAMS System Administrator to restore access. This application does not send password reset email or recovery tokens.</div>
      <Link
        to="/login"
        className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-[#1749BB] hover:text-[#101F59]"
      >
        <ArrowLeft className="size-4" /> Back to sign in
      </Link>
    </AuthShell>
  )
}

export function ResetPasswordPage() {
  const navigate = useNavigate()
  const [error, setError] = useState("")
  const submit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    if (form.get("password").length < 12)
      return setError("Password must contain at least 12 characters.")
    if (form.get("password") !== form.get("confirm"))
      return setError("Passwords do not match.")
    try {
      await uamsService.apiRequest("/auth/change-password", { method: "POST", body: { currentPassword: form.get("current"), newPassword: form.get("password") } })
      toast.success("Password updated successfully")
      navigate("/dashboard")
    } catch (apiError) { setError(apiError.message) }
  }
  return (
    <AuthShell
      heading="Change your password"
      description="Sign in and provide your current password to update your account."
    >
      <form onSubmit={submit} className="space-y-5">
        <div><Label htmlFor="current-password" className="text-xs font-semibold text-slate-700">Current password</Label><Input id="current-password" name="current" icon={LockKeyhole} type="password" autoComplete="current-password" className="h-11 border-[#cbd5e1] bg-white text-[#14213c] shadow-sm" required /></div>
        <div>
          <Label htmlFor="new-password" className="text-xs font-semibold text-slate-700">
            New password
          </Label>
          <Input
            id="new-password"
            name="password"
            icon={LockKeyhole}
            type="password"
            autoComplete="new-password"
            className="h-11 border-[#cbd5e1] bg-white text-[#14213c] shadow-sm"
            required
            minLength={12}
          />
        </div>
        <div>
          <Label htmlFor="confirm-password" className="text-xs font-semibold text-slate-700">
            Confirm new password
          </Label>
          <Input
            id="confirm-password"
            name="confirm"
            icon={LockKeyhole}
            type="password"
            autoComplete="new-password"
            className="h-11 border-[#cbd5e1] bg-white text-[#14213c] shadow-sm"
            required
          />
        </div>
        {error && <div className="text-sm text-destructive">{error}</div>}
        <Button className="uams-auth-submit h-12 w-full bg-[#1749BB] text-white hover:bg-[#101F59]">
          Update password
        </Button>
      </form>
    </AuthShell>
  )
}
