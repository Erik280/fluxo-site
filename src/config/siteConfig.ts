export const siteConfig = {
  brandName: 'SeuFluxo',
  companyName: 'SeuFluxo Tecnologia',
  cnpj: '55.715.562/0001-03',
  domain: 'seufluxo.com.br',
  siteUrl: 'https://seufluxo.com.br',
  appUrl: 'https://app.seufluxo.com.br',
  appDomainDisplay: 'app.seufluxo.com.br',
  whatsappNumber: '5511978565624',
  whatsappDisplay: '(11) 97856-5624',
  location: 'São Paulo — SP • Atendimento Nacional',
} as const

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export interface DemoContext {
  source?: string
  planName?: string
  teamSize?: string
  notes?: string
}
