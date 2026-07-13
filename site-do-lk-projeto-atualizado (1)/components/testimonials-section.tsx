import { Quote } from 'lucide-react'

const testimonialSlots = Array.from({ length: 3 })

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      className="animate-in fade-in slide-in-from-bottom-6 px-6 py-20 duration-700 md:px-[10%]"
    >
      <div className="mx-auto max-w-5xl text-center">
        <span className="inline-block rounded-full border border-brand/40 bg-brand/10 px-4 py-1 text-sm font-semibold tracking-wide text-brand">
          Depoimentos
        </span>
        <h2 className="mt-6 text-3xl font-extrabold text-brand text-balance md:text-4xl">
          O que a Comunidade Diz
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Espaço reservado para depoimentos reais de membros da comunidade.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
        {testimonialSlots.map((_, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-brand/25 bg-white/[0.02] p-8 text-center text-muted-foreground transition-all duration-300 hover:border-brand/50"
          >
            <Quote size={22} strokeWidth={1.5} className="text-brand/60" />
            <span className="text-xs font-medium">Depoimento de membro</span>
          </div>
        ))}
      </div>
    </section>
  )
}
