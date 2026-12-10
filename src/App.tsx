import { useSyncExternalStore } from "react";
import CoursePage from "./CoursePage";
import { LandingPage } from "./components/landing-page";

const getCourseRoute = () =>
  window.location.pathname === "/curso" || window.location.hash === "#curso";

function subscribeToRoute(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
  };
}

export default function App() {
  const showCourse = useSyncExternalStore(subscribeToRoute, getCourseRoute);
  return showCourse ? <CoursePage /> : <LandingPage />;
}
