import { useMemo, useState } from 'react'
import { allLessons, modules } from './data/course'

function Icon({ name }: { name: 'check' | 'chevron' | 'play' | 'copy' | 'arrow' }) {
  const paths = {
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    play: <path d="m8 5 11 7-11 7V5Z" />,
    copy: <><rect x="8" y="8" width="12" height="12" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></>,
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
  }
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

export default function App() {
  const [activeLesson, setActiveLesson] = useState(2)
  const [expandedModule, setExpandedModule] = useState(0)
  const [completed, setCompleted] = useState<number[]>([0, 1])
  const [ranCode, setRanCode] = useState(false)
  const [copied, setCopied] = useState(false)
  const current = allLessons[activeLesson]
  const currentModule = useMemo(() => modules.findIndex((module) => module.lessons.includes(current)), [current])
  const progress = Math.round((completed.length / allLessons.length) * 100)

  function selectLesson(moduleIndex: number, lessonIndex: number) {
    const nextIndex = modules.slice(0, moduleIndex).reduce((sum, module) => sum + module.lessons.length, 0) + lessonIndex
    setActiveLesson(nextIndex)
    setExpandedModule(moduleIndex)
    setRanCode(false)
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(current.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  function finishLesson() {
    setCompleted((value) => value.includes(activeLesson) ? value : [...value, activeLesson])
    if (activeLesson < allLessons.length - 1) {
      setActiveLesson(activeLesson + 1)
      setExpandedModule(modules.findIndex((module) => module.lessons.includes(allLessons[activeLesson + 1])))
    }
    setRanCode(false)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Código Claro, início"><span className="brand-mark">c</span><span>Código Claro</span></a>
        <nav className="primary-nav" aria-label="Navegação principal"><a className="nav-active" href="#curso">Curso</a><a href="#projetos">Projetos</a><a href="#recursos">Recursos</a></nav>
        <button className="profile-button" aria-label="Perfil de estudante"><span>MC</span><i /></button>
      </header>

      <main className="page" id="curso">
        <section className="course-intro">
          <div className="intro-copy">
            <p className="eyebrow">TRILHA DE APRENDIZADO <span>·</span> 12 AULAS</p>
            <h1>Python, do zero ao<br className="desktop-break" /> primeiro projeto.</h1>
            <p className="intro-description">Aprenda Python na prática, construindo um projeto real passo a passo.</p>
          </div>
          <div className="intro-aside"><span className="python-symbol">Py</span><span>Fundamentos<br />até a prática</span></div>
        </section>

        <section className="progress-section" aria-label="Progresso do curso">
          <div className="progress-heading"><div><span>Seu progresso</span><strong>{completed.length} <small>de {allLessons.length} aulas</small></strong></div><span className="progress-percent">{progress}%</span></div>
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
        </section>

        <div className="learning-grid">
          <section className="lesson-panel" aria-labelledby="lesson-title">
            <div className="lesson-meta"><span>AULA {activeLesson + 1} DE {allLessons.length}</span><span className="meta-dot" /> <span>{modules[currentModule]?.title.toUpperCase()}</span></div>
            <h2 id="lesson-title">{current.title}</h2>
            <p className="lesson-summary">{current.summary}</p>

            <div className="editor" aria-label="Exemplo de código Python">
              <div className="editor-bar"><div className="file-label"><span className="file-python">Py</span><span>exemplo.py</span><span className="file-unsaved" /></div><div className="editor-actions"><button className="icon-button" onClick={copyCode} aria-label="Copiar código"><Icon name="copy" /></button><button className="run-button" onClick={() => setRanCode((value) => !value)}><Icon name="play" /> <span>Executar</span></button></div></div>
              <pre className="code-area"><code>{current.code.split('\n').map((line, index) => <span className="code-line" key={`${index}-${line}`}><i>{index + 1}</i><span>{line || ' '}</span></span>)}</code></pre>
              {ranCode && <div className="console-output"><span>SAÍDA</span><code>{activeLesson === 2 ? 'Nome: Ana\nIdade: 25\nAltura: 1.68\nEstudando Python: True' : activeLesson === 1 ? 'Olá, mundo!\nMeu primeiro programa' : 'Olá, Ana!'}</code></div>}
              {copied && <span className="copy-feedback" role="status">Código copiado</span>}
            </div>

            <div className="lesson-note"><span className="note-icon">i</span><p><strong>Experimente:</strong> altere os valores e execute o código para ver o que muda.</p></div>
            <div className="lesson-bottom"><span>Quando estiver pronto, avance para a próxima aula.</span><button className="complete-button" onClick={finishLesson}>{completed.includes(activeLesson) ? 'Continuar aula' : 'Concluir aula'} <Icon name="arrow" /></button></div>
          </section>

          <aside className="curriculum" aria-labelledby="curriculum-heading">
            <div className="curriculum-title"><div><span className="curriculum-overline">SUA JORNADA</span><h2 id="curriculum-heading">Conteúdo do curso</h2></div><span className="curriculum-count">{allLessons.length} aulas</span></div>
            <div className="module-list">
              {modules.map((module, moduleIndex) => {
                const firstLessonIndex = modules.slice(0, moduleIndex).reduce((sum, item) => sum + item.lessons.length, 0)
                const moduleDone = module.lessons.every((_, lessonIndex) => completed.includes(firstLessonIndex + lessonIndex))
                const open = expandedModule === moduleIndex
                return <section className={`module ${open ? 'module-open' : ''}`} key={module.title}>
                  <button className="module-heading" aria-expanded={open} onClick={() => setExpandedModule(open ? -1 : moduleIndex)}><span className={`module-number ${moduleDone ? 'number-done' : ''}`}>{moduleDone ? <Icon name="check" /> : String(moduleIndex + 1).padStart(2, '0')}</span><span className="module-name">{module.title}</span><span className={`module-chevron ${open ? 'chevron-open' : ''}`}><Icon name="chevron" /></span></button>
                  {open && <ol className="lesson-list">{module.lessons.map((lesson, lessonIndex) => {
                    const globalIndex = firstLessonIndex + lessonIndex
                    const isActive = activeLesson === globalIndex
                    const isDone = completed.includes(globalIndex)
                    return <li key={lesson.title}><button className={`lesson-link ${isActive ? 'lesson-active' : ''} ${isDone ? 'lesson-done' : ''}`} onClick={() => selectLesson(moduleIndex, lessonIndex)} aria-current={isActive ? 'step' : undefined}><span className="lesson-status">{isDone ? <Icon name="check" /> : isActive ? <i /> : <b />}</span><span>{lesson.title}</span></button></li>
                  })}</ol>}
                </section>
              })}
            </div>
            <div className="curriculum-footer"><span className="footer-line" /><span>UM PASSO DE CADA VEZ</span><span className="footer-line" /></div>
          </aside>
        </div>
        <footer className="page-footer"><span>Aprender é construir, linha por linha.</span><span>PYTHON PARA QUEM ESTÁ COMEÇANDO</span></footer>
      </main>
    </div>
  )
}
