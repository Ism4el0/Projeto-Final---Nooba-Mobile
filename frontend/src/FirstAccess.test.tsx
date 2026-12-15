import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { FirstAccess } from './FirstAccess'
import { api, ApiError } from './services/api'
vi.mock('./services/api', async original => ({ ...await original<typeof import('./services/api')>(), api: { firstAccess: vi.fn() } }))
afterEach(() => { cleanup(); vi.resetAllMocks() })
function submit() {
  render(<FirstAccess onBack={vi.fn()} />)
  fireEvent.change(screen.getByLabelText('Nome completo'), { target: { value: 'Pessoa Teste' } })
  fireEvent.change(screen.getByLabelText('CPF'), { target: { value: '52998224725' } })
  fireEvent.change(screen.getByLabelText('Data de nascimento'), { target: { value: '2000-02-29' } })
  fireEvent.click(screen.getByRole('button', { name: 'Solicitar primeiro acesso' }))
}
it('shows conditional instructions, never guarantees sending, clears identity', async () => {
  vi.mocked(api.firstAccess).mockResolvedValue({ ok: true, message: 'ignored upstream text' })
  submit()
  expect((await screen.findByRole('status')).textContent).toContain('Se os dados corresponderem')
  expect(screen.queryByLabelText('CPF')).toBeNull()
  expect(api.firstAccess).toHaveBeenCalledWith({ nome: 'Pessoa Teste', cpf: '52998224725', nascimento: '2000-02-29' }, expect.any(AbortSignal))
})
for (const status of [400, 429, 503]) it(`handles ${status} honestly without claiming delivery`, async () => {
  vi.mocked(api.firstAccess).mockRejectedValue(new ApiError(status))
  submit()
  expect(await screen.findByRole('alert')).toBeTruthy()
  expect(screen.queryByRole('status')).toBeNull()
})
it('prevents duplicate submissions and aborts when leaving', () => {
  vi.mocked(api.firstAccess).mockImplementation(() => new Promise(() => {}))
  submit()
  expect((screen.getByRole('button', { name: 'Aguarde...' }) as HTMLButtonElement).disabled).toBe(true)
  const signal = vi.mocked(api.firstAccess).mock.calls[0][1]!
  cleanup()
  expect(signal.aborted).toBe(true)
})
