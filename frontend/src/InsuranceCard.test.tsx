import { afterEach, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { insuranceLogo } from './insuranceLogos'
import { InsuranceCard } from './InsuranceCard'

afterEach(cleanup)
it('matches only verified operator names and uses local PNGs', () => {
  for (const [name, id] of [['Amil', 3], ['Bradesco Saúde', 8], ['Planserv', 19], ['Cassi', 9], ['SulAmérica', 33]] as const) {
    expect(insuranceLogo(name)).toBe(`/insurance/operadora-${id}.png`)
  }
  expect(insuranceLogo('PACOTE SUL AMERICA')).toBeUndefined()
  expect(insuranceLogo('BRADESCO OPERADORA DE PLANOS')).toBeUndefined()
  expect(insuranceLogo('Particular')).toBeUndefined()
})
it('falls back on image failure and does not match a plan name as operator', () => {
  const { container, rerender } = render(<InsuranceCard patient={{ convenio: { nome: 'AMIL' } }} />)
  const image = container.querySelector('img')!
  expect(image.getAttribute('src')).toBe('/insurance/operadora-3.png')
  fireEvent.error(image)
  expect(container.querySelector('img')).toBeNull()
  expect(screen.getByText('A')).toBeTruthy()
  rerender(<InsuranceCard patient={{ convenio: { plano: 'AMIL' } }} />)
  expect(container.querySelector('img')).toBeNull()
})
it('shows insurance received from Klingo without external logo requests', () => {
  const { container } = render(<InsuranceCard patient={{ nome: 'Paciente fictício', convenio: {
    nome: 'Operadora Teste', plano: 'Plano teste', carteirinha: '000123', validade: '2027-12-31',
  } }} />)
  expect(screen.getByText('Operadora Teste')).toBeTruthy()
  expect(screen.getAllByText('Plano teste')).toHaveLength(2)
  expect(screen.getByText('000123')).toBeTruthy()
  expect(screen.getByText('31/12/2027')).toBeTruthy()
  expect(screen.getByText('OT')).toBeTruthy()
  expect(container.querySelector('img')).toBeNull()
})
it('does not invent insurance or a logo when data is missing', () => {
  render(<InsuranceCard patient={{ nome: 'Paciente fictício' }} />)
  expect(screen.getByText('Operadora não informada')).toBeTruthy()
  expect(screen.queryByText('Particular')).toBeNull()
})
