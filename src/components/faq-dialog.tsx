import { useEffect, useRef, useState } from "react";
import { FaqAccordion } from "./faq-accordion";

export function FaqDialog() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
    if (!open && dialog.current?.open) dialog.current.close();
  }, [open]);

  return (
    <>
      <button className="faq-trigger" onClick={() => setOpen(true)}>
        Dúvidas frequentes
      </button>
      <dialog
        className="faq-dialog"
        ref={dialog}
        aria-labelledby="faq-dialog-title"
        onClose={() => setOpen(false)}
      >
        <figure className="faq-dialog-illustration" aria-hidden="true">
          <img src="/pyra-learning-faq.png" alt="" />
        </figure>
        <div className="faq-dialog-panel">
          <header className="faq-dialog-heading">
            <div>
              <h2 id="faq-dialog-title">Dúvidas frequentes</h2>
              <p>Informações para começar a estudar.</p>
            </div>
            <button
              className="faq-dialog-close"
              aria-label="Fechar"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </header>
          <div className="faq-list">
            <FaqAccordion />
          </div>
        </div>
      </dialog>
    </>
  );
}
