import { createBrowserRouter, Navigate } from "react-router";
import { Layout } from "@/components/layout";
import { RequireAuth, RequireProfile } from "@/features/auth/guards";
import { DashboardPage } from "@/pages/dashboard";
import { LoginPage } from "@/pages/login";
import { OnboardingPage } from "@/pages/onboarding";
import { SignupPage } from "@/pages/signup";

export const router = createBrowserRouter([
  { path: "/login", element: <LoginPage /> },
  { path: "/signup", element: <SignupPage /> },
  {
    element: <RequireAuth />,
    children: [
      { path: "/onboarding", element: <OnboardingPage /> },
      {
        element: <RequireProfile />,
        children: [{ element: <Layout />, children: [{ path: "/", element: <DashboardPage /> }] }],
      },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);
