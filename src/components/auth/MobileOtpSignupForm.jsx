//frontend/src/components/auth/MobileOtpSignupForm.jsx
/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { Eye, EyeOff, LockKeyhole, Mail, Phone, ShieldCheck, UserRound } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/useAuth";
import { requestSignupOtp } from "@/services/authService";
import useCountdown from "./useCountdown";

export default function MobileOtpSignupForm({ onSuccess, submitLabel = "Create account" }) {
  const [phone, setPhone] = useState("");
  const [challenge, setChallenge] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [busyAction, setBusyAction] = useState("");
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [expiresAt, setExpiresAt] = useState(0);
  const cooldown = useCountdown(cooldownUntil);
  const remaining = useCountdown(expiresAt);
  const [status, setStatus] = useState({ type: "", message: "" });
  const { signUp } = useAuth();
  const feedbackRef = useRef(null);
  useEffect(() => {
    if (status.message) feedbackRef.current?.scrollIntoView({ block: "center", behavior: "auto" });
  }, [status]);

  const requestOtp = async () => {
    if (busyAction || cooldown) return;
    setBusyAction("otp");
    setStatus({ type: "", message: "" });
    try {
      const response = await requestSignupOtp(phone);
      setChallenge(response);
      setCooldownUntil(Date.now() + response.resend_after * 1000);
      setExpiresAt(Date.now() + response.expires_in * 1000);
      setStatus({
        type: "success",
        message: response.debug_otp
          ? `Development OTP: ${response.debug_otp}. Production mein ye SMS par aayega.`
          : "OTP aapke mobile number par bhej diya gaya hai.",
      });
    } catch (error) {
      if (error.retryAfter) setCooldownUntil(Date.now() + error.retryAfter * 1000);
      setStatus({ type: "error", message: error.message || "OTP send nahi ho saka." });
    } finally {
      setBusyAction("");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (busyAction) return;
    const form = new FormData(event.currentTarget);
    if (!challenge || !remaining) {
      setStatus({ type: "error", message: "Request a valid mobile verification code before creating your account." });
      return;
    }
    if (form.get("password") !== form.get("passwordConfirm")) {
      setStatus({ type: "error", message: "Passwords match nahi kar rahe." });
      return;
    }
    setBusyAction("signup");
    try {
      const user = await signUp({
        full_name: form.get("fullName"),
        phone,
        email: form.get("email") || null,
        password: form.get("password"),
        password_confirm: form.get("passwordConfirm"),
        otp_challenge_id: challenge.challenge_id,
        otp_code: form.get("otp"),
      });
      onSuccess?.(user);
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Account create nahi ho saka." });
    } finally {
      setBusyAction("");
    }
  };

  return (
    <form className="flow-form space-y-5" onSubmit={handleSubmit}>
      {status.message && (
        <Alert ref={feedbackRef} variant={status.type === "error" ? "destructive" : "default"} className={status.type === "success" ? "border-green-200 bg-green-50 text-green-900" : ""}>
          <AlertTitle>{status.type === "error" ? "Please check" : "OTP sent"}</AlertTitle>
          <AlertDescription>{status.message}</AlertDescription>
        </Alert>
      )}
      <div className="space-y-2">
        <Label htmlFor="signup-name">Full name</Label>
        <div className="relative"><UserRound className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" /><Input id="signup-name" name="fullName" required minLength={2} autoComplete="name" placeholder="Enter your full name" className="h-11 pl-10" /></div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="signup-phone">Mobile number</Label>
        <div className="flow-otp-row">
          <div className="relative min-w-0 flex-1"><Phone className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" /><Input id="signup-phone" disabled={Boolean(busyAction)} value={phone} onChange={(event) => { setPhone(event.target.value); setChallenge(null); setStatus({ type: "", message: "" }); }} required type="tel" maxLength={16} autoComplete="tel" placeholder="98765 43210" className="h-11 pl-10" /></div>
          <Button type="button" variant="outline" disabled={Boolean(busyAction) || cooldown > 0 || phone.replace(/\D/g, "").length < 10} onClick={requestOtp} className="h-11 border-orange-200 text-orange-700 shadow-sm hover:bg-orange-50">{busyAction === "otp" ? "Sending..." : cooldown ? `Resend in ${cooldown}s` : challenge ? "Resend OTP" : "Send OTP"}</Button>
        </div>
      </div>
      {challenge && <div className="space-y-2"><Label htmlFor="signup-otp">6-digit OTP</Label><div className="relative"><ShieldCheck className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" /><Input key={challenge.challenge_id} id="signup-otp" name="otp" required autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} placeholder="Enter OTP" className="h-11 pl-10 tracking-[0.35em]" /></div>{!remaining && <p className="flow-form-hint" role="status">Code expired. Request a new OTP.</p>}</div>}
      <div className="space-y-2"><Label htmlFor="signup-email">Email address <span className="text-slate-400">(optional)</span></Label><div className="relative"><Mail className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" /><Input id="signup-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" className="h-11 pl-10" /></div></div>
      <div className="flow-password-fields">
        {[{ id: "signup-password", name: "password", label: "Password" }, { id: "signup-confirm", name: "passwordConfirm", label: "Confirm password" }].map((field) => <div key={field.id} className="space-y-2"><Label htmlFor={field.id}>{field.label}</Label><div className="relative"><LockKeyhole className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" /><Input id={field.id} name={field.name} type={showPassword ? "text" : "password"} required minLength={8} autoComplete="new-password" placeholder="Minimum 8 characters" className="h-11 px-10" />{field.name === "password" && <button type="button" onClick={() => setShowPassword((value) => !value)} className="flow-password-toggle" aria-label={showPassword ? "Hide passwords" : "Show passwords"} aria-pressed={showPassword}>{showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button>}</div></div>)}
      </div>
      <label className="flex items-start gap-3 text-sm leading-6 text-slate-600"><input type="checkbox" required className="mt-1 h-4 w-4 accent-orange-600" /><span>I agree to the account terms and secure processing of my information.</span></label>
      <Button type="submit" disabled={Boolean(busyAction)} className="h-11 w-full bg-orange-600 text-white shadow-sm hover:bg-orange-700">{busyAction === "signup" ? "Creating account..." : submitLabel}</Button>
    </form>
  );
}
