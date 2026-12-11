import { useSyncExternalStore } from "react";
import CoursePage from "./CoursePage";
import { LandingPage } from "./components/landing-page";
import { ModulePage } from "./components/module-page";
import { RoadmapPage } from "./components/roadmap-page";

const getRoute = () => `${window.location.pathname}${window.location.hash}`;

function subscribeToRoute(onChange: () => void) {
  const handleRouteChange = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
    onChange();
  };
  window.addEventListener("hashchange", handleRouteChange);
  window.addEventListener("popstate", handleRouteChange);
  return () => {
    window.removeEventListener("hashchange", handleRouteChange);
    window.removeEventListener("popstate", handleRouteChange);
  };
}

export default function App() {
  const route = useSyncExternalStore(subscribeToRoute, getRoute);
  if (route === "/trilha") return <RoadmapPage />;
  if (route.startsWith("/modulos/")) return <ModulePage />;
  if (route === "/curso" || route === "/#curso") return <CoursePage />;
  return <LandingPage />;
}
