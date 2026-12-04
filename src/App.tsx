import { useEffect, useState } from 'react'

const modules = [
  { title: 'Lógica de programação', description: 'Aprenda a dividir problemas em passos.', duration: '4 aulas', icon: '01' },
  { title: 'Variáveis e tipos de dados', description: 'Dê nomes e guarde informações.', duration: '4 aulas', icon: '02' },
  { title: 'Condicionais', description: 'Ensine o programa a tomar decisões.', duration: '4 aulas', icon: '03' },
  { title: 'Loops', description: 'Repita tarefas sem escrever tudo de novo.', duration: '4 aulas', icon: '04' },
  { title: 'Funções', description: 'Organize instruções para usar de novo.', duration: '4 aulas', icon: '05' },
]

const lessons = [
  {
    title: 'O que é programar?',
    shortTitle: 'O que é programar?',
    intro: 'Programar é escrever instruções para um computador. Você escolhe o que precisa acontecer e organiza os passos para chegar lá.',
    concept: 'Pense em uma receita. Ela funciona porque cada passo está explicado e aparece na ordem certa. Um programa segue a mesma ideia.',
    exampleTitle: 'Uma receita para fazer café',
    example: ['Pegar uma xícara', 'Colocar o café', 'Adicionar água quente', 'Mexer e servir'],
    code: null,
    tip: 'O computador faz exatamente o que você pede. Instruções claras ajudam a evitar surpresas.',
    question: 'Qual sequência faz mais sentido para escovar os dentes?',
    options: ['Escovar, colocar pasta, pegar a escova', 'Pegar a escova, colocar pasta, escovar', 'Colocar pasta, escovar, pegar a escova'],
    answer: 1,
    hint: 'Antes de escovar, você precisa estar com a escova na mão e a pasta nela.',
    correct: 'Isso! Primeiro você pega a escova, depois coloca a pasta e então escova. A ordem transforma ações soltas em uma sequência que funciona.',
    retry: 'Ainda não. Imagine que você está fazendo cada ação agora. O que precisa estar na sua mão antes de começar a escovar?',
  },
  {
    title: 'Instruções e sequência',
    shortTitle: 'Instruções em ordem',
    intro: 'Um computador lê as instruções na ordem em que elas aparecem. Trocar a posição de um passo pode mudar o resultado.',
    concept: 'Na programação, cada linha costuma representar uma instrução. Vamos começar com `print()`, que mostra uma mensagem na tela.',
    exampleTitle: 'Três instruções em Python',
    example: ['print("Olá!")', 'print("Estou aprendendo")', 'print("Python")'],
    code: 'print("Olá!")\nprint("Estou aprendendo")\nprint("Python")',
    tip: 'Leia o código de cima para baixo. A saída aparece na mesma ordem das instruções.',
    question: 'O programa precisa mostrar “Bom dia!” antes de “Vamos programar!”. Qual código está na ordem certa?',
    options: ['print("Vamos programar!") e depois print("Bom dia!")', 'print("Bom dia!") e depois print("Vamos programar!")', 'As duas mensagens na mesma instrução, sem separação'],
    answer: 1,
    hint: 'A primeira mensagem que aparece no código é a primeira que o computador mostra.',
    correct: 'Perfeito! Como “Bom dia!” aparece primeiro no código, ela também aparece primeiro na tela.',
    retry: 'Confira a ordem pedida: “Bom dia!” deve aparecer primeiro. Qual opção começa com essa mensagem?',
  },
  {
    title: 'Pensando em passos',
    shortTitle: 'Divida o problema',
    intro: 'Problemas grandes ficam mais fáceis quando você divide o trabalho em pequenas ações que consegue conferir uma por uma.',
    concept: 'Esse planejamento antes do código é chamado de algoritmo: um conjunto de passos claros para resolver uma tarefa.',
    exampleTitle: 'Algoritmo para sair de casa',
    example: ['Conferir se está com a chave', 'Pegar a mochila', 'Abrir a porta', 'Sair e fechar a porta'],
    code: null,
    tip: 'Se um passo depende de outro, coloque primeiro aquilo de que você precisa.',
    question: 'Você quer enviar uma mensagem pelo celular. O que precisa acontecer antes de apertar “Enviar”?',
    options: ['Abrir a conversa e escrever a mensagem', 'Guardar o celular e esperar', 'Apertar “Enviar” e depois abrir a conversa'],
    answer: 0,
    hint: 'Para enviar uma mensagem, ela precisa estar escrita e a conversa precisa estar aberta.',
    correct: 'Boa! Abrir a conversa e escrever a mensagem são passos necessários antes de enviar.',
    retry: 'Pense no que o botão “Enviar” envia. A mensagem e a conversa precisam estar prontas primeiro.',
  },
  {
    title: 'Desafio: organize a rotina',
    shortTitle: 'Desafio final',
    intro: 'Hora de juntar tudo: leia o objetivo, pense nos passos necessários e escolha a sequência que realmente funciona.',
    concept: 'Você já praticou instruções, ordem e divisão de problemas. Use essas três ideias para resolver o desafio.',
    exampleTitle: 'Seu desafio',
    example: ['Objetivo: regar uma planta', 'Pense no que você precisa ter em mãos', 'Organize os passos até a água chegar à planta'],
    code: null,
    tip: 'Não tenha pressa. Imagine a cena acontecendo e procure o primeiro passo que torna os seguintes possíveis.',
    question: 'Qual sequência é a melhor para regar uma planta?',
    options: ['Pegar o regador, colocar água, regar a planta', 'Regar a planta, procurar o regador, colocar água', 'Colocar água na planta, pegar o regador, procurar a planta'],
    answer: 0,
    hint: 'Você vai precisar do regador e da água antes de conseguir regar.',
    correct: 'Você conseguiu! Organizou a tarefa em passos claros e na ordem certa. Essa é uma habilidade essencial para programar.',
    retry: 'Quase. Primeiro prepare o que vai usar; depois faça a ação principal. Qual opção segue essa ordem?',
  },
]

