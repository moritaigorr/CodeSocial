import { CourseFooter, CourseHeader } from "./course-chrome";
import { LandingModules } from "./landing-modules";

export function RoadmapPage() {
  return (
    <div className="app-shell roadmap-page">
      <CourseHeader />
      <main className="page">
        <LandingModules />
        <CourseFooter />
      </main>
    </div>
  );
}
