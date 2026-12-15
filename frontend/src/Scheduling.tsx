import { useEffect, useState, useMemo } from 'react'
import { api, ApiError, SchedulingSlot, SchedulingProfessionalsResponse } from './services/api'
import { Icon, Modal, ModalContent } from './components'
import { DoctorSelect } from './DoctorSelect'

function formatDate(iso: string) {
  try {
    const [y, m, d] = iso.split('-').map(Number)
    const date = new Date(Date.UTC(y, m - 1, d))
    return date.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' })
  } catch {
    return iso
  }
}

function addDays(iso: string, days: number) {
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(Date.UTC(y, m - 1, d + days))
  return date.toISOString().slice(0, 10)
}

function formatDayChip(iso: string) {
  try {
    const [y, m, d] = iso.split('-').map(Number)
    const date = new Date(Date.UTC(y, m - 1, d))
    const weekday = date.toLocaleDateString('pt-BR', { weekday: 'short', timeZone: 'UTC' }).replace('.', '')
    const dayMonth = date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', timeZone: 'UTC' })
    return { weekday, dayMonth }
  } catch {
    return { weekday: '', dayMonth: iso }
  }
}

export function Scheduling({ onExpired }: { onExpired: () => void }) {
  const [selected, setSelected] = useState('Otorrinolaringologia')
  const [state, setState] = useState<'loading' | 'disabled' | 'homologation_pending' | 'active' | 'error'>('loading')
  const [modal, setModal] = useState<ModalContent | null>(null)

  const [profData, setProfData] = useState<SchedulingProfessionalsResponse | null>(null)
  const [selectedDoctorId, setSelectedDoctorId] = useState<number | undefined>(undefined)
  const [loadingProfs, setLoadingProfs] = useState(false)
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [slotsError, setSlotsError] = useState(false)
  const [slots, setSlots] = useState<SchedulingSlot[]>([])
  const [reloadKey, setReloadKey] = useState(0)
  const [selectedDay, setSelectedDay] = useState<string>('')

  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), [])
  const [startDate, setStartDate] = useState(todayIso)
  const endDate = useMemo(() => addDays(startDate, 14), [startDate])

  useEffect(() => {
    const task = new AbortController()
    api.schedulingCatalog(task.signal).then(data => {
      if (!task.signal.aborted) setState(data.status as any)
    }).catch(error => {
      if (task.signal.aborted) return
      if (error instanceof ApiError && error.status === 401) onExpired()
      else setState('error')
    })
    return () => task.abort()
  }, [onExpired])

  useEffect(() => {
    if (state !== 'active' || selected !== 'Otorrinolaringologia') return
    const task = new AbortController()
    setLoadingProfs(true)
    api.getProfissionais('otorrino', task.signal)
      .then(res => {
        if (!task.signal.aborted) {
          setProfData(res)
          setLoadingProfs(false)
        }
      })
      .catch(error => {
        if (task.signal.aborted) return
        setLoadingProfs(false)
        if (error instanceof ApiError && error.status === 401) onExpired()
      })
    return () => task.abort()
  }, [state, selected, onExpired, reloadKey])

  useEffect(() => {
    if (state !== 'active' || selected !== 'Otorrinolaringologia') return
    const task = new AbortController()
    setLoadingSlots(true)
    setSlotsError(false)
    api.getDisponibilidade({
      especialidade: 'otorrino',
      inicio: startDate,
      fim: endDate,
      profissionalId: selectedDoctorId,
    }, task.signal)
      .then(res => {
        if (!task.signal.aborted) {
          setSlots(res.slots || [])
          setLoadingSlots(false)
        }
      })
      .catch(error => {
        if (task.signal.aborted) return
        setLoadingSlots(false)
        if (error instanceof ApiError && error.status === 401) onExpired()
        else setSlotsError(true)
      })
    return () => task.abort()
  }, [state, selected, startDate, endDate, selectedDoctorId, onExpired, reloadKey])

  const slotsByDate = useMemo(() => {
    const map = new Map<string, SchedulingSlot[]>()
    for (const slot of slots) {
      const list = map.get(slot.data) || []
      list.push(slot)
      map.set(slot.data, list)
    }
    return Array.from(map.entries())
  }, [slots])

  const availableDates = useMemo(() => {
    return slotsByDate.map(([date, daySlots]) => ({
      date,
      count: daySlots.length,
    }))
  }, [slotsByDate])

  useEffect(() => {
    if (availableDates.length > 0) {
      if (!selectedDay || !availableDates.some(d => d.date === selectedDay)) {
        setSelectedDay(availableDates[0].date)
      }
    } else {
      setSelectedDay('')
    }
  }, [availableDates, selectedDay])

  const displayedSlotsByDate = useMemo(() => {
    return slotsByDate.filter(([date]) => date === selectedDay)
  }, [slotsByDate, selectedDay])

  const nextPeriod = () => {
    setStartDate(prev => addDays(prev, 14))
  }

  const prevPeriod = () => {
    setStartDate(prev => {
      const next = addDays(prev, -14)
      return next < todayIso ? todayIso : next
    })
  }

  return <>
    <div className="spaced" role="group" aria-label="Especialidade para agendamento">
      <button
        className="card full row align-left"
        key="Otorrinolaringologia"
        aria-pressed={true}
        onClick={() => setSelected('Otorrinolaringologia')}
      >
        <Icon name="heart" />
        <strong className="grow">Otorrinolaringologia</strong>
        <span aria-hidden="true">→</span>
      </button>
    </div>

    {state === 'loading' ? (
      <div className="card" role="status">
        <p>Verificando configuração de agendamento...</p>
      </div>
    ) : state === 'error' ? (
      <div className="card" role="status">
        <p>Não foi possível verificar a configuração. Retorne e tente novamente.</p>
      </div>
    ) : state === 'homologation_pending' || state === 'disabled' ? (
      <div className="card" role="status">
        <strong>Consulta local em homologação</strong>
        <p>{state === 'disabled' ? 'Consulta de profissionais e horários desativada. ' : ''}Plano, profissionais, unidade e interpretação dos horários ainda precisam ser validados.</p>
      </div>
    ) : (
      <div className="spaced">
        {profData?.plano && (
          <div className="card" style={{ background: '#fdf6f2', border: '1px solid #f3aa81' }}>
            <div className="row" style={{ alignItems: 'center', gap: '8px' }}>
              <Icon name="shield" />
              <div>
                <small style={{ color: '#776a71', display: 'block' }}>Plano do paciente identificado:</small>
                <strong>{profData.plano.nome} ({profData.plano.operadora})</strong>
              </div>
            </div>
          </div>
        )}

        <div className="card">
          <label htmlFor="doctor-select" style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
            Profissional de Otorrinolaringologia:
          </label>
          <DoctorSelect doctors={profData?.profissionais || []} value={selectedDoctorId}
            onChange={setSelectedDoctorId} disabled={loadingProfs} />
        </div>

        <div className="card row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <small style={{ color: '#776a71', display: 'block' }}>Período de busca:</small>
            <strong style={{ fontSize: '13px' }}>{formatDate(startDate)} até {formatDate(endDate)}</strong>
          </div>
          <div className="row" style={{ gap: '6px' }}>
            {startDate > todayIso && (
              <button className="card" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={prevPeriod}>
                ← Anterior
              </button>
            )}
            <button className="card" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={nextPeriod}>
              Próximo →
            </button>
          </div>
        </div>

        {loadingSlots ? (
          <div className="card" role="status">
            <p>Consultando agendas da NOOBA em tempo real...</p>
          </div>
        ) : slotsError ? (
          <div className="card" role="alert">
            <p>Não foi possível consultar os horários no momento.</p>
            <button className="primary" style={{ marginTop: '8px' }} onClick={() => setReloadKey(k => k + 1)}>
              Tentar novamente
            </button>
          </div>
        ) : slots.length === 0 ? (
          <div className="card" role="status">
            <p>Nenhum horário livre encontrado para este período com os filtros selecionados.</p>
            <button className="primary full" style={{ marginTop: '8px' }} onClick={nextPeriod}>
              Buscar próximas 2 semanas
            </button>
          </div>
        ) : (
          <div className="spaced">
            <div style={{ margin: '4px 0 6px 0' }}>
              <small style={{ color: '#776a71', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                Datas disponíveis para atendimento:
              </small>

              <div
                role="tablist"
                aria-label="Datas com atendimento disponível"
                style={{
                  display: 'flex',
                  gap: '8px',
                  overflowX: 'auto',
                  paddingBottom: '8px',
                  WebkitOverflowScrolling: 'touch',
                  scrollbarWidth: 'none',
                }}
              >
                {availableDates.map(({ date }) => {
                  const { weekday, dayMonth } = formatDayChip(date)
                  const isSelected = selectedDay === date
                  return (
                    <button
                      key={date}
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedDay(date)}
                      className="card"
                      style={{
                        flex: '0 0 auto',
                        padding: '10px 14px',
                        textAlign: 'center',
                        minWidth: '76px',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        background: isSelected ? 'var(--brand)' : '#fff',
                        color: isSelected ? '#fff' : 'inherit',
                        border: isSelected ? '1px solid var(--brand)' : '1px solid #ebdbe2',
                        boxShadow: isSelected ? '0 2px 6px rgba(137, 29, 65, 0.25)' : 'none',
                      }}
                    >
                      <span style={{ fontSize: '11px', textTransform: 'uppercase', display: 'block', fontWeight: 600, opacity: isSelected ? 0.9 : 0.7 }}>
                        {weekday}
                      </span>
                      <strong style={{ fontSize: '15px', display: 'block', marginTop: '2px' }}>
                        {dayMonth}
                      </strong>
                    </button>
                  )
                })}
              </div>
            </div>

            {displayedSlotsByDate.map(([date, daySlots]) => (
              <div key={date} className="card spaced">
                <strong style={{ color: 'var(--brand)', textTransform: 'capitalize' }}>
                  {formatDate(date)}
                </strong>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '8px' }}>
                  {daySlots.map(slot => (
                    <button
                      key={slot.id_agenda}
                      className="card"
                      style={{
                        padding: '10px 8px',
                        textAlign: 'center',
                        background: '#faf7f8',
                        border: '1px solid #ebdbe2',
                        borderRadius: '12px'
                      }}
                      onClick={() => setModal({
                        title: 'Vaga Disponível na NOOBA',
                        text: `Horário: ${slot.hora} em ${formatDate(slot.data)}.\nProfissional: ${slot.medicoNome}.\nLocal: ${slot.localNome}.\n\nModo de consulta em tempo real (somente leitura). Para agendar este horário com seu convênio ou particular, confirme diretamente na central NOOBA pelo telefone (71) 3186-0200.`
                      })}
                    >
                      <strong style={{ fontSize: '16px', color: 'var(--brand)', display: 'block' }}>{slot.hora}</strong>
                      <small style={{ fontSize: '11px', color: '#555', display: 'block', marginTop: '2px', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                        {slot.medicoNome}
                      </small>
                      <small style={{ fontSize: '10px', color: '#888', display: 'block' }}>
                        {slot.localNome}
                      </small>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    )}

    <Modal content={modal} onClose={() => setModal(null)} />
    <p className="footer">
      Somente leitura. A consulta reflete as regras em tempo real do Klingo.<br />
      Não cria, altera ou cancela reservas.
    </p>
  </>
}
