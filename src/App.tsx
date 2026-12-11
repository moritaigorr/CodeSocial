import { useSyncExternalStore } from "react";
import CoursePage from "./CoursePage";
import { LandingPage } from "./components/landing-page";
import { RoadmapPage } from "./components/roadmap-page";

const getRoute = () => `${window.location.pathname}${window.location.hash}`;

function subscribeToRoute(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

export default function App() {
  const route = useSyncExternalStore(subscribeToRoute, getRoute);
  if (route === "/trilha") return <RoadmapPage />;
  if (route === "/curso" || route === "/#curso") return <CoursePage />;
  return <LandingPage />;
}
