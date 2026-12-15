import { useEffect, useRef, useState } from 'react'
import { api, ApiError } from './services/api'

export function FirstAccess({ onBack }: { onBack: () => void }) {
  const [nome, setNome] = useState('')
  const [cpf, setCpf] = useState('')
  const [nascimento, setNascimento] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const pending = useRef<AbortController | null>(null)
  useEffect(() => () => pending.current?.abort(), [])
  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (pending.current) return
    const task = new AbortController()
    pending.current = task
    setBusy(true)
    setError('')
    try {
      await api.firstAccess({ nome: nome.trim(), cpf, nascimento }, task.signal)
      if (!task.signal.aborted) { setDone(true); setNome(''); setCpf(''); setNascimento('') }
    } catch (err) {
      if (!task.signal.aborted) setError(err instanceof ApiError && err.status === 400
        ? 'Confira o nome completo, CPF e data de nascimento.'
        : err instanceof ApiError && err.status === 429
          ? 'Muitas tentativas. Aguarde antes de tentar novamente.'
          : 'Serviço de primeiro acesso indisponível no momento. Entre em contato com a NOOBA.')
    } finally {
      if (!task.signal.aborted) { setBusy(false); pending.current = null }
    }
  }
  return <div className="login">
    <button className="back" onClick={onBack}>← Voltar ao login</button>
    <h2 id="screen-heading" tabIndex={-1}>Primeiro acesso</h2>
    <p>Informe os dados do seu cadastro na clínica. As instruções são destinadas somente ao e-mail já registrado. Para atualizar seu e-mail, procure a NOOBA.</p>
    {done ? <p role="status">Se os dados corresponderem ao cadastro, você receberá as instruções no e-mail já registrado na clínica. Se precisar, entre em contato com a NOOBA.</p> : <form onSubmit={submit}>
      <label htmlFor="first-name">Nome completo</label>
      <input id="first-name" autoComplete="name" required maxLength={160} value={nome} onChange={e => setNome(e.target.value)} disabled={busy} />
      <label htmlFor="first-cpf">CPF</label>
      <input id="first-cpf" inputMode="numeric" autoComplete="off" required maxLength={14} value={cpf} onChange={e => setCpf(e.target.value)} disabled={busy} />
      <label htmlFor="first-birth">Data de nascimento</label>
      <input id="first-birth" type="date" autoComplete="bday" required min="1900-01-01" max={new Date().toISOString().slice(0, 10)} value={nascimento} onChange={e => setNascimento(e.target.value)} disabled={busy} />
      {error && <p role="alert">{error}</p>}
      <button className="primary full spaced" disabled={busy} type="submit">{busy ? 'Aguarde...' : 'Solicitar primeiro acesso'}</button>
    </form>}
  </div>
}
