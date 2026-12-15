import { useState, useMemo } from 'react'
import { Heading, Tip } from './components'
import { examPreparations } from './data/examPreparations'

function normalize(text: string): string {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

function parseUnits(unidades?: string): string[] {
  if (!unidades) return []
  return unidades.split(',').map(u => u.trim().replace(/^Unidade\s+/i, ''))
}

export function ExamPreparations({ onBack }: { onBack: () => void }) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  const selectedExam = useMemo(() => {
    if (!selectedSlug) return null
    return examPreparations.find(e => e.slug === selectedSlug) || null
  }, [selectedSlug])

  const filteredExams = useMemo(() => {
    const q = normalize(query.trim())
    if (!q) return examPreparations
    return examPreparations.filter(exam => {
      if (normalize(exam.title).includes(q)) return true
      if (exam.sinonimia && normalize(exam.sinonimia).includes(q)) return true
      if (exam.unidades && normalize(exam.unidades).includes(q)) return true
      if (exam.preparo.some(p => normalize(p).includes(q))) return true
      if (exam.outrasInformacoes?.some(s => normalize(s.heading).includes(q) || s.paragraphs.some(p => normalize(p).includes(q)))) return true
      return false
    })
  }, [query])

  if (selectedExam) {
    const units = parseUnits(selectedExam.unidades)

    return (
      <div className="exam-detail-view">
        <button className="back" onClick={() => setSelectedSlug(null)}>
          ← Todos os exames
        </button>

        <Heading
          title={selectedExam.title}
          subtitle={
            selectedExam.sinonimia && selectedExam.sinonimia.toLowerCase() !== selectedExam.title.toLowerCase()
              ? selectedExam.sinonimia
              : 'Instruções e cuidados antes do seu procedimento'
          }
        />

        {units.length > 0 && (
          <div className="exam-units-banner">
            <span className="exam-units-label">Unidades de atendimento:</span>
            <div className="exam-units-chips">
              {units.map(unit => (
                <span key={unit} className="exam-unit-chip">
                  {unit}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="card spaced exam-card-section">
          <div className="exam-section-header">
            <span className="exam-badge-icon" aria-hidden="true">📋</span>
            <strong className="exam-section-title">Orientações e Preparo</strong>
          </div>

          <div className="exam-paragraphs-list">
            {selectedExam.preparo.map((paragraph, index) => {
              const isAlert = /^(obs:|aten[cç][aã]o:|importante:|lembre-se:|seguir as orienta)/i.test(paragraph)
              const isBullet = paragraph.startsWith('• ') || paragraph.startsWith('- ')
              const cleanText = isBullet ? paragraph.replace(/^[•-]\s*/, '') : paragraph

              if (isAlert) {
                return (
                  <div key={index} className="exam-alert-box">
                    <p>{paragraph}</p>
                  </div>
                )
              }

              if (isBullet) {
                return (
                  <div key={index} className="exam-bullet-item">
                    <span className="exam-bullet-dot" aria-hidden="true">•</span>
                    <p>{cleanText}</p>
                  </div>
                )
              }

              return (
                <p key={index} className="exam-paragraph">
                  {paragraph}
                </p>
              )
            })}
          </div>
        </div>

        {selectedExam.outrasInformacoes?.map((sec, sIdx) => (
          <div key={sIdx} className="card spaced exam-card-section">
            <strong className="exam-section-title">{sec.heading}</strong>
            <div className="exam-paragraphs-list" style={{ marginTop: 10 }}>
              {sec.paragraphs.map((para, pIdx) => (
                <p key={pIdx} className="exam-paragraph">
                  {para}
                </p>
              ))}
            </div>
          </div>
        ))}

        <Tip>
          <p>
            <strong>Recomendação NOOBA:</strong> Para que seu exame seja mais seguro e confiável, siga com atenção as orientações. Em caso de febre, infecção aguda, dor intensa, crise importante de tontura ou mudança recente do estado de saúde, entre em contato com a equipe antes de vir à clínica.
          </p>
        </Tip>

        <button className="primary soft full" style={{ color: '#891d41', marginTop: 16 }} onClick={() => setSelectedSlug(null)}>
          Voltar para a lista de exames
        </button>
      </div>
    )
  }

  return (
    <div className="exam-preparations-page">
      <button className="back" onClick={onBack}>
        ← Preparos e cuidados
      </button>

      <Heading
        title="Preparo para exames"
        subtitle="Consulte as instruções e cuidados necessários antes de realizar seu exame no NOOBA."
      />

      <div className="exam-search-box">
        <input
          type="search"
          className="exam-search-input"
          placeholder="Buscar exame (ex: BERA, Audiometria, VECTO)..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          aria-label="Buscar orientações de exame"
        />
        {query && (
          <button
            type="button"
            className="exam-search-clear"
            onClick={() => setQuery('')}
            aria-label="Limpar busca"
          >
            ✕
          </button>
        )}
      </div>

      <div className="exam-list-summary">
        <small>
          {filteredExams.length === 1
            ? '1 procedimento encontrado'
            : `${filteredExams.length} procedimentos encontrados`}
        </small>
      </div>

      {filteredExams.length === 0 ? (
        <div className="card text-center" style={{ padding: 28, marginTop: 12 }}>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: 14 }}>
            Nenhum procedimento encontrado com o termo “<strong>{query}</strong>”.
          </p>
          <button
            className="link"
            style={{ marginTop: 12, color: 'var(--brand)', fontWeight: 650 }}
            onClick={() => setQuery('')}
          >
            Limpar busca
          </button>
        </div>
      ) : (
        <div className="exam-cards-list">
          {filteredExams.map(exam => {
            const units = parseUnits(exam.unidades)

            return (
              <button
                key={exam.slug}
                className="card full align-left exam-item-button"
                onClick={() => setSelectedSlug(exam.slug)}
              >
                <div className="exam-item-header">
                  <strong className="exam-item-title">{exam.title}</strong>
                  <span className="exam-item-arrow" aria-hidden="true">→</span>
                </div>

                {units.length > 0 && (
                  <div className="exam-item-units">
                    {units.map(unit => (
                      <span key={unit} className="exam-unit-chip-sm">
                        {unit}
                      </span>
                    ))}
                  </div>
                )}

                <div className="exam-item-action">
                  <span>Ver preparo e orientações</span>
                </div>
              </button>
            )
          })}
        </div>
      )}

      <Tip>
        <p>
          Orientações extraídas dos protocolos clínicos oficiais do NOOBA. Caso tenha dúvidas sobre exames adicionais ou pedidos médicos, contate a central de atendimento da clínica.
        </p>
      </Tip>
    </div>
  )
}