type Screen = 'home' | 'learn' | 'lesson'

function readProgress() {
  try {
    const saved = localStorage.getItem('codesocial-progress-v1')
    if (saved) {
      const parsed: unknown = JSON.parse(saved)
      if (Array.isArray(parsed)) return parsed.filter((value): value is number => Number.isInteger(value) && value >= 0 && value < lessons.length)
    }
    return localStorage.getItem('codesocial-lesson-1') === 'complete' ? [0] : []
  } catch {
    return []
  }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(() => window.location.pathname === '/aprender' ? 'learn' : window.location.pathname === '/aula' ? 'lesson' : 'home')
  const [completedLessons, setCompletedLessons] = useState<number[]>(readProgress)
  const [activeLesson, setActiveLesson] = useState(0)
  const [answer, setAnswer] = useState<number | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [moduleMessage, setModuleMessage] = useState(false)
  const lesson = lessons[activeLesson]
  const moduleComplete = completedLessons.length === lessons.length
  const totalProgress = Math.round((completedLessons.length / 20) * 100)

  useEffect(() => {
    if (screen === 'lesson') window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [screen, activeLesson])

  function openLesson(index: number) {
    if (index > completedLessons.length) return
    setActiveLesson(index)
    setAnswer(null)
    setShowHint(false)
    setScreen('lesson')
  }

  function completeLesson() {
    if (answer !== lesson.answer) return
    const next = [...new Set([...completedLessons, activeLesson])].sort((a, b) => a - b)
    setCompletedLessons(next)
    try {
      localStorage.setItem('codesocial-progress-v1', JSON.stringify(next))
      localStorage.setItem('codesocial-lesson-1', 'complete')
    } catch {
      // The lesson remains usable if local storage is unavailable.
    }
    if (activeLesson < lessons.length - 1) {
      setActiveLesson(activeLesson + 1)
      setAnswer(null)
      setShowHint(false)
    } else {
      setScreen('home')
      setModuleMessage(true)
      window.setTimeout(() => document.getElementById('trilha')?.scrollIntoView({ behavior: 'smooth' }), 50)
    }
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#inicio" onClick={() => setScreen('home')} aria-label="CodeSocial, início">
          <span className="brand-mark">&lt;/&gt;</span><span>CodeSocial</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="/aprender" onClick={(event) => { event.preventDefault(); window.history.pushState({}, '', '/aprender'); setScreen('learn') }}>Aprender</a>
          <a className="nav-cta" href="/aprender" onClick={(event) => { event.preventDefault(); window.history.pushState({}, '', '/aprender'); setScreen('learn') }}>Começar <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      {screen === 'home' ? (
        <main id="inicio">
          <section className="hero page-width">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> PROGRAMAÇÃO PARA COMEÇAR DO ZERO</p>
              <h1>Aprender a programar pode ser <span>simples.</span></h1>
              <div className="topics-marquee" aria-label="O que você vai aprender">
                <div className="topics-track">
                  {[0, 1].map((copy) => <div className="topics-group" key={copy} aria-hidden={copy === 1}>
                    <span>Lógica</span><i/><span>Python</span><i/><span>Variáveis</span><i/><span>Condicionais</span><i/><span>Loops</span><i/><span>Funções</span><i/>
                  </div>)}
                </div>
              </div>
              <p className="hero-description">Aulas curtas, exemplos do dia a dia e atividades para praticar. Aprenda no seu ritmo, sem cadastro.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="/aprender" onClick={(event) => { event.preventDefault(); window.history.pushState({}, '', '/aprender'); setScreen('learn') }}>Quero aprender <span aria-hidden="true">→</span></a>
              </div>
              <div className="hero-proof"><span>GRÁTIS</span><i/><span>DO ZERO</span><i/><span>NO SEU TEMPO</span></div>
            </div>
            <div className="hero-mascot-wrap">
              <div className="mascot-orbit" aria-hidden="true"/>
              <img className="hero-mascot" src="/mascote-bit.png" alt="Bit, mascote do CodeSocial, segurando um livro de programação"/>
              <div className="mascot-greeting"><span>Oi, eu sou o Bit!</span><small>Vamos aprender juntos?</small></div>
              <span className="mascot-spark spark-one" aria-hidden="true">✦</span><span className="mascot-spark spark-two" aria-hidden="true">✦</span>
            </div>
          </section>        </main>
      ) : screen === 'learn' ? (
        <main className="learn-page page-width">
          <button className="back-link" onClick={() => { window.history.pushState({}, '', '/'); setScreen('home') }}>Voltar para o início</button>
          <div className="learn-heading"><p className="eyebrow"><span className="eyebrow-line"/> APRENDA NO SEU TEMPO</p><h1>Sua trilha de aprendizado</h1><p>Escolha uma aula e avance passo a passo, no seu ritmo.</p></div>
          <section className="path-section page-width" id="trilha">
            <div className="section-heading">
              <div><p className="eyebrow"><span className="eyebrow-line"/> SUA TRILHA DE APRENDIZADO</p><h2>Vamos aprender juntos.</h2></div>
              <p className="section-aside">Cinco m�dulos curtos, com exemplos e<br/>atividades para praticar cada ideia.</p>
            </div>
            {moduleMessage && <div className="module-message" role="status"><span>??</span><p><strong>Parab�ns! Voc� concluiu o primeiro m�dulo.</strong><br/>A pr�xima trilha est� sendo preparada.</p><button onClick={() => setModuleMessage(false)} aria-label="Fechar mensagem">�</button></div>}
            <div className="path-map" role="list" aria-label="Trilha dos cinco m�dulos">
              <svg className="map-route" viewBox="0 0 1000 760" preserveAspectRatio="none" aria-hidden="true">
                <path className="route-base" d="M500 50 C500 105 700 145 700 200 C700 255 500 295 500 350 C500 405 300 445 300 500 C300 555 500 595 500 650" />
                <path className="route-progress" d={moduleComplete ? 'M500 50 C500 105 700 145 700 200 C700 255 500 295 500 350' : 'M500 50'} />
              </svg>
              {modules.map((item, index) => {
                const isAvailable = index === 0
                const isDone = index === 0 && moduleComplete
                const side = index === 1 ? 'shift-right label-left' : index === 3 ? 'shift-left label-right' : index === 4 ? 'label-left' : 'label-right'
                return (
                  <div className={`map-stage stage-${index} ${side}`} key={item.title} role="listitem">
                    <button className={`stage-node ${isAvailable ? 'node-available' : ''} ${isDone ? 'node-complete' : ''}`} onClick={() => isAvailable && openLesson(Math.min(completedLessons.length, lessons.length - 1))} disabled={!isAvailable} aria-label={`${item.title}${isAvailable ? ', come�ar ou continuar m�dulo' : ', em breve'}`}>
                      <span className="node-number">{isDone ? '?' : item.icon}</span>
                      {isAvailable && <span className="node-spark" aria-hidden="true">?</span>}
                    </button>
                    <div className={`stage-label ${isAvailable ? 'stage-label-current' : ''}`}>
                      <span className="stage-kicker">M�DULO {item.icon}</span>
                      <strong>{item.title}</strong>
                      <span className="stage-description">{item.description}</span>
                      <span className="stage-action">{isDone ? 'CONCLU�DO' : isAvailable ? `${completedLessons.length} DE 4 AULAS � ${item.duration}` : 'EM BREVE'} <span aria-hidden="true">{isAvailable ? '?' : ''}</span></span>
                    </div>
                  </div>
                )
              })}
              <div className="map-finish" aria-hidden="true"><span>+</span><small>MAIS CONTE�DO A CAMINHO</small></div>
            </div>
            <div className="path-foot"><span>{String(completedLessons.length).padStart(2, '0')} / 20 aulas</span><span className="path-progress"><i style={{ width: `${totalProgress}%` }}/></span><span>{totalProgress}% conclu�do</span></div>
          </section>
        </main>
      ) : (
        <main className="lesson page-width">
          <button className="back-link" onClick={() => setScreen('home')}>← Voltar para a trilha</button>
          <div className="lesson-layout">
            <aside className="lesson-sidebar">
              <a className="lesson-home-link" href="#trilha" onClick={() => setScreen('home')}>‹ Minha trilha</a>
              <p className="eyebrow"><span className="eyebrow-line"/> MÓDULO 01</p>
              <h2>Lógica de programação</h2>
              <div className="lesson-progress" aria-label={`${completedLessons.length} de 4 aulas concluídas`}><span style={{ width: `${(completedLessons.length / lessons.length) * 100}%` }}/></div>
              <p className="sidebar-caption">{completedLessons.length} DE 4 AULAS CONCLUÍDAS</p>
              <ol>{lessons.map((item, index) => {
                const locked = index > completedLessons.length
                const done = completedLessons.includes(index)
                return <li key={item.shortTitle} className={index === activeLesson ? 'current' : done ? 'lesson-done' : ''}><button onClick={() => openLesson(index)} disabled={locked} aria-current={index === activeLesson ? 'step' : undefined}><span>{done ? '✓' : locked ? '○' : String(index + 1).padStart(2, '0')}</span>{item.shortTitle}{locked && <small>Após a aula anterior</small>}</button></li>
              })}</ol>
              <div className="sidebar-encouragement"><img src="/mascote-bit.png" alt=""/><p><strong>Oi, sou o Bit!</strong>Aprender leva tempo. Você está no caminho certo.</p></div>
            </aside>

            <article className="lesson-content">
              <div className="lesson-heading"><p className="eyebrow">AULA {String(activeLesson + 1).padStart(2, '0')} <span className="lesson-heading-dot">·</span> {lessons.length} AULAS</p><h1>{lesson.title}</h1><p className="lesson-lead">{lesson.intro}</p></div>
              <section className="concept-card"><div className="concept-icon">💡</div><div><h2>A ideia principal</h2><p>{lesson.concept}</p></div></section>
              <section className="example-card"><div className="example-heading"><span className="example-icon">✦</span><div><span className="example-label">EXEMPLO EXPLICADO</span><h2>{lesson.exampleTitle}</h2></div></div>{lesson.code ? <pre className="lesson-code"><code>{lesson.code}</code><span>O computador executa uma linha por vez, de cima para baixo.</span></pre> : <ol className="example-steps">{lesson.example.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>)}</ol>}</section>
              <aside className="gentle-tip"><span>🌿</span><p><strong>Dica para lembrar</strong>{lesson.tip}</p></aside>

              <section className="exercise-card" aria-labelledby="exercise-title">
                <div className="exercise-topline"><span className="exercise-label">AGORA É SUA VEZ</span><span className="exercise-count">ATIVIDADE {String(activeLesson + 1).padStart(2, '0')} DE 04</span></div>
                <h2 id="exercise-title">{lesson.question}</h2>
                <p className="exercise-instruction">Escolha uma resposta. Se ficar em dúvida, peça uma dica.</p>
                <div className="answer-options">{lesson.options.map((option, index) => {
                  const selected = answer === index
                  const correct = selected && index === lesson.answer
                  const wrong = selected && index !== lesson.answer
                  return <button key={option} className={`answer-option ${correct ? 'answer-correct' : ''} ${wrong ? 'answer-wrong' : ''}`} onClick={() => setAnswer(index)} aria-pressed={selected}><span className="answer-letter">{String.fromCharCode(65 + index)}</span><span>{option}</span><span className="answer-mark" aria-hidden="true">{correct ? '✓' : wrong ? '↻' : '→'}</span></button>
                })}</div>
                {answer !== null && <p className={`answer-feedback ${answer === lesson.answer ? 'feedback-good' : 'feedback-try'}`} role="status"><span>{answer === lesson.answer ? '✨' : '💛'}</span>{answer === lesson.answer ? lesson.correct : lesson.retry}</p>}
                {showHint && <p className="hint-message" role="status"><span>💡</span>{lesson.hint}</p>}
                <div className="exercise-actions"><button className="hint-button" onClick={() => setShowHint(!showHint)} aria-expanded={showHint}>{showHint ? 'Esconder dica' : 'Preciso de uma dica'} <span aria-hidden="true">{showHint ? '−' : '?'}</span></button><button className="button button-primary lesson-next" disabled={answer !== lesson.answer} onClick={completeLesson}>{activeLesson === lessons.length - 1 ? 'Concluir módulo' : 'Entendi, próxima aula'} <span aria-hidden="true">→</span></button></div>
              </section>
              <p className="lesson-footer-note">Sem pressa. Você pode voltar e rever esta aula quando quiser.</p>
            </article>
          </div>
        </main>
      )}

      <footer className="site-footer"><a className="brand footer-brand" href="#inicio" onClick={() => setScreen('home')}><span className="brand-mark">&lt;/&gt;</span><span>CodeSocial</span></a><span>Conhecimento sem barreiras.</span><span>Feito para aprender. <span className="footer-heart">♥</span></span></footer>
    </>
  )
}
