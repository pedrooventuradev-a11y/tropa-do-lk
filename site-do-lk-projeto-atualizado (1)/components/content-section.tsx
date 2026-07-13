import Link from 'next/link'

type Card = {
  title: string
  description: string
  href?: string
  external?: boolean
}

const cards: Card[] = [
  {
    title: 'Estratégias',
    description:
      'Conteúdo educativo sobre leitura de padrões, disciplina e gerenciamento de banca.',
  },
  {
    title: '🧮 Central de Gestão de Banca',
    description:
      'Calculadoras, simulador de crescimento, diário de sessões e estatísticas para organizar sua banca.',
    href: '/banca',
  },
  {
    title: 'Lives e Conteúdo',
    description:
      'Acompanhe transmissões, análises e conteúdos produzidos pelo LK.',
    href: 'https://www.twitch.tv/lkliderr',
    external: true,
  },
]

export function ContentSection() {
  return (
    <section id="estrategias" className="px-6 py-20 md:px-[10%]">
      <h2 className="mb-12 text-3xl font-extrabold text-brand text-balance md:text-4xl">
        Área de Conteúdo
      </h2>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => {
          const className =
            'block rounded-2xl border border-border bg-card p-8 text-left transition-all duration-300 hover:-translate-y-2.5 hover:border-brand'

          const content = (
            <>
              <h3 className="mb-3 text-xl font-bold text-brand">{card.title}</h3>
              <p className="leading-relaxed text-muted-foreground text-pretty">
                {card.description}
              </p>
            </>
          )

          if (card.href && card.external) {
            return (
              <a
                key={card.title}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
              >
                {content}
              </a>
            )
          }

          if (card.href) {
            return (
              <Link key={card.title} href={card.href} className={className}>
                {content}
              </Link>
            )
          }

          return (
            <article key={card.title} className={className}>
              {content}
            </article>
          )
        })}
      </div>
    </section>
  )
}
