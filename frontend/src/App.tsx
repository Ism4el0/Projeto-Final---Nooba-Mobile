import { useCallback, useEffect, useRef, useState } from 'react'
import { Scheduling } from './Scheduling'
import { FirstAccess } from './FirstAccess'
import { InsuranceCard } from './InsuranceCard'
import { ExamPreparations } from './ExamPreparations'
import { useRegisterSW } from 'virtual:pwa-register/react'
import { Heading, Icon, Modal, Shortcut, Tip, type IconName, type ModalContent } from './components'
import { api, ApiError, clearLegacySession, type ExamResult, type PatientProfile } from './services/api'

type Page = 'home' | 'login' | 'first-access' | 'results' | 'appointments' | 'schedule' | 'insurance' | 'profile' | 'guidance' | 'help' | 'exam-preparations'
type Filter = 'all' | 'ready' | 'pending'
// Scheduling remains read-only until the upstream contract is homologated.
const navigation: { page: Page; icon: IconName; label: string }[] = [
  { page: 'home', icon: 'home', label: 'Início' }, { page: 'results', icon: 'file', label: 'Resultados' },
  { page: 'appointments', icon: 'calendar', label: 'Agenda' }, { page: 'profile', icon: 'user', label: 'Perfil' }
]
const questions = [
  ['Como acessar meu resultado?', 'Abra Resultados e selecione Disponíveis. Quando houver documento liberado, Ver resultado abre o laudo em uma nova janela. Permita pop-ups para este site.'],
  ['Como recebo meu acesso?', 'Solicite seu acesso diretamente à clínica. Este ambiente local está em homologação e não oferece recuperação de senha.'],
  ['Como alterar um agendamento?', 'A agenda ainda não está integrada. Entre em contato com a clínica para consultar ou alterar seus agendamentos.']
]

