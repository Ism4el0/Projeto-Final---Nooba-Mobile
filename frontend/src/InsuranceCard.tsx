import { useState } from 'react'
import type { PatientProfile } from './services/api'
import { insuranceLogo } from './insuranceLogos'

export function InsuranceCard({ patient }: { patient: PatientProfile | null }) {
  const convenio = patient?.convenio
  const logo = insuranceLogo(convenio?.nome)
  const [failedLogo, setFailedLogo] = useState<string>()
  const showLogo = logo && logo !== failedLogo
  const name = convenio?.nome || convenio?.plano
  const initials = name?.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join('').toUpperCase()
  const validity = convenio?.validade
  const formattedValidity = validity && /^\d{4}-\d{2}-\d{2}$/.test(validity)
    ? validity.split('-').reverse().join('/') : undefined
  return <>
    <div className="insurance-card">
      <div className="row">
        <div className={`insurance-mark${showLogo ? ' insurance-mark-logo' : ''}`} aria-hidden="true">
          {showLogo ? <img src={logo} alt="" onError={() => setFailedLogo(logo)} /> : initials || '—'}
        </div>
        <div className="insurance-title">
          <span className="label">Convênio cadastrado</span>
          <h3>{convenio?.nome || 'Operadora não informada'}</h3>
          <p>{convenio?.plano || 'Plano não informado'}</p>
        </div>
      </div>
      <div className="insurance-holder">
        <span className="label">Paciente titular</span>
        <strong>{patient?.nome || 'Paciente titular'}</strong>
      </div>
    </div>
    <div className="card">
      <div className="field">Plano cadastrado</div>
      <div className="value">{convenio?.plano || 'Não informado'}</div>
      <div className="field">Número da carteirinha</div>
      <div className="value">{convenio?.carteirinha || 'Não informado'}</div>
      <div className="field">Validade da carteirinha</div>
      <div className="value">{formattedValidity || 'Não informada'}</div>
      <p className="insurance-note">Dados recebidos pelo nosso sistema. Para corrigir o cadastro, entre em contato com o NOOBA.</p>
    </div>
  </>
}
