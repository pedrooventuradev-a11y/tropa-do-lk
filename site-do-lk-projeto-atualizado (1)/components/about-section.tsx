import Image from 'next/image'

export function AboutSection() {
  return (
    <section id="sobre" className="px-6 py-20 md:px-[10%]">
      <div className="animate-in fade-in slide-in-from-bottom-6 flex flex-col items-center gap-12 duration-700 md:flex-row">
        <div className="flex flex-col items-center gap-6 md:w-2/5">
          <div className="relative">
            <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-brand/20 blur-2xl" />
            <Image
              src="/lk-perfil.png"
              alt="Foto do LK"
              width={440}
              height={540}
              className="relative w-72 rounded-3xl border border-brand/30 object-cover shadow-[0_0_45px_rgba(255,0,60,0.35)] md:w-80"
            />
          </div>

          <div className="relative">
            <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-brand/20 blur-2xl" />
            <Image
              src="/lk-jornada.jpg"
              alt="Foto do LK na orla, com vista para o mar"
              width={900}
              height={892}
              className="relative w-72 rounded-3xl border border-brand/30 object-cover shadow-[0_0_45px_rgba(255,0,60,0.35)] md:w-80"
            />
          </div>
        </div>

        <div className="md:w-3/5">
          <span className="inline-block rounded-full border border-brand/40 bg-brand/10 px-4 py-1 text-sm font-semibold tracking-wide text-brand">
            Quem é o LK
          </span>

          <h2 className="mt-6 text-3xl font-extrabold text-brand text-balance md:text-4xl">
            Minha História
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
            Eu vim do interior, onde as oportunidades eram limitadas e os sonhos pareciam
            distantes. Desde cedo, aprendi que dedicação, disciplina e vontade de evoluir eram
            os caminhos para construir uma realidade diferente.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Ao longo da minha jornada, desenvolvi métodos de organização, gestão de banca e
            aprendizado contínuo que transformaram minha forma de enxergar o jogo. Cada
            experiência trouxe novos aprendizados e reforçou a importância de tomar decisões com
            estratégia, responsabilidade e consistência.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Hoje continuo evoluindo todos os dias e decidi compartilhar esse conhecimento para
            ajudar outras pessoas a desenvolverem uma mentalidade mais disciplinada, aprenderem
            com mais segurança e crescerem dentro de uma comunidade que valoriza evolução
            constante.
          </p>

          <p className="mt-4 text-lg leading-relaxed text-muted-foreground text-pretty">
            Se você busca aprender, trocar experiências e fazer parte de um grupo que leva esse
            processo a sério, seja muito bem-vindo à Tropa do LK. Vamos evoluir juntos, um passo
            de cada vez.
          </p>
        </div>
      </div>
    </section>
  )
}
