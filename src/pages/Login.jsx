//frontend/src/pages/Login.jsx
import { useState } from "react";
import { Eye, EyeOff, LockKeyhole, Phone } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { loginDestination } from "@/components/dashboard/dashboardRoutes";
import Seo from "@/components/Seo";
import AuthPageShell from "@/components/auth/AuthPageShell";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/useAuth";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    const form = new FormData(event.currentTarget);
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const loggedInUser = await login({ phone: form.get("phone"), password: form.get("password") });
      navigate(loginDestination(loggedInUser, location.state?.from), { replace: true });
    } catch (loginError) {
      setStatus({ type: "error", message: loginError.message || "Unable to login." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Seo
        title="Login to Hawan Karao | Your Account"
        description="Sign in with your mobile number to manage your account and Pandit profile."
        noIndex
      />

      <AuthPageShell
        eyebrow="Welcome back"
        title="Good to see you again."
        description="Sign in with your mobile number and password to continue."
      >
        {status.message && (
          <Alert variant={status.type === "error" ? "destructive" : "default"} className="mb-6">
            <AlertTitle>{status.type === "error" ? "Login unsuccessful" : "Account help"}</AlertTitle>
            <AlertDescription>{status.message}</AlertDescription>
          </Alert>
        )}

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="login-phone">Mobile number</Label>
            <div className="relative">
              <Phone className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
              <Input id="login-phone" name="phone" type="tel" autoComplete="tel" required placeholder="98765 43210" className="h-11 pl-10" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between gap-4">
              <Label htmlFor="login-password">Password</Label>
              <Link to="/forgot-password" className="inline-flex min-h-11 items-center text-xs font-semibold text-orange-700 hover:underline hover:underline-offset-4">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <LockKeyhole className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
              <Input id="login-password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required minLength={8} placeholder="Enter your password" className="h-11 px-10" />
              <button type="button" onClick={() => setShowPassword((visible) => !visible)} className="flow-password-toggle" aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <p className="flow-form-hint">Using a shared device? Remember to sign out from your profile.</p>

          <Button type="submit" disabled={isSubmitting} className="h-11 w-full bg-orange-600 text-white shadow-sm hover:bg-orange-700">{isSubmitting ? "Logging in..." : "Login securely"}</Button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          New to Hawan Karao?{" "}
          <Link to="/signup" className="font-semibold text-orange-700 hover:underline hover:underline-offset-4">Create an account</Link>
        </p>
      </AuthPageShell>
    </>
  );
}
