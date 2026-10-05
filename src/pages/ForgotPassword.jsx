import { useState } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import AuthPageShell from "@/components/auth/AuthPageShell";
import useCountdown from "@/components/auth/useCountdown";
import { Feedback } from "@/components/shared/AppPage";
import { useAuth } from "@/context/useAuth";
import { requestPasswordResetOtp } from "@/services/authService";

export default function ForgotPassword() {
  const [phone, setPhone] = useState("");
  const [challenge, setChallenge] = useState(null);
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [expiresAt, setExpiresAt] = useState(0);
  const [busy, setBusy] = useState("");
  const [notice, setNotice] = useState(null);
  const [complete, setComplete] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const cooldown = useCountdown(cooldownUntil);
  const remaining = useCountdown(expiresAt);
  const { resetPassword } = useAuth();

  const requestCode = async () => {
    if (busy || cooldown) return;
    setBusy("otp"); setNotice(null);
    try {
      const response = await requestPasswordResetOtp(phone);
      setChallenge(response);
      setCooldownUntil(Date.now() + response.resend_after * 1000);
      setExpiresAt(Date.now() + response.expires_in * 1000);
      setNotice({ type: "success", message: response.debug_otp ? `Development-only code: ${response.debug_otp}` : "Check your mobile for a verification code. A reset can be completed only for an existing account." });
    } catch (error) {
      if (error.retryAfter) setCooldownUntil(Date.now() + error.retryAfter * 1000);
      setNotice({ type: "error", message: error.message || "Unable to request a code. Please try again." });
    } finally { setBusy(""); }
  };

  const submit = async (event) => {
    event.preventDefault();
    if (busy || !challenge || !remaining) return;
    const data = new FormData(event.currentTarget);
    if (data.get("password") !== data.get("confirmPassword")) {
      setNotice({ type: "error", message: "Your new passwords do not match." }); return;
    }
    setBusy("reset"); setNotice(null);
    try {
      await resetPassword({ phone, otp_challenge_id: challenge.challenge_id, otp_code: data.get("otp"), new_password: data.get("password"), new_password_confirm: data.get("confirmPassword") });
      event.target.reset(); setChallenge(null); setComplete(true);
    } catch (error) {
      setNotice({ type: "error", message: error.message || "Unable to reset your password." });
    } finally { setBusy(""); }
  };

  return <>
    <Seo title="Reset Your Password | Hawan Karao" description="Securely recover your account using your registered mobile number." noIndex />
    <AuthPageShell eyebrow="ACCOUNT RECOVERY" title={complete ? "You're ready to sign in." : "Let's get you back in."} description={complete ? "Your password has been updated. Previous sign-in sessions have been revoked." : "Use your registered mobile number to verify ownership and choose a new password."}>
      {complete ? <Link to="/login" className="flow-button w-full">Continue to login</Link> : <form className="flow-form flow-stack" onSubmit={submit}>
        {notice && <Feedback type={notice.type} title={notice.type === "error" ? "Please check" : "Verification code"}>{notice.message}</Feedback>}
        <label className="flow-field" htmlFor="recovery-phone">Registered mobile number<input id="recovery-phone" type="tel" autoComplete="tel" maxLength={24} required value={phone} disabled={Boolean(busy)} onChange={(event) => { setPhone(event.target.value); setChallenge(null); setExpiresAt(0); setNotice(null); }} placeholder="98765 43210" /></label>
        <button className="flow-button flow-button--secondary w-full" type="button" disabled={Boolean(busy) || cooldown > 0 || phone.replace(/\D/g, "").length < 10} onClick={requestCode}>{busy === "otp" ? "Requesting code…" : cooldown ? `Resend available in ${cooldown}s` : challenge ? "Resend verification code" : "Send verification code"}</button>
        {challenge && <>
          <label className="flow-field" htmlFor="recovery-otp">6-digit verification code<input key={challenge.challenge_id} id="recovery-otp" name="otp" autoComplete="one-time-code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required disabled={Boolean(busy)} /></label>
          <p className="flow-form-hint">{remaining ? "The code expires shortly. Never share it with anyone." : "This code has expired. Request a new code to continue."}</p>
          <label className="flow-field" htmlFor="recovery-password">New password<input id="recovery-password" name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" minLength={8} maxLength={128} required disabled={Boolean(busy)} /></label>
          <label className="flow-field" htmlFor="recovery-confirm">Confirm new password<input id="recovery-confirm" name="confirmPassword" type={showPassword ? "text" : "password"} autoComplete="new-password" minLength={8} maxLength={128} required disabled={Boolean(busy)} /></label>
          <label className="flex items-center gap-3 text-sm"><input type="checkbox" checked={showPassword} onChange={(event) => setShowPassword(event.target.checked)} />Show passwords</label>
          <button className="flow-button w-full" type="submit" disabled={Boolean(busy) || !remaining}>{busy === "reset" ? "Updating password…" : "Reset password"}</button>
        </>}
        <p className="flow-form-hint">No access to your registered mobile? Contact support. Account ownership must still be verified.</p>
      </form>}
      {!complete && <p className="mt-6 text-center text-sm"><Link to="/login" className="font-semibold text-orange-700 underline underline-offset-4">Back to login</Link></p>}
    </AuthPageShell>
  </>;
}
