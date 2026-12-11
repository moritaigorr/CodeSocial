import { CourseFooter, CourseHeader } from "./course-chrome";
import { LandingAbout } from "./landing-about";
import { LearningIllustration } from "./learning-illustration";

export function LandingPage() {
  return (
    <div className="app-shell landing-page" id="inicio">
      <CourseHeader isLanding />
      <main className="page">
        <section className="landing-hero">
          <div className="hero-copy">
            <h1>Aprenda Python</h1>
            <p>
              Curso gratuito com aulas práticas, trilhas guiadas e projetos
              reais.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="/#curso">
                Começar agora
              </a>
              <a className="button-secondary" href="/trilha">
                Ver trilha completa
              </a>
            </div>
            <p className="hero-proof">
              100% gratuito <span>·</span> Projetos práticos
            </p>
          </div>
          <LearningIllustration />
        </section>
        <LandingAbout />
        <CourseFooter />
      </main>
    </div>
  );
}
