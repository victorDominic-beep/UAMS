import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  ArrowLeft,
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

function AuthShell({ children, heading, description }) {
  const reduceMotion = useReducedMotion()
  return (
    <div className="min-h-screen bg-[#0D1C57] p-2 text-[#14213c] sm:p-4 lg:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-1rem)] max-w-[1500px] overflow-hidden rounded-xl bg-white shadow-2xl sm:min-h-[calc(100vh-2rem)] sm:rounded-[28px] lg:min-h-[calc(100vh-3rem)] lg:grid-cols-[minmax(390px,.92fr)_minmax(480px,1.08fr)]">
      <section className="auth-light-panel relative z-10 flex min-h-[calc(100vh-1rem)] flex-col px-6 py-7 sm:min-h-[calc(100vh-2rem)] sm:px-10 lg:min-h-[calc(100vh-3rem)] lg:px-12 xl:px-[clamp(4rem,8vw,8rem)]">
        <Link to="/" className="inline-flex w-fit items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F43B0]">
          <span className="grid size-10 place-items-center rounded-md bg-[#0D1C57] text-white">
            <PackageCheck className="size-5" />
          </span>
          <span>
            <span className="block text-sm font-semibold tracking-wide text-[#0D1C57]">FUNAAB UAMS</span>
            <span className="block text-[10px] text-slate-500">University Asset Management System</span>
          </span>
        </Link>

        <motion.div
          className="relative mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10 lg:py-12"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: easeOut }}
        >
          <div className="mb-8">
            <div className="text-[11px] font-semibold uppercase tracking-[.18em] text-[#0F43B0]">Secure institutional access</div>
            <h1 className="mt-3 text-[2rem] font-semibold leading-tight tracking-tight text-[#0D1C57] sm:text-[2.15rem]">{heading}</h1>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">{description}</p>
          </div>
          {children}
        </motion.div>

        <div className="flex items-center justify-between gap-4 text-[11px] text-slate-500">
          <span>Federal University of Agriculture, Abeokuta</span>
          <span className="hidden items-center gap-1.5 sm:inline-flex"><ShieldCheck className="size-3.5 text-[#0F43B0]" /> Authorized access</span>
        </div>
      </section>

      <aside className="hidden min-h-[calc(100vh-3rem)] p-5 lg:col-start-2 lg:flex">
        <motion.div
          className="auth-blue-panel relative flex min-h-[calc(100vh-5.5rem)] flex-1 flex-col overflow-hidden rounded-t-[42%] bg-[#0D1C57] px-8 pb-10 pt-20 text-white xl:px-12"
          initial={reduceMotion ? false : { opacity: 0, scale: .985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: .55, ease: easeOut }}
        >
          <div className="absolute right-8 top-12 grid grid-cols-6 gap-3 opacity-50" aria-hidden="true">
            {Array.from({ length: 24 }, (_, index) => <span key={index} className="size-1 rounded-full bg-[#a8b9eb]" />)}
          </div>
          <div className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center">
            <div className="mb-5 flex items-center gap-3 text-sm font-semibold tracking-wide">
              <span className="grid size-9 place-items-center rounded bg-white text-[#0D1C57]"><PackageCheck className="size-5" /></span>
              FUNAAB UAMS <span className="ml-auto text-[10px] font-medium tracking-[.14em] text-white/70">ASSET REGISTER</span>
            </div>
            <div className="overflow-hidden rounded-md border border-[#dbe3ef] bg-white text-[#14213c] shadow-[0_18px_45px_rgba(0,0,0,.18)]">
              <div className="flex items-center justify-between border-b border-[#dbe3ef] px-5 py-4">
                <div><p className="text-[10px] font-semibold uppercase tracking-[.13em] text-[#5d6c82]">Stores / Overview</p><h2 className="mt-1 text-lg font-semibold text-[#0D1C57]">Asset workspace</h2></div>
                <span className="border border-[#dbe3ef] px-2.5 py-1 text-[10px] font-medium text-[#0F43B0]">2026</span>
              </div>
              <div className="grid grid-cols-3 gap-3 bg-[#f5f7fb] p-4">
                {[["Registered assets", "5,282"], ["In service", "4,731"], ["Audit coverage", "100%"]].map(([label, value]) => <div key={label} className="border border-[#dce3ec] bg-white p-3"><p className="text-[10px] text-[#5d6c82]">{label}</p><p className="mt-2 text-xl font-semibold text-[#0D1C57]">{value}</p></div>)}
              </div>
              <div className="p-4"><p className="mb-3 text-xs font-semibold text-[#243a5a]">Asset lifecycle</p><div className="flex items-center gap-1">{["SRV", "PAIN", "TAG", "SIV", "SERVICE"].map((stage, index) => <div key={stage} className="min-w-0 flex-1"><div className={`h-1 ${index < 4 ? "bg-[#0F43B0]" : "bg-[#d9e1ec]"}`} /><p className="mt-2 truncate text-center text-[9px] text-[#5d6c82]">{stage}</p></div>)}</div></div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-6 text-white/80">One trusted record for every university asset, from receipt and custody to maintenance and audit.</p>
          </div>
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
            className="h-11 border-[#cbd5e1] bg-white text-[#14213c] shadow-sm placeholder:text-slate-400 focus:border-[#0F43B0] focus:ring-[#0F43B0]/20"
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
              className="text-xs font-medium text-[#0F43B0] hover:text-[#0D1C57] hover:underline"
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
              className="h-11 border-[#cbd5e1] bg-white pr-10 text-[#14213c] shadow-sm placeholder:text-slate-400 focus:border-[#0F43B0] focus:ring-[#0F43B0]/20"
              required
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#0D1C57]"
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
              className="rounded-lg border border-destructive/20 bg-destructive/5 px-3 py-2.5 text-sm text-destructive"
              role="alert"
              aria-live="polite"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>
        <Button
          className="h-11 w-full rounded-full bg-[#0F43B0] text-white shadow-sm transition-colors hover:bg-[#0D1C57]"
          disabled={stage !== "idle"}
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
        className="mt-6 flex items-center justify-center gap-2 text-sm font-medium text-[#0F43B0] hover:text-[#0D1C57]"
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
        <Button className="h-11 w-full bg-[#0F43B0] text-white hover:bg-[#0D1C57]">
          Update password
        </Button>
      </form>
    </AuthShell>
  )
}