export default function App() {
  const [patient, setPatient] = useState<PatientProfile | null>(null)
  const [page, setPage] = useState<Page>('login')
  const [booting, setBooting] = useState(true)
  const [linkLoading, setLinkLoading] = useState<number | null>(null)
  const epoch = useRef(0)
  const resultsRequest = useRef<AbortController | null>(null)
  const requests = useRef(new Set<AbortController>())
  const popups = useRef(new Set<Window>())
  const invalidate = useCallback(() => {
    epoch.current++
    requests.current.forEach(controller => controller.abort())
    requests.current.clear()
    popups.current.forEach(popup => popup.close())
    popups.current.clear()
  }, [])
  const controller = () => {
    const value = new AbortController()
    requests.current.add(value)
    return value
  }
  const [filter, setFilter] = useState<Filter>('all')
  const [modal, setModal] = useState<ModalContent | null>(null)
  
  // Estado de login
  const [loginInput, setLoginInput] = useState('')
  const [senhaInput, setSenhaInput] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const [authError, setAuthError] = useState('')

  // Estado de exames
  const [realExams, setRealExams] = useState<ExamResult[]>([])
  const [loadingExams, setLoadingExams] = useState(false)
  const [examsError, setExamsError] = useState('')

  const main = useRef<HTMLElement>(null)
  const firstRender = useRef(true)
  const { needRefresh: [needRefresh, setNeedRefresh], updateServiceWorker } = useRegisterSW()

  useEffect(() => {
    main.current?.scrollTo(0, 0)
    if (firstRender.current) { firstRender.current = false; return }
    main.current?.querySelector<HTMLElement>('#screen-heading')?.focus({ preventScroll: true })
  }, [page])

  const clearSession = useCallback(() => {
    invalidate()
    setPatient(null)
    setRealExams([])
    setExamsError('')
    setLoadingExams(false)
    setLinkLoading(null)
    setModal(null)
    setFilter('all')
    setLoginInput('')
    setSenhaInput('')
    setPage('login')
  }, [invalidate])

  useEffect(() => {
    clearLegacySession()
    const task = controller()
    const version = epoch.current
    api.me(task.signal).then(({ patient }) => {
      if (version !== epoch.current) return
      setPatient(patient)
      setPage('home')
    }).catch(error => {
      if (version !== epoch.current) return
      if (!(error instanceof ApiError && error.status === 401)) setAuthError('Não foi possível verificar a sessão. Tente entrar novamente.')
    }).finally(() => {
      requests.current.delete(task)
      if (version === epoch.current) setBooting(false)
    })
    return invalidate
  }, [invalidate])

  const loadExams = useCallback(() => {
    resultsRequest.current?.abort()
    const task = new AbortController()
    resultsRequest.current = task
    requests.current.add(task)
    const version = epoch.current
    setLoadingExams(true)
    setExamsError('')
    setRealExams([])
    api.getResults(task.signal).then(items => {
      if (version === epoch.current && !task.signal.aborted) setRealExams(items)
    }).catch(error => {
      if (version !== epoch.current || task.signal.aborted) return
      if (error instanceof ApiError && error.status === 401) clearSession()
      else setExamsError('Não foi possível carregar seus exames. Tente novamente.')
    }).finally(() => {
      requests.current.delete(task)
      if (version === epoch.current && !task.signal.aborted) setLoadingExams(false)
    })
    return () => { task.abort(); requests.current.delete(task) }
  }, [clearSession])
  useEffect(() => {
    if (patient && page === 'results') return loadExams()
  }, [patient, page, loadExams])

  const go = (next: Page) => setPage(patient || next === 'first-access' ? next : 'login')
  const show = (title: string, text: string) => setModal({ title, text })
  const back = (next: Page, label: string) => <button className="back" onClick={() => go(next)}>← {label}</button>
  const activePage = page === 'schedule' ? 'appointments' : page === 'insurance' ? 'profile' : page

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (authLoading || booting) return
    if (!loginInput.trim() || !senhaInput || loginInput.length > 100) {
      setAuthError('Preencha seu login e senha.')
      return
    }

    setAuthLoading(true)
    setAuthError('')

    invalidate()
    const task = controller()
    const version = epoch.current
    try {
      const res = await api.login(loginInput.trim(), senhaInput, task.signal)
      if (version !== epoch.current) return
      setPatient(res.patient)
      setRealExams([])
      setPage('home')
      setLoginInput('')
      setSenhaInput('')
    } catch {
      if (version === epoch.current) setAuthError('Não foi possível entrar. Verifique suas credenciais e a conexão.')
    } finally {
      requests.current.delete(task)
      if (version === epoch.current) setAuthLoading(false)
    }
  }

  const handleLogout = async () => {
    clearSession()
    setAuthLoading(true)
    const task = controller()
    const version = epoch.current
    try { await api.logout(task.signal) }
    catch (error) {
      if (version === epoch.current && !(error instanceof ApiError && error.status === 401)) setAuthError('Os dados foram limpos desta tela, mas não foi possível confirmar a saída no servidor. Tente sair novamente antes de fechar.')
    } finally {
      requests.current.delete(task)
      if (version === epoch.current) setAuthLoading(false)
    }
  }

  const handleOpenLaudo = async (examId: number) => {
    if (!patient || linkLoading !== null) return
    const popup = window.open('about:blank', '_blank')
    if (!popup) {
      show('Janela bloqueada', 'Permita pop-ups para este site nas configurações do navegador e clique novamente em Ver resultado. Nenhum link foi gerado.')
      return
    }
    popup.opener = null
    popup.document.title = 'Abrindo laudo'
    const meta = popup.document.createElement('meta')
    meta.name = 'referrer'
    meta.content = 'no-referrer'
    popup.document.head.append(meta)
    popup.document.body.textContent = 'Aguarde enquanto o documento é preparado.'
    popups.current.add(popup)
    setLinkLoading(examId)
    const task = controller()
    const version = epoch.current
    try {
      const url = await api.getPrintLink(examId, task.signal)
      if (version !== epoch.current) { popup.close(); return }
      popup.location.replace(url)
    } catch (error) {
      popup.close()
      if (version !== epoch.current) return
      if (error instanceof ApiError && error.status === 401) clearSession()
      else if (error instanceof ApiError && error.status === 409) show('Documento ainda indisponível', 'O Klingo ainda não disponibilizou um arquivo para abrir.')
      else show('Erro ao abrir laudo', 'Não foi possível abrir o documento. Tente novamente.')
    } finally {
      requests.current.delete(task)
      popups.current.delete(popup)
      if (version === epoch.current) setLinkLoading(null)
    }
  }

  const patientName = patient?.nome || 'paciente'
  const initials = patient?.nome
    ? patient.nome.split(' ').filter(Boolean).slice(0, 2).map(n => n[0].toUpperCase()).join('')
    : '—'

  const displayedExams = realExams.map(ex => ({
        id: String(ex.id),
        rawId: ex.id,
        name: ex.procedimento,
        date: ex.data,
        status: ex.status,
        statusDescricao: ex.statusDescricao,
        temPdf: ex.temPdf,
        podeConsultarDocx: ex.podeConsultarDocx,
      }))

  const filteredExams = displayedExams.filter(item => filter === 'all' || item.status === filter)

  function screen() {
    switch (page) {
      case 'home': return <>
        <Heading title={`Olá, ${patientName} ☀`} subtitle="Do que você precisa hoje?" />
        <section className="hero"><span className="label">Seus resultados</span><h3>Acompanhe<br />seus resultados.</h3><p>Consulte seus exames com tranquilidade,<br />no seu tempo.</p><button className="primary" onClick={() => go('results')}>Consultar resultado →</button></section>
        <div className="grid">
          <Shortcut icon="calendar" title="Agendar consulta" description="Encontre um horário" onClick={() => go('schedule')} />
          <Shortcut icon="shield" title="Meu convênio" description="Informações do plano" onClick={() => go('insurance')} />
          <Shortcut icon="heart" title="Preparos e cuidados" description="Antes do procedimento" onClick={() => go('guidance')} />
          <Shortcut icon="help" title="Preciso de ajuda" description="Conte com o NOOBA" onClick={() => go('help')} />
        </div>
        <div className="section-heading"><h3>Próxima consulta</h3><button className="text-button" onClick={() => go('appointments')}>Ver agenda</button></div>
        <div className="card"><p>Agenda ainda não integrada. Confirme seus agendamentos diretamente com a clínica.</p></div><p className="footer">Cuidado que evolui com você!</p>
      </>
      case 'results': return <>
        <Heading title="Meus resultados" subtitle="Seus exames, reunidos em um só lugar." />
        <div className="tabs" role="group" aria-label="Filtrar resultados">
          {([['all', 'Todos'], ['ready', 'Disponíveis'], ['pending', 'Em andamento']] as const).map(([value, label]) => <button key={value} aria-pressed={filter === value} className={filter === value ? 'active' : ''} onClick={() => setFilter(value)}>{label}</button>)}
        </div>
        
        {loadingExams && <div className="card align-center" role="status"><p>Carregando exames...</p></div>}
        {examsError && <div className="tip" role="alert"><p>{examsError}</p><button className="text-button" onClick={loadExams}>Tentar novamente</button></div>}
        <button className="text-button" disabled={loadingExams} onClick={loadExams}>Atualizar resultados</button>

        <p className="sr-only" role="status">{filteredExams.length} resultado(s)</p>
        {!loadingExams && !examsError && filteredExams.map(result => <article className="card" key={result.id}>
          <span className={`badge ${result.status === 'pending' ? 'pending' : ''}`}>{result.statusDescricao}</span>
          <div className="row"><Icon name="file" /><div><strong>{result.name}</strong><p>{result.date}</p></div></div><div className="divider" />
          {result.status === 'ready' && (result.temPdf || result.podeConsultarDocx) ? (
            <button className="primary soft full" disabled={linkLoading !== null} onClick={() => handleOpenLaudo(result.rawId)}>
              {linkLoading === result.rawId ? 'Abrindo resultado...' : result.temPdf ? 'Ver resultado' : 'Consultar documento'}
            </button>
          ) : (
            <p>Documento ainda não disponível para visualização.</p>
          )}
        </article>)}

        {!loadingExams && !examsError && !filteredExams.length && (
          <div className="card align-center"><p>Nenhum exame encontrado nesta categoria.</p></div>
        )}

        <Tip><Icon name="shield" /><div><strong>Seu acesso é pessoal</strong><p>Os resultados são liberados pela equipe médica e devem ser avaliados pelo profissional que acompanha você.</p></div></Tip>
      </>
      case 'appointments': return <>
        <Heading title="Minha agenda" subtitle="Acompanhe seus próximos cuidados." />
        <button className="primary full" onClick={() => go('schedule')}>+ Agendar uma consulta · demo</button>
        <div className="section-heading"><h3>Próximos agendamentos</h3></div><div className="card"><p>Agenda ainda não integrada. Confirme seus agendamentos diretamente com a clínica.</p></div>
        <p className="footer">Não é possível consultar, alterar ou criar reservas nesta versão.</p>
      </>
      case 'schedule': return <>
        {back('appointments', 'Minha agenda')}<Heading title="Agendar consulta" subtitle="Escolha uma das especialidades do NOOBA." />
        <Scheduling onExpired={clearSession} />
      </>
      case 'insurance': return <>
        {back('profile', 'Meu perfil')}<Heading title="Meu convênio" subtitle="Informações vinculadas ao seu cadastro." />
        <InsuranceCard patient={patient} />
        <Tip><div><strong>Importante</strong><p>Os dados do cadastro não comprovam cobertura ou autorização prévia. Confirme com a clínica e sua operadora antes de realizar exames ou consultas.</p></div></Tip>
      </>
      case 'profile': return <>
        <Heading title="Meu perfil" subtitle="Seu cadastro oficial no NOOBA." />
        <div className="card row">
          <div className="avatar avatar-static">{initials}</div>
          <div>
            <strong>{patient?.nome || 'Paciente'}</strong>
            <p>{patient?.id_paciente ? `Prontuário / ID: ${patient.id_paciente}` : 'Paciente titular'}</p>
          </div>
        </div>
        <div className="grid">
          <Shortcut icon="shield" title="Meu convênio" description="Dados do plano" onClick={() => go('insurance')} />
          <Shortcut icon="help" title="Ajuda" description="Dúvidas sobre o acesso" onClick={() => go('help')} />
        </div>
        <div className="card spaced">
          <strong>Dados cadastrais</strong>
          {patient?.email && <><div className="field">E-mail</div><div className="value">{patient.email}</div></>}
          {patient?.cpf && <><div className="field">CPF</div><div className="value">{patient.cpf}</div></>}
          <div className="field">Status da sessão</div>
          <div className="value">Sessão iniciada · homologação</div>
        </div>
        <button className="primary soft full" style={{ color: '#891d41' }} onClick={handleLogout}>
          Sair da conta
        </button>
      </>
      case 'guidance': return <>
        {back('home', 'Início')}<Heading title="Preparos e cuidados" subtitle="Informações claras para cada etapa do seu atendimento." />
        <button className="card full row align-left" onClick={() => go('exam-preparations')}>
          <Icon name="file" />
          <div className="grow" style={{ textAlign: 'left' }}>
            <strong style={{ display: 'block' }}>Preparo para exames</strong>
            <small style={{ color: 'var(--muted)', display: 'block', marginTop: 2 }}>Orientações para 17 procedimentos do NOOBA</small>
          </div>
          <span aria-hidden="true">→</span>
        </button>
        <button className="card full row align-left" onClick={() => show('Antes da consulta', 'Recomendamos chegar com 15 minutos de antecedência ao horário agendado. Traga documento oficial com foto, carteirinha do convênio e todos os exames, relatórios ou receitas médicas anteriores pertinentes ao seu caso.')}>
          <Icon name="file" />
          <div className="grow" style={{ textAlign: 'left' }}>
            <strong style={{ display: 'block' }}>Antes da consulta</strong>
            <small style={{ color: 'var(--muted)', display: 'block', marginTop: 2 }}>Recomendações para o dia da consulta</small>
          </div>
          <span aria-hidden="true">→</span>
        </button>
        <button className="card full row align-left" onClick={() => show('Documentos para o atendimento', 'Para atendimento pelo convênio, é indispensável apresentar documento oficial com foto (RG ou CNH), carteirinha física ou digital válida do plano de saúde e a solicitação médica original dentro do prazo de validade.')}>
          <Icon name="file" />
          <div className="grow" style={{ textAlign: 'left' }}>
            <strong style={{ display: 'block' }}>Documentos para o atendimento</strong>
            <small style={{ color: 'var(--muted)', display: 'block', marginTop: 2 }}>Documentação necessária na recepção</small>
          </div>
          <span aria-hidden="true">→</span>
        </button>
        <Tip><p>Para que seu exame seja seguro e confiável, siga com atenção o preparo específico. Em caso de dúvidas clínicas ou alterações de saúde, entre em contato com a equipe da NOOBA antes do seu horário.</p></Tip>
      </>
      case 'exam-preparations': return <ExamPreparations onBack={() => go('guidance')} />
      case 'help': return <>
        {back('home', 'Início')}<Heading title="Como podemos ajudar?" subtitle="Estamos por perto quando você precisar." />
        {questions.map(([title, text]) => <button className="card full align-left" key={title} onClick={() => show(title, text)}><strong>{title}</strong></button>)}
        <button className="primary full" onClick={() => show('Atendimento NOOBA', 'Central de atendimento oficial: entre em contato pelo telefone ou WhatsApp da NOOBA para dúvidas sobre agendamentos ou laudos.')}>Falar com a NOOBA</button>
        <p className="footer">Canal de atendimento direto da clínica.</p>
      </>
      case 'first-access': return <FirstAccess onBack={() => setPage('login')} />
      case 'login': return <div className="login">
       <Heading title="Cuidado que evolui com você!" subtitle="Acesse com o login e senha gerados pelo NOOBA" />
        
        {authError && <div id="auth-error" role="alert" className="tip" style={{ borderColor: '#891d41', background: '#faedf2' }}><p style={{ color: '#891d41' }}>{authError}</p></div>}

        <form onSubmit={handleLogin}>
          <label htmlFor="portal-login">Login</label>
          <input
            id="portal-login"
            value={loginInput}
            onChange={e => setLoginInput(e.target.value)}
            placeholder="Digite seu login"
            maxLength={100}
            required
            aria-describedby={authError ? 'auth-error' : undefined}
            autoComplete="username"
            disabled={authLoading || booting}
          />

          <label htmlFor="portal-senha">Senha</label>
          <input
            id="portal-senha"
            type="password"
            value={senhaInput}
            onChange={e => setSenhaInput(e.target.value)}
            placeholder="Digite sua senha"
            autoComplete="current-password"
            disabled={authLoading || booting}
          />

          <button className="primary full spaced" type="submit" disabled={authLoading || booting}>
            {authLoading ? 'Verificando com a NOOBA...' : 'Entrar no aplicativo'}
          </button>
        </form>

        <button className="text-button full" type="button" onClick={() => setPage('first-access')}>
          Primeiro acesso ao portal
        </button>

        <button className="text-button full" onClick={() => show('Ajuda com o Convite Portal', 'O login e a senha são fornecidos diretamente pela recepção da NOOBA ao emitir o Convite Portal. Caso não tenha recebido ou tenha esquecido, solicite um novo acesso junto à clínica.')}>
          Preciso de ajuda para acessar
        </button>
        {booting && <p role="status">Verificando sessão...</p>}
        <button className="text-button full" disabled={authLoading || booting} onClick={handleLogout}>Encerrar sessão no servidor</button>
        <p className="footer">Ambiente local em homologação. Não utilizar em produção.</p>
      </div>
    }
  }

  return <div className="studio">
    <aside className="intro"><img className="intro-logo" src="/nooba-logo.png" alt="NOOBA — Núcleo de Otorrino da Bahia" /><h1>Seu cuidado.<br />Mais perto<br />de você.</h1><p>Uma experiência pensada para o celular: menos etapas, informações claras e os serviços do NOOBA sempre à mão.</p>
      <div className="swatches"><div className="swatch"><i className="wine" />Vinho · #8B1D41</div><div className="swatch"><i className="peach" />Pêssego · #F5A67F</div><div className="swatch"><i className="paper" />Creme · #FAF7F5</div></div>
      <p className="note">Portal mobile NOOBA · Redesign UX/UI + Laudos DOCX<br />Integração em validação com o backend BFF.<br />Não utilizar em produção.</p>
    </aside>
    <div className="device"><a className="skip" href="#main">Pular para o conteúdo</a><div className="demo">NOOBA · HOMOLOGAÇÃO LOCAL</div>
      <header className="top top-burgundy">
        <div className="brand-pill">
          <img className="brand-logo" src="/nooba-logo.png" alt="NOOBA — Núcleo de Otorrino da Bahia" width="283" height="69" />
        </div>
        <button disabled={!patient} className="avatar glass-btn" onClick={() => go('profile')} aria-label="Abrir meu perfil">{initials}</button>
      </header>
      {needRefresh && <div className="update" role="status">Nova versão disponível.<button onClick={() => void updateServiceWorker(true)}>Atualizar</button><button onClick={() => setNeedRefresh(false)}>Depois</button></div>}
      <main className="content" id="main" ref={main} tabIndex={-1} aria-label="Conteúdo do portal">{screen()}</main>
      {patient && page !== 'login' && <nav className="nav" aria-label="Navegação principal">{navigation.map(item => <button key={item.page} className={activePage === item.page ? 'active' : ''} aria-current={activePage === item.page ? 'page' : undefined} onClick={() => go(item.page)}><Icon name={item.icon} />{item.label}</button>)}</nav>}
    </div><Modal content={modal} onClose={() => setModal(null)} />
  </div>
}
