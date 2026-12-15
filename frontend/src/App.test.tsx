import { StrictMode } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor, act } from '@testing-library/react'
import App from './App'
import { api, ApiError, validateReportUrl } from './services/api'

vi.mock('virtual:pwa-register/react', () => ({ useRegisterSW: () => ({ needRefresh: [false, vi.fn()], updateServiceWorker: vi.fn() }) }))
vi.mock('./services/api', async importOriginal => {
  const original = await importOriginal<typeof import('./services/api')>()
  return {
    ...original,
    api: {
      me: vi.fn(),
      login: vi.fn(),
      logout: vi.fn(),
      getResults: vi.fn(),
      getPrintLink: vi.fn(),
      schedulingCatalog: vi.fn(),
      getProfissionais: vi.fn(),
      getDisponibilidade: vi.fn(),
    }
  }
})
beforeEach(() => {
  vi.resetAllMocks()
  HTMLElement.prototype.scrollTo = vi.fn()
  vi.mocked(api.me).mockResolvedValue({ patient: { nome: 'Paciente de teste' } })
  vi.mocked(api.logout).mockResolvedValue(undefined)
  vi.mocked(api.schedulingCatalog).mockResolvedValue({
    status: 'homologation_pending',
    specialties: [
      { key: 'otorrino', name: 'Otorrinolaringologia', status: 'homologation_pending' },
      { key: 'cabeca-pescoco', name: 'Cirurgia de Cabeça e Pescoço', status: 'configuration_pending' },
    ],
  })
})
afterEach(cleanup)
async function results() {
  render(<StrictMode><App /></StrictMode>)
  fireEvent.click(await screen.findByRole('button', { name: 'Resultados' }))
}
describe('sessão e resultados sem dados fictícios', () => {
  it('distingue vazio de erro e permite tentar novamente', async () => {
    vi.mocked(api.getResults).mockRejectedValueOnce(new ApiError(400)).mockResolvedValue([])
    await results()
    expect(await screen.findByRole('alert')).toHaveProperty('textContent', expect.stringContaining('Não foi possível carregar'))
    expect(screen.queryByText('Nenhum exame encontrado nesta categoria.')).toBeNull()
    expect(screen.queryByText('Exame laboratorial')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Tentar novamente' }))
    expect(await screen.findByText('Nenhum exame encontrado nesta categoria.')).toBeTruthy()
    expect(screen.queryByRole('alert')).toBeNull()
  })
  it('ignora resultados tardios após logout', async () => {
    let resolve!: (value: Awaited<ReturnType<typeof api.getResults>>) => void
    vi.mocked(api.getResults).mockImplementation(() => new Promise(done => { resolve = done }))
    await results()
    fireEvent.click(screen.getByRole('button', { name: /^Perfil$/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Sair da conta' }))
    await act(async () => resolve([{ id: 1, procedimento: 'Exame tardio', data: '', status: 'ready', statusDescricao: '', temPdf: true }]))
    expect(screen.queryByText('Exame tardio')).toBeNull()
    expect(screen.queryByText('Paciente de teste')).toBeNull()
    expect(screen.getByLabelText('Login')).toBeTruthy()
  })
  it('não permite perfil sem autenticação', async () => {
    vi.mocked(api.me).mockRejectedValue(new ApiError(401))
    render(<StrictMode><App /></StrictMode>)
    await waitFor(() => expect(screen.queryByText('Verificando sessão...')).toBeNull())
    const avatar = screen.getByRole('button', { name: 'Abrir meu perfil' })
    expect((avatar as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(avatar)
    expect(screen.queryByText('Meu perfil')).toBeNull()
  })
  it('401 de resultados limpa sessão', async () => {
    vi.mocked(api.getResults).mockRejectedValue(new ApiError(401))
    await results()
    await screen.findByLabelText('Login')
    expect(screen.queryByText('Paciente de teste')).toBeNull()
  })
  it('rejeita URLs fora dos hosts exatos HTTPS', () => {
    for (const url of ['http://api.klingo.app/a', 'https://api.klingo.app.evil.test/a', 'https://user@api.klingo.app/a', 'javascript:alert(1)']) expect(() => validateReportUrl(url)).toThrow()
    expect(validateReportUrl('https://api-relatorio.klingo.app/a')).toBe('https://api-relatorio.klingo.app/a')
    const source = 'https://s3.amazonaws.com/arquivos.azuremed/clientes/nooba/docx/doc-teste.docx'
    const viewer = (src: string) => `https://view.officeapps.live.com/op/view.aspx?${new URLSearchParams({ src })}`
    expect(validateReportUrl(viewer(source))).toBe(viewer(source))
    expect(() => validateReportUrl(viewer(source.replace('/nooba/', '/outra/')))).toThrow()
    expect(() => validateReportUrl(viewer(source.replace('.docx', '.pdf')))).toThrow()
  })
  it('oferece consulta para DOCX sem declarar o documento disponível', async () => {
    vi.mocked(api.getResults).mockResolvedValue([
      { id: 10, procedimento: 'Laudo de teste', data: '', status: 'ready', statusDescricao: 'Laudo pronto', temPdf: false, podeConsultarDocx: true },
      { id: 11, procedimento: 'Outro exame', data: '', status: 'pending', statusDescricao: 'Em processamento', temPdf: false },
    ])
    await results()
    expect(await screen.findByRole('button', { name: 'Consultar documento' })).toBeTruthy()
    expect(screen.queryByRole('button', { name: 'Ver resultado' })).toBeNull()
    expect(screen.getByText('Documento ainda não disponível para visualização.')).toBeTruthy()
  })
  it('exibe catálogo de agendamento em homologação sem inventar horários nem reservas', async () => {
    render(<StrictMode><App /></StrictMode>)
    fireEvent.click(await screen.findByRole('button', { name: 'Agenda' }))
    fireEvent.click(await screen.findByText('+ Agendar uma consulta · demo'))
    expect(await screen.findByText('Consulta local em homologação')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Otorrinolaringologia' })).toBeTruthy()
    expect(screen.queryByText('Cirurgia de Cabeça e Pescoço')).toBeNull()
    expect(screen.queryByText('14:00')).toBeNull()
  })
  it('exibe profissionais e horários reais em modo ativo somente leitura', async () => {
    vi.mocked(api.schedulingCatalog).mockResolvedValue({
      status: 'active',
      specialties: [
        { key: 'otorrino', name: 'Otorrinolaringologia', status: 'active' },
        { key: 'cabeca-pescoco', name: 'Cirurgia de Cabeça e Pescoço', status: 'configuration_pending' },
      ],
    })
    vi.mocked(api.getProfissionais).mockResolvedValue({
      especialidade: 'otorrino',
      procedimento: { id: 1123, nome: 'CONSULTA OTORRINOLARINGOLOGIA' },
      plano: { id: 1, nome: 'PARTICULAR NOOBA', operadora: 'Particular' },
      profissionais: [{ id: 182, nome: 'Dr. Helissandro Coelho', crm: '15264-BA' }]
    })
    vi.mocked(api.getDisponibilidade).mockResolvedValue({
      especialidade: 'otorrino',
      inicio: '2026-10-14',
      fim: '2026-10-29',
      slots: [{
        id_agenda: 38,
        data: '2026-11-11',
        hora: '16:20',
        medicoId: 182,
        medicoNome: 'Dr. Helissandro Coelho',
        localNome: 'CONSULTÓRIO 01',
        procedimentoNome: 'CONSULTA OTORRINOLARINGOLOGIA'
      }]
    })

    render(<StrictMode><App /></StrictMode>)
    fireEvent.click(await screen.findByRole('button', { name: 'Agenda' }))
    fireEvent.click(await screen.findByText('+ Agendar uma consulta · demo'))

    expect(await screen.findByText('PARTICULAR NOOBA (Particular)')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Profissional de Otorrinolaringologia:' }))
    expect(await screen.findByRole('button', { name: 'Dr. Helissandro Coelho' })).toBeTruthy()
    expect(screen.queryByRole('button', { name: /CRM/ })).toBeNull()
    expect(await screen.findByText('16:20')).toBeTruthy()
    expect(screen.getByText('CONSULTÓRIO 01')).toBeTruthy()
  })
})
