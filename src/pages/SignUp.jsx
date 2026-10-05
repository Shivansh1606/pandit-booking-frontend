//frontend/src/pages/SignUp.jsx
import { Link, useNavigate } from "react-router-dom";
import Seo from "@/components/Seo";
import AuthPageShell from "@/components/auth/AuthPageShell";
import MobileOtpSignupForm from "@/components/auth/MobileOtpSignupForm";
import { dashboardPath } from "@/components/dashboard/dashboardRoutes";

export default function SignUp() {
  const navigate = useNavigate();
  return (
    <>
      <Seo title="Create Hawan Karao Account | Mobile Sign Up" description="Create a secure Hawan Karao account using your verified mobile number." noIndex />
      <AuthPageShell eyebrow="YOUR JOURNEY STARTS HERE" title="Make yourself at home." description="Verify your mobile number and create a password. Your email is optional.">
        <MobileOtpSignupForm onSuccess={(user) => navigate(dashboardPath(user), { replace: true })} />
        <p className="mt-6 text-center text-sm text-slate-600">Already have an account? <Link to="/login" className="font-semibold text-orange-700 hover:underline hover:underline-offset-4">Login</Link></p>
      </AuthPageShell>
    </>
  );
}
