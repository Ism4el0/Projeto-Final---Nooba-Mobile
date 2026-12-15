import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { ExamPreparations } from './ExamPreparations'
import { examPreparations } from './data/examPreparations'

afterEach(cleanup)

it('contains all 17 official NOOBA procedures requested', () => {
  expect(examPreparations).toHaveLength(17)
  const expectedTitles = [
    'Acufenometria',
    'Audiometria tonal, vocal e imitanciometria',
    'Avaliação dinâmica do canto',
    'Avaliação do ganho funcional',
    'Avaliação do Processamento Auditivo Central (PAC)',
    'BERA / PEATE - Crianças',
    'Eletrococleografia',
    'Endoscopia nasal',
    'Otoemissões Acústicas - Adultos',
    'Otoemissões Acústicas – Crianças',
    'PEATE - Adultos',
    'Polissonografia',
    'Reabilitação Vestibular',
    'Teste do impulso cefálico "VHIT"',
    'VECTO',
    'VEMP – Potencial Miogênico Evocado Vestibular',
    'Videoendoscopia da deglutição'
  ]

  for (const title of expectedTitles) {
    const found = examPreparations.find(e => e.title === title)
    expect(found, `Missing exam: ${title}`).toBeDefined()
    expect(found?.preparo.length).toBeGreaterThan(0)
  }
})

it('renders the list of exams and filters by search query', () => {
  const onBack = vi.fn()
  render(<ExamPreparations onBack={onBack} />)

  expect(screen.getByText('Preparo para exames')).toBeTruthy()
  expect(screen.getByText('17 procedimentos encontrados')).toBeTruthy()
  expect(screen.getByText('Acufenometria')).toBeTruthy()

  const searchInput = screen.getByPlaceholderText('Buscar exame (ex: BERA, Audiometria, VECTO)...')
  fireEvent.change(searchInput, { target: { value: 'BERA' } })

  expect(screen.getByText('BERA / PEATE - Crianças')).toBeTruthy()
  expect(screen.queryByText('Polissonografia')).toBeNull()

  // Clear query button
  const clearBtn = screen.getByLabelText('Limpar busca')
  fireEvent.click(clearBtn)
  expect(screen.getByText('17 procedimentos encontrados')).toBeTruthy()
  expect(screen.getByText('Polissonografia')).toBeTruthy()
})

it('opens and closes procedure details properly', () => {
  const onBack = vi.fn()
  render(<ExamPreparations onBack={onBack} />)

  const examBtn = screen.getByText('Acufenometria')
  fireEvent.click(examBtn)

  expect(screen.getByRole('heading', { level: 2, name: 'Acufenometria' })).toBeTruthy()
  expect(screen.getByText('Orientações e Preparo')).toBeTruthy()
  expect(screen.getByText(/Não expor-se a sons fortes/)).toBeTruthy()
  expect(screen.getByText('O que é?')).toBeTruthy()

  const backToExamsBtn = screen.getByText('← Todos os exames')
  fireEvent.click(backToExamsBtn)

  expect(screen.getByText('Preparo para exames')).toBeTruthy()
})

it('calls onBack when clicking back from the root list', () => {
  const onBack = vi.fn()
  render(<ExamPreparations onBack={onBack} />)

  const backBtn = screen.getByText('← Preparos e cuidados')
  fireEvent.click(backBtn)

  expect(onBack).toHaveBeenCalledTimes(1)
})
