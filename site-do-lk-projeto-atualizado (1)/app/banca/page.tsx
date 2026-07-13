import type { Metadata } from 'next'
import { BancaClient } from '@/components/banca-client'

export const metadata: Metadata = {
  title: 'Central de Gestão de Banca — Tropa do LK',
  description:
    'Ferramentas inteligentes para planejamento financeiro, organização da banca e acompanhamento da sua evolução.',
}

export default function BancaPage() {
  return <BancaClient />
}
