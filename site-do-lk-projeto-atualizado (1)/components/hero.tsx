export function Hero() {
  return (
    <header className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pb-20 pt-28">
      {/* Imagem de fundo apenas no hero */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/aviator-bg.png)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,0,60,0.15),transparent_55%)]" />

      <div className="relative flex w-full max-w-6xl flex-wrap items-center justify-center gap-12 text-center">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full border border-brand/40 bg-brand/10 px-4 py-1 text-sm font-semibold tracking-wide text-brand">
            Comunidade oficial
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-brand text-balance md:text-7xl">
            TROPA DO LK
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
            Conteúdo exclusivo, estratégias, gestão de banca, análises e dicas
            para a comunidade que acompanha o LK no Aviator.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://go.aff.big.bet.br/roc2uy5z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-brand px-9 py-4 text-base font-bold text-brand-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(255,0,60,0.6)]"
            >
              Casa de Aposta que Operamos
            </a>

            <a
              href="https://chat.whatsapp.com/BUiJZsq01XULGkx4dt1CgQ?mode=gi_t"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-brand px-9 py-4 text-base font-bold text-brand-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(255,0,60,0.6)]"
            >
              Entrar na Comunidade
            </a>

            <a
              href="https://www.instagram.com/lk.liderr?igsh=Z2N4dGUxaXV4ZzY0"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-brand/50 bg-brand/10 px-7 py-4 text-base font-bold text-brand transition-all duration-300 hover:-translate-y-1 hover:bg-brand/20 hover:shadow-[0_0_25px_rgba(255,0,60,0.4)]"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              Instagram
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
