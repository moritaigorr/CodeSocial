import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { enableSmoothWheel } from "./smooth-wheel";
import "lenis/dist/lenis.css";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/header.css";
import "./styles/faq-dialog.css";
import "./styles/faq-dialog-illustration.css";
import "./styles/faq-dialog-responsive.css";
import "./styles/landing-layout.css";
import "./styles/landing-controls.css";
import "./styles/landing-motion.css";
import "./styles/landing-components.css";
import "./styles/landing-responsive.css";
import "./styles/landing-journey.css";
import "./styles/landing-journey-responsive.css";
import "./styles/course-intro.css";
import "./styles/progress.css";
import "./styles/learning-layout.css";
import "./styles/course-learning.css";
import "./styles/lesson-learning.css";
import "./styles/code-editor-frame.css";
import "./styles/code-editor-controls.css";
import "./styles/code-editor-output.css";
import "./styles/lesson-actions.css";
import "./styles/curriculum-header.css";
import "./styles/curriculum-modules.css";
import "./styles/curriculum-lessons.css";
import "./styles/curriculum-footer.css";
import "./styles/responsive-tablet.css";
import "./styles/responsive-mobile.css";
import "./styles/responsive-compact.css";
import "./styles/roadmap-page.css";
import "./styles/roadmap-page-responsive.css";
import "./styles/roadmap-tablet.css";
import "./styles/roadmap-links.css";
import "./styles/module-page.css";
import "./styles/module-lessons.css";

enableSmoothWheel();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
