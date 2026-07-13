'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function SiteNav() {
  const pathname = usePathname()
  const isBancaPage = pathname?.startsWith('/banca')

  return (
    <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-4 border-b border-border bg-background/60 px-6 py-3 backdrop-blur-md">
      <Link href="/" className="text-sm font-extrabold tracking-wide text-brand">
        TROPA DO LK
      </Link>

      <div className="flex items-center gap-2.5">
        {isBancaPage && (
          <Link
            href="/"
            className="px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            ← Voltar ao site
          </Link>
        )}

        <Link
          href="/banca"
          className="inline-flex items-center gap-2 rounded-full border border-brand/45 bg-brand/10 px-5 py-2 text-sm font-bold text-brand transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand/20 hover:shadow-[0_0_20px_rgba(255,0,60,0.35)]"
        >
          🧮 Gestão de Banca
        </Link>
      </div>
    </nav>
  )
}
