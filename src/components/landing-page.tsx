import { CourseFooter, CourseHeader } from "./course-chrome";
import { LandingAbout } from "./landing-about";
import { LearningIllustration } from "./learning-illustration";
import { LandingModules } from "./landing-modules";

export function LandingPage() {
  return (
    <div className="app-shell landing-page" id="inicio">
      <CourseHeader isLanding />
      <main className="page">
        <section className="landing-hero">
          <div className="hero-copy">
            <span className="hero-kicker">PYTHON · DO ZERO AO AVANÇADO</span>
            <h1>Aprenda Python do iniciante ao avançado</h1>
            <p>
              Curso gratuito com aulas práticas, trilhas guiadas e projetos
              reais.
            </p>
            <div className="hero-actions">
              <a className="button-primary" href="/#curso">
                Começar agora
              </a>
              <a className="button-secondary" href="#modulos">
                Ver módulos
              </a>
            </div>
            <p className="hero-proof">
              100% gratuito <span>·</span> Do básico ao avançado <span>·</span>{" "}
              Projetos práticos
            </p>
          </div>
          <LearningIllustration />
        </section>
        <LandingModules />
        <LandingAbout />
        <CourseFooter />
      </main>
    </div>
  );
}
