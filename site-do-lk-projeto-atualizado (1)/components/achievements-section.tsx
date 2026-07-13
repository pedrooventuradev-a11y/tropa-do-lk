import { BookOpen, Calculator, Image as ImageIcon, ShieldCheck, Target, Users } from 'lucide-react'

type Metric = {
  icon: typeof Users
  label: string
}

const metrics: Metric[] = [
  { icon: Users, label: 'Membros na comunidade' },
  { icon: Target, label: 'Taxa de acerto' },
  { icon: BookOpen, label: 'Conteúdos publicados' },
  { icon: ShieldCheck, label: 'Anos de experiência' },
]

const milestones = [
  { icon: Calculator, label: 'Central de Gestão de Banca' },
  { icon: Users, label: 'Comunidade exclusiva' },
  { icon: BookOpen, label: 'Conteúdo atualizado' },
  { icon: ShieldCheck, label: 'Suporte aos membros' },
]

const galleryPlaceholders = Array.from({ length: 6 })

export function AchievementsSection() {
  return (
    <section
      id="resultados"
      className="animate-in fade-in slide-in-from-bottom-6 px-6 py-20 duration-700 md:px-[10%]"
    >
      <div className="mx-auto max-w-5xl text-center">
        <span className="inline-block rounded-full border border-brand/40 bg-brand/10 px-4 py-1 text-sm font-semibold tracking-wide text-brand">
          Resultados e Conquistas
        </span>
        <h2 className="mt-6 text-3xl font-extrabold text-brand text-balance md:text-4xl">
          Resultados que Constroem Confiança
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Um retrato transparente da trajetória da Tropa do LK — atualizado à medida que novos
          resultados são registrados.
        </p>
      </div>

      {/* Métricas em destaque */}
      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-5 md:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon
          return (
            <div
              key={metric.label}
              className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card/60 p-6 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand/50"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <Icon size={20} strokeWidth={2} />
              </div>
              <div className="text-3xl font-extrabold text-brand">—</div>
              <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {metric.label}
              </div>
            </div>
          )
        })}
      </div>

      {/* Galeria de resultados */}
      <div className="mx-auto mt-16 max-w-5xl">
        <h3 className="mb-6 text-center text-xl font-bold text-brand">Galeria de Resultados</h3>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {galleryPlaceholders.map((_, i) => (
            <div
              key={i}
              className="flex aspect-video flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-brand/25 bg-white/[0.02] text-muted-foreground transition-all duration-300 hover:border-brand/50"
            >
              <ImageIcon size={22} strokeWidth={1.5} className="text-brand/60" />
              <span className="text-xs font-medium">Print de resultado</span>
            </div>
          ))}
        </div>
      </div>

      {/* Marcos e conquistas */}
      <div className="mx-auto mt-16 flex max-w-5xl flex-wrap justify-center gap-3">
        {milestones.map((milestone) => {
          const Icon = milestone.icon
          return (
            <div
              key={milestone.label}
              className="flex items-center gap-2 rounded-full border border-brand/30 bg-brand/5 px-4 py-2 text-sm text-muted-foreground"
            >
              <Icon size={16} strokeWidth={2} className="text-brand" />
              {milestone.label}
            </div>
          )
        })}
      </div>
    </section>
  )
}
