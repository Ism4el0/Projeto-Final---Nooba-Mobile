const logos: Record<string, string> = {
  AMIL: '/insurance/operadora-3.png',
  'BRADESCO SAUDE': '/insurance/operadora-8.png',
  PLANSERV: '/insurance/operadora-19.png',
  CASSI: '/insurance/operadora-9.png',
  SULAMERICA: '/insurance/operadora-33.png',
  ALLIANZ: '/insurance/operadora-2.png',
  ASFEB: '/insurance/operadora-6.png',
  'BLUE SAUDE': '/insurance/operadora-49.jpg',
  'BRASIL SAUDE - PLANO': '/insurance/operadora-48.jpg',
  CAMED: '/insurance/operadora-11.png',
  CAPESAUDE: '/insurance/operadora-4.jpg',
  'CARE PLUS MEDICINA ASSISTENCIAL LTDA': '/insurance/operadora-54.png',
  'CENTRAL NACIONAL UNIMED': '/insurance/operadora-14.png',
  FACHESF: '/insurance/operadora-17.png',
  'GAMA SAUDE': '/insurance/operadora-20.jpg',
  GEAP: '/insurance/operadora-21.png',
  'GOLDEN CROSS': '/insurance/operadora-38.png',
  HAPVIDA: '/insurance/operadora-22.png',
  'HOSPITAL NAVAL DE SALVADOR': '/insurance/operadora-15.png',
  MEDISERVICE: '/insurance/operadora-24.png',
  'NORDESTE SAUDE': '/insurance/operadora-34.png',
  NOTREDAME: '/insurance/operadora-25.png',
  PETROBRAS: '/insurance/operadora-27.png',
  'POSTAL SAUDE': '/insurance/operadora-10.jpg',
  'PRO SOCIAL': '/insurance/operadora-23.jpg',
  PROMEDICA: '/insurance/operadora-29.jpg',
  'SAUDE CAIXA': '/insurance/operadora-12.png',
  'SEGUROS UNIMED': '/insurance/operadora-37.png',
  SERPRO: '/insurance/operadora-30.png',
  'TELOS (EMBRATEL)': '/insurance/operadora-18.png',
  TRT: '/insurance/operadora-35.png',
  'UNAFISCO SAUDE': '/insurance/operadora-32.png',
}

export function insuranceLogo(operator?: string): string | undefined {
  const key = operator?.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toUpperCase()
  return key && Object.hasOwn(logos, key) ? logos[key] : undefined
}
