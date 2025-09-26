import { AuthGuard } from "@/components/auth-guard";
import LoginForm from "./components/login-form";

export default function Login() {
  return (
    <AuthGuard>
      <LoginForm />
    </AuthGuard>
  );
}
