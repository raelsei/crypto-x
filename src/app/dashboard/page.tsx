import { AuthGuard } from "@/components/auth-guard";
import { UserDashboard } from "./components/portfolio-dashboard";

export default function Dashboard() {
  return (
    <AuthGuard>
      <UserDashboard />
    </AuthGuard>
  );
}
