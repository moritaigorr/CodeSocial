import { Icon } from "./icons";
import type { Lesson } from "../data/types";

type CodeEditorProps = {
  code: string;
  codeKind?: Lesson["codeKind"];
  copied: boolean;
  onCopyCode: () => void;
  onShowExecutionHelp: () => void;
  showExecutionHelp: boolean;
};

export function CodeEditor({
  code,
  codeKind = "python",
  copied,
  onCopyCode,
  onShowExecutionHelp,
  showExecutionHelp,
}: CodeEditorProps) {
  const isTerminal = codeKind === "terminal";

  return (
    <fieldset
      className="editor"
      aria-label={
        isTerminal
          ? "Exemplo de comandos do terminal"
          : "Exemplo de código Python"
      }
    >
      <div className="editor-bar">
        <div className="file-label">
          <span className="file-python">{isTerminal ? "$" : "Py"}</span>
          <span>{isTerminal ? "terminal" : "exemplo.py"}</span>
          <span className="file-unsaved" />
        </div>
        <div className="editor-actions">
          <button
            className="icon-button"
            onClick={onCopyCode}
            aria-label="Copiar código"
          >
            <Icon name="copy" />
          </button>
          <button className="run-button" onClick={onShowExecutionHelp}>
            <Icon name="play" /> <span>Como executar</span>
          </button>
        </div>
      </div>
      <pre className="code-area">
        <code>
          {code.split("\n").map((line, index) => (
            <span className="code-line" key={`${index}-${line}`}>
              <i>{index + 1}</i>
              <span>{line || " "}</span>
            </span>
          ))}
        </code>
      </pre>
      {showExecutionHelp && (
        <output className="console-output">
          <span>EXECUÇÃO</span>
          <span className="console-message">
            Esta página ainda não executa Python. Copie o código para testá-lo
            no seu ambiente.
          </span>
        </output>
      )}
      {copied && <output className="copy-feedback">Código copiado</output>}
    </fieldset>
  );
}
