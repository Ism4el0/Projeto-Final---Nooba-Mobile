import { useEffect, useRef, useState } from 'react'
import type { SchedulingDoctor } from './services/api'

export function DoctorSelect({ doctors, value, disabled, onChange }: {
  doctors: SchedulingDoctor[]
  value?: number
  disabled: boolean
  onChange: (value: number | undefined) => void
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const options = [{ id: undefined, nome: 'Todos os profissionais disponíveis' }, ...doctors]
  const selected = options.find(option => option.id === value) || options[0]

  useEffect(() => {
    if (!open) return
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  useEffect(() => {
    if (disabled) setOpen(false)
  }, [disabled])

  return <div className="doctor-select-wrap" ref={root} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }} onKeyDown={event => {
    if (event.key === 'Escape') {
      setOpen(false)
      trigger.current?.focus()
    }
  }}>
    <button type="button" id="doctor-select" ref={trigger} className="doctor-select"
      aria-expanded={open} aria-controls="doctor-choices" disabled={disabled}
      onClick={() => setOpen(previous => !previous)}>
      {selected.nome}
    </button>
    <span className="doctor-select-chevron" aria-hidden="true">{open ? '⌃' : '⌄'}</span>
    {open && <div id="doctor-choices" className="doctor-choices" role="group" aria-label="Escolha um profissional">
      {options.map(option => <button type="button" key={option.id ?? 'all'}
        className="doctor-choice" aria-pressed={value === option.id}
        onClick={() => {
          onChange(option.id)
          setOpen(false)
          trigger.current?.focus()
        }}>
        <span>{option.nome}</span>
        {value === option.id && <span aria-hidden="true">✓</span>}
      </button>)}
    </div>}
  </div>
}
