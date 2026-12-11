import { CourseHeader, CourseFooter } from "./components/course-chrome";
import { CourseIntro } from "./components/course-intro";
import { Curriculum } from "./components/curriculum";
import { LessonPanel } from "./components/lesson-panel";
import { ProgressOverview } from "./components/progress-overview";
import { useCourseSession } from "./hooks/use-course-session";

export default function CoursePage() {
  const course = useCourseSession();
  const {
    activeLesson,
    completed,
    copied,
    current,
    currentModule,
    expandedModule,
  } = course;

  return (
    <div className="app-shell">
      <CourseHeader />
      <main className="page" id="curso">
        <CourseIntro />
        <ProgressOverview completedCount={completed.length} />
        <div className="learning-grid">
          <Curriculum
            activeLesson={activeLesson}
            completed={completed}
            expandedModule={expandedModule}
            onSelectLesson={course.selectLesson}
            onToggleModule={(index) =>
              course.setExpandedModule(expandedModule === index ? -1 : index)
            }
          />
          <LessonPanel
            activeLesson={activeLesson}
            completed={completed}
            copied={copied}
            current={current}
            currentModule={currentModule}
            onCopyCode={course.copyCode}
            onFinishLesson={course.finishLesson}
            onShowExecutionHelp={() =>
              course.setShowExecutionHelp((value) => !value)
            }
            showExecutionHelp={course.showExecutionHelp}
          />
        </div>
        <CourseFooter />
      </main>
    </div>
  );
}
