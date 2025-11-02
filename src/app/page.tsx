import Image from "next/image";
import Login from "./auth/login/page";
import Register from "./auth/register/page";
import ResetPassword from "./auth/reset-password/page";
import VerifyOTP from "./auth/verify-otp/page";
import ForgotPassword from "./auth/forgot-password/page";
import { AdminDashboard } from "./dashboard/admin/page";

export default function Home() {
  return (
    <>
      <AdminDashboard />
    </>
  );
}
