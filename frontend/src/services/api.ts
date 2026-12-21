const API_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/^\uFEFF/, '').trim().replace(/\/$/, '')

export interface PatientProfile {
  id?: number
  id_paciente?: number
  nome?: string
  email?: string
  cpf?: string
  convenio?: { nome?: string; plano?: string; carteirinha?: string; validade?: string }
}
export interface ExamResult {
  id: number
  procedimento: string
  data: string
  status: 'ready' | 'pending'
  statusDescricao: string
  temPdf: boolean
  podeConsultarDocx?: boolean
}
export interface SchedulingDoctor {
  id: number
  nome: string
  crm?: string
}
export interface SchedulingSlot {
  id_agenda: number
  data: string
  hora: string
  medicoId: number
  medicoNome: string
  localNome: string
  procedimentoNome: string
}
export interface SchedulingProfessionalsResponse {
  especialidade: string
  procedimento: { id: number; nome: string }
  plano: { id: number; nome: string; operadora: string }
  profissionais: SchedulingDoctor[]
  status?: string
  message?: string
}
export interface SchedulingAvailabilityResponse {
  especialidade: string
  inicio: string
  fim: string
  slots: SchedulingSlot[]
}
export class ApiError extends Error {
  constructor(public status: number) { super(status === 401 ? 'Sessão encerrada. Entre novamente.' : 'Não foi possível concluir a solicitação. Tente novamente.') }
}
export function clearLegacySession() {
  try {
    localStorage.removeItem('nooba_token')
    localStorage.removeItem('nooba_patient')
  } catch { /* Storage may be unavailable; session is kept only in memory. */ }
}
export function validateReportUrl(value: string): string {
  const url = new URL(value)
  const denied = () => new Error('Endereço de laudo não permitido.')
  if (url.protocol !== 'https:' || url.username || url.password || url.port) throw denied()
  if (typeof window !== 'undefined' && url.origin === window.location.origin && url.pathname.endsWith('.pdf')) return url.href
  if (['api.klingo.app', 'api-relatorio.klingo.app'].includes(url.hostname)) return url.href
  if (url.hostname !== 'view.officeapps.live.com' || url.pathname !== '/op/view.aspx' ||
    url.hash || url.searchParams.getAll('src').length !== 1) throw denied()
  const source = new URL(url.searchParams.get('src') ?? '')
  if (source.origin !== 'https://s3.amazonaws.com' || source.username || source.password || source.hash ||
    !/^\/arquivos\.azuremed\/clientes\/nooba\/docx\/[\w-]+\.docx$/.test(source.pathname)) throw denied()
  return url.href
}
async function request<T>(path: string, signal?: AbortSignal, body?: unknown, method = 'GET'): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    method, signal, credentials: 'include', cache: 'no-store',
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  if (!response.ok) throw new ApiError(response.status)
  if (response.status === 204) return undefined as T
  return response.json()
}
export const api = {
  async schedulingCatalog(signal?: AbortSignal) {
    const data = await request<{ status: string; specialties: { key: string; name: string; status: string }[] }>('/scheduling/especialidades', signal)
    if (!['disabled', 'homologation_pending', 'active'].includes(data.status) || !Array.isArray(data.specialties) || data.specialties.length < 1 || !data.specialties.some(item => item?.key === 'otorrino')) throw new Error('Catálogo não homologado.')
    return data
  },
  async getProfissionais(especialidade: 'otorrino' | 'cabeca-pescoco', signal?: AbortSignal) {
    return request<SchedulingProfessionalsResponse>(`/scheduling/profissionais?especialidade=${encodeURIComponent(especialidade)}`, signal)
  },
  async getDisponibilidade(query: { especialidade: 'otorrino' | 'cabeca-pescoco'; inicio: string; fim: string; profissionalId?: number }, signal?: AbortSignal) {
    const params = new URLSearchParams({
      especialidade: query.especialidade,
      inicio: query.inicio,
      fim: query.fim,
    })
    if (query.profissionalId) params.set('profissionalId', String(query.profissionalId))
    return request<SchedulingAvailabilityResponse>(`/scheduling/disponibilidade?${params.toString()}`, signal)
  },
  me: (signal?: AbortSignal) => request<{ patient: PatientProfile }>('/auth/me', signal),
  login: (login: string, senha: string, signal?: AbortSignal) => request<{ patient: PatientProfile }>('/auth/login', signal, { login, senha }, 'POST'),
  logout: (signal?: AbortSignal) => request<void>('/auth/logout', signal, undefined, 'POST'),
  firstAccess: (data: { nome: string; cpf: string; nascimento: string }, signal?: AbortSignal) => request<{ ok: boolean; message: string }>('/auth/primeiro-acesso', signal, data, 'POST'),
  async getResults(signal?: AbortSignal): Promise<ExamResult[]> {
    const data = await request<{ results: ExamResult[] }>('/results', signal)
    if (!Array.isArray(data.results)) throw new Error('Resposta de exames inválida.')
    return data.results
  },
  async getPrintLink(id: number, signal?: AbortSignal) {
    const data = await request<{ url: string }>(`/results/${encodeURIComponent(id)}/link`, signal)
    return validateReportUrl(data.url)
  },
}
