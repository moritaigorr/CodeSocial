import { Icon } from "./icons";

type CodeEditorProps = {
  activeLesson: number;
  code: string;
  copied: boolean;
  onCopyCode: () => void;
  onToggleRun: () => void;
  ranCode: boolean;
};

const lessonOutputs = [
  "Olá, Ana!",
  "Olá, mundo!\nMeu primeiro programa",
  "Nome: Ana\nIdade: 25\nAltura: 1.68\nEstudando Python: True",
];

export function CodeEditor({
  activeLesson,
  code,
  copied,
  onCopyCode,
  onToggleRun,
  ranCode,
}: CodeEditorProps) {
  return (
    <div className="editor" aria-label="Exemplo de código Python">
      <div className="editor-bar">
        <div className="file-label">
          <span className="file-python">Py</span>
          <span>exemplo.py</span>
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
          <button className="run-button" onClick={onToggleRun}>
            <Icon name="play" /> <span>Executar</span>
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
      {ranCode && (
        <div className="console-output">
          <span>SAÍDA</span>
          <code>{lessonOutputs[activeLesson] ?? "Olá, Ana!"}</code>
        </div>
      )}
      {copied && <output className="copy-feedback">Código copiado</output>}
    </div>
  );
}
