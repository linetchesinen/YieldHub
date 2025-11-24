import { useAuth } from "@/contexts/AuthContext";
import { Navigate, useLocation } from "react-router";

export function GuestRoute({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  const { user} = useAuth();
    if (user) {
    const from = location.state|| "/";
    return <Navigate to={from} replace />;
  }
  return <>{children}</>;
}