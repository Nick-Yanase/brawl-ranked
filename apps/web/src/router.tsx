import { createBrowserRouter, Navigate, type RouteObject } from "react-router";
import { Layout } from "@/components/layout";
import { RequireAuth, RequireProfile } from "@/features/auth/guards";
import { DashboardPage } from "@/pages/dashboard";
import { DraftPage } from "@/pages/draft";
import { DraftMapsPage } from "@/pages/draft-maps";
import { LoginPage } from "@/pages/login";
import { MapPage } from "@/pages/map";
import { OnboardingPage } from "@/pages/onboarding";
import { SignupPage } from "@/pages/signup";

const devRoutes: RouteObject[] = import.meta.env.DEV
  ? [
      {
        path: "/ui",
        lazy: async () => ({ Component: (await import("@/pages/ui-preview")).UiPreviewPage }),
      },
    ]
  : [];

export const router = createBrowserRouter([
  ...devRoutes,
  { path: "/login", element: <LoginPage /> },
  { path: "/signup", element: <SignupPage /> },
  {
    element: <RequireAuth />,
    children: [
      { path: "/onboarding", element: <OnboardingPage /> },
      {
        element: <RequireProfile />,
        children: [
          {
            element: <Layout />,
            children: [
              { path: "/", element: <DashboardPage /> },
              { path: "/maps/:mapId", element: <MapPage /> },
              { path: "/draft", element: <DraftMapsPage /> },
              { path: "/draft/:mapId", element: <DraftPage /> },
            ],
          },
        ],
      },
    ],
  },
  { path: "*", element: <Navigate to="/" replace /> },
]);
