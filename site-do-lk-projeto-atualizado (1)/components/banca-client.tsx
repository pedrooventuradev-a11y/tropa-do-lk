'use client'

import { useEffect, useMemo, useState } from 'react'

type Session = {
  id: number
  data: string
  estrategia: string
  inicial: number
  final: number
  obs: string
}

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

function fmt(v: number): string {
  return Number.isFinite(v) ? BRL.format(v) : BRL.format(0)
}

function pfmt(v: number): string {
  return Number.isFinite(v) ? `${v.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}%` : '0%'
}

function toNumber(value: string): number {
  const n = parseFloat(value.replace(',', '.'))
  return Number.isFinite(n) ? n : 0
}

function loadJSON<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

/* ---------------------------------- UI bits ---------------------------------- */

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-brand/40 bg-brand/10 px-4 py-1 text-sm font-semibold tracking-wide text-brand">
      {children}
    </span>
  )
}

function ToolCard({
  icon,
  title,
  description,
  wide,
  children,
}: {
  icon: string
  title: string
  description: string
  wide?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={`rounded-3xl border border-border bg-card/70 p-7 shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/60 hover:shadow-[0_16px_40px_rgba(255,0,60,0.12)] ${
        wide ? 'md:col-span-2 lg:col-span-3' : ''
      }`}
    >
      <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand/15 text-xl">
        {icon}
      </div>
      <h3 className="mb-1.5 text-lg font-bold text-brand">{title}</h3>
      <p className="mb-5 text-sm leading-relaxed text-muted-foreground text-pretty">{description}</p>
      {children}
    </div>
  )
}

function Field({
  label,
  id,
  type = 'number',
  value,
  onChange,
  placeholder,
  error,
}: {
  label: string
  id: string
  type?: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  error?: string
}) {
  return (
    <div className="mb-3.5">
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        step={type === 'number' ? '0.01' : undefined}
        aria-invalid={Boolean(error)}
        className={`w-full rounded-lg border bg-white/5 px-3 py-2.5 text-sm text-foreground outline-none transition-all focus:border-brand focus:ring-4 focus:ring-brand/20 ${
          error ? 'border-red-400/60' : 'border-border'
        }`}
      />
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  )
}

function CalcButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-brand-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_22px_rgba(255,0,60,0.45)]"
    >
      {children}
    </button>
  )
}

function ResultBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 rounded-2xl border border-brand/35 bg-brand/[0.08] p-4">
      {children}
    </div>
  )
}

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-dashed border-border/70 py-1.5 text-sm last:border-none">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-bold text-brand">{value}</span>
    </div>
  )
}

function StatCard({
  label,
  value,
  tone = 'brand',
}: {
  label: string
  value: string
  tone?: 'brand' | 'pos' | 'neg'
}) {
  const toneClass =
    tone === 'pos' ? 'text-emerald-400' : tone === 'neg' ? 'text-red-400' : 'text-brand'
  return (
    <div className="rounded-2xl border border-border bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-5 backdrop-blur-md">
      <div className="text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <div className={`mt-2 text-xl font-extrabold ${toneClass}`}>{value}</div>
    </div>
  )
}

function MiniLineChart({ data }: { data: number[] }) {
  if (data.length < 2) {
    return (
      <p className="mt-3 text-xs text-muted-foreground">
        Preencha os campos e simule para ver o gráfico de evolução.
      </p>
    )
  }
  const w = 600
  const h = 180
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w
      const y = h - ((v - min) / range) * (h - 16) - 8
      return `${x},${y}`
    })
    .join(' ')
  const areaPoints = `0,${h} ${points} ${w},${h}`

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 h-40 w-full">
      <polygon points={areaPoints} fill="rgba(255,0,60,0.15)" />
      <polyline points={points} fill="none" stroke="#ff003c" strokeWidth="2.5" />
    </svg>
  )
}

function MiniBarChart({ data }: { data: number[] }) {
  if (data.length === 0) {
    return (
      <p className="mt-3 text-xs text-muted-foreground">
        Registre sessões no diário para ver a evolução da banca aqui.
      </p>
    )
  }
  const w = 600
  const h = 180
  const max = Math.max(...data, 1)
  const barW = w / data.length
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 h-40 w-full">
      {data.map((v, i) => {
        const barH = Math.max((v / max) * (h - 10), 2)
        return (
          <rect
            key={i}
            x={i * barW + barW * 0.15}
            y={h - barH}
            width={barW * 0.7}
            height={barH}
            rx={4}
            fill="rgba(255,0,60,0.65)"
          />
        )
      })}
    </svg>
  )
}

/* ---------------------------------- Main ---------------------------------- */

export function BancaClient() {
  const [bancaAtual, setBancaAtualState] = useState(0)
  const [meta, setMetaState] = useState(5)
  const [sessions, setSessions] = useState<Session[]>([])
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setBancaAtualState(loadJSON('lk_banca_atual', 0))
    setMetaState(loadJSON('lk_meta_atual', 5))
    setSessions(loadJSON<Session[]>('lk_sessions', []))
    setHydrated(true)
  }, [])

  useEffect(() => {
    if (!hydrated) return
    window.localStorage.setItem('lk_banca_atual', JSON.stringify(bancaAtual))
  }, [bancaAtual, hydrated])

  useEffect(() => {
    if (!hydrated) return
    window.localStorage.setItem('lk_meta_atual', JSON.stringify(meta))
  }, [meta, hydrated])

  useEffect(() => {
    if (!hydrated) return
    window.localStorage.setItem('lk_sessions', JSON.stringify(sessions))
  }, [sessions, hydrated])

  const stats = useMemo(() => {
    const resultados = sessions.map((s) => s.final - s.inicial)
    const lucros = resultados.filter((r) => r > 0)
    const perdas = resultados.filter((r) => r < 0)
    const totalLucro = lucros.reduce((a, b) => a + b, 0)
    const totalPerdas = Math.abs(perdas.reduce((a, b) => a + b, 0))
    const melhor = resultados.length ? Math.max(...resultados) : 0
    const pior = resultados.length ? Math.min(...resultados) : 0
    const media = resultados.length ? resultados.reduce((a, b) => a + b, 0) / resultados.length : 0
    return { total: sessions.length, totalLucro, totalPerdas, melhor, pior, media }
  }, [sessions])

  /* Dashboard edit fields */
  const [bancaInput, setBancaInput] = useState('')
  const [metaInput, setMetaInput] = useState('')

  /* Calculadora de Stake */
  const [stakeBanca, setStakeBanca] = useState('')
  const [stakeRisco, setStakeRisco] = useState('')
  const [stakeResult, setStakeResult] = useState<number | null>(null)
  const [stakeError, setStakeError] = useState('')

  /* Calculadora de Stop Gain */
  const [gainBanca, setGainBanca] = useState('')
  const [gainPct, setGainPct] = useState('')
  const [gainResult, setGainResult] = useState<{ valor: number; alvo: number } | null>(null)
  const [gainError, setGainError] = useState('')

  /* Calculadora de Stop Loss */
  const [lossBanca, setLossBanca] = useState('')
  const [lossPct, setLossPct] = useState('')
  const [lossResult, setLossResult] = useState<{ valor: number; minima: number } | null>(null)
  const [lossError, setLossError] = useState('')

  /* Simulador de Crescimento */
  const MAX_DIAS_SIMULACAO = 365
  const [simBanca, setSimBanca] = useState('')
  const [simMeta, setSimMeta] = useState('')
  const [simDias, setSimDias] = useState('')
  const [simRows, setSimRows] = useState<{ dia: number; banca: number }[]>([])
  const [simFinal, setSimFinal] = useState<number | null>(null)
  const [simError, setSimError] = useState('')

  /* Calculadora de Recuperação */
  const [recBanca, setRecBanca] = useState('')
  const [recPerda, setRecPerda] = useState('')
  const [recResult, setRecResult] = useState<{ pPerdido: number; pRecuperar: number } | null>(null)
  const [recError, setRecError] = useState('')

  /* Diário de Sessões — formulário */
  const [formData, setFormData] = useState('')
  const [formEstrategia, setFormEstrategia] = useState('')
  const [formInicial, setFormInicial] = useState('')
  const [formFinal, setFormFinal] = useState('')
  const [formObs, setFormObs] = useState('')
  const [formError, setFormError] = useState('')

  function addSession() {
    if (!formData) {
      setFormError('Preencha a data da sessão.')
      return
    }
    if (!formInicial || !formFinal) {
      setFormError('Preencha a banca inicial e a banca final.')
      return
    }
    const inicial = toNumber(formInicial)
    const final = toNumber(formFinal)
    if (inicial < 0 || final < 0) {
      setFormError('Os valores de banca não podem ser negativos.')
      return
    }
    setFormError('')
    setSessions((prev) => [
      ...prev,
      {
        id: Date.now(),
        data: formData,
        estrategia: formEstrategia || '—',
        inicial,
        final,
        obs: formObs,
      },
    ])
    // mantém o dashboard "Banca Atual" sincronizado com a última sessão registrada
    setBancaAtualState(final)
    setFormData('')
    setFormEstrategia('')
    setFormInicial('')
    setFormFinal('')
    setFormObs('')
  }

  function removeSession(id: number) {
    if (!window.confirm('Excluir esta sessão do diário? Essa ação não pode ser desfeita.')) return
    setSessions((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <main className="px-6 pb-24 pt-28 md:px-[8%]">
      <div className="mx-auto max-w-6xl text-center">
        <SectionBadge>Ferramentas exclusivas</SectionBadge>
        <h1 className="mt-6 text-4xl font-extrabold text-brand text-balance md:text-5xl">
          Central de Gestão de Banca
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Ferramentas inteligentes para planejamento financeiro, organização da banca e acompanhamento
          da sua evolução.
        </p>
      </div>

      {/* Dashboard de Gestão de Banca */}
      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <div className="col-span-2 rounded-2xl border border-border bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-5 backdrop-blur-md md:col-span-1">
          <div className="text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">
            💰 Banca Atual
          </div>
          <div className="mt-2 text-xl font-extrabold text-brand">{fmt(bancaAtual)}</div>
          <div className="mt-3 flex gap-1.5">
            <input
              type="number"
              value={bancaInput}
              onChange={(e) => setBancaInput(e.target.value)}
              placeholder="Definir valor"
              className="w-full rounded-md border border-border bg-white/5 px-2 py-1 text-xs text-foreground outline-none focus:border-brand"
            />
            <button
              onClick={() => {
                setBancaAtualState(toNumber(bancaInput))
                setBancaInput('')
              }}
              className="rounded-md bg-brand px-2.5 text-xs font-bold text-brand-foreground"
            >
              OK
            </button>
          </div>
        </div>

        <StatCard label="📈 Lucro Total" value={fmt(stats.totalLucro)} tone="pos" />
        <StatCard label="📉 Perdas Totais" value={fmt(stats.totalPerdas)} tone="neg" />
        <StatCard label="🏆 Melhor Resultado" value={stats.total ? fmt(stats.melhor) : '—'} tone="pos" />
        <StatCard label="📅 Sessões Realizadas" value={String(stats.total)} />

        <div className="rounded-2xl border border-border bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-5 backdrop-blur-md">
          <div className="text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">
            🎯 Meta Atual
          </div>
          <div className="mt-2 text-xl font-extrabold text-brand">{pfmt(meta)}</div>
          <div className="mt-3 flex gap-1.5">
            <input
              type="number"
              value={metaInput}
              onChange={(e) => setMetaInput(e.target.value)}
              placeholder="Meta %"
              className="w-full rounded-md border border-border bg-white/5 px-2 py-1 text-xs text-foreground outline-none focus:border-brand"
            />
            <button
              onClick={() => {
                setMetaState(toNumber(metaInput))
                setMetaInput('')
              }}
              className="rounded-md bg-brand px-2.5 text-xs font-bold text-brand-foreground"
            >
              OK
            </button>
          </div>
        </div>
      </div>

      {/* Tools grid */}
      <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ToolCard
          icon="💵"
          title="Calculadora de Stake"
          description="Descubra o valor ideal por entrada conforme seu risco."
        >
          <Field id="stake-banca" label="Valor da banca (R$)" value={stakeBanca} onChange={setStakeBanca} placeholder="Ex: 600" />
          <Field id="stake-risco" label="Risco (%)" value={stakeRisco} onChange={setStakeRisco} placeholder="Ex: 1.5" />
          <CalcButton
            onClick={() => {
              const banca = toNumber(stakeBanca)
              const risco = toNumber(stakeRisco)
              if (!stakeBanca || !stakeRisco || banca <= 0 || risco <= 0) {
                setStakeError('Preencha a banca e o risco com valores maiores que zero.')
                setStakeResult(null)
                return
              }
              setStakeError('')
              setStakeResult((banca * risco) / 100)
            }}
          >
            Calcular
          </CalcButton>
          {stakeError && <p className="mt-3 text-xs text-red-400">{stakeError}</p>}
          {stakeResult !== null && (
            <ResultBox>
              <ResultRow label="Stake ideal por entrada" value={fmt(stakeResult)} />
            </ResultBox>
          )}
        </ToolCard>

        <ToolCard
          icon="📈"
          title="Calculadora de Stop Gain"
          description="Defina até onde deixar a sessão render antes de parar."
        >
          <Field id="gain-banca" label="Valor da banca (R$)" value={gainBanca} onChange={setGainBanca} placeholder="Ex: 1000" />
          <Field id="gain-pct" label="Stop Gain (%)" value={gainPct} onChange={setGainPct} placeholder="Ex: 10" />
          <CalcButton
            onClick={() => {
              const banca = toNumber(gainBanca)
              const pct = toNumber(gainPct)
              if (!gainBanca || !gainPct || banca <= 0 || pct <= 0) {
                setGainError('Preencha a banca e o percentual de stop gain com valores maiores que zero.')
                setGainResult(null)
                return
              }
              setGainError('')
              const valor = (banca * pct) / 100
              setGainResult({ valor, alvo: banca + valor })
            }}
          >
            Calcular
          </CalcButton>
          {gainError && <p className="mt-3 text-xs text-red-400">{gainError}</p>}
          {gainResult && (
            <ResultBox>
              <ResultRow label="Stop Gain em reais" value={fmt(gainResult.valor)} />
              <ResultRow label="Banca alvo" value={fmt(gainResult.alvo)} />
            </ResultBox>
          )}
        </ToolCard>

        <ToolCard
          icon="📉"
          title="Calculadora de Stop Loss"
          description="Defina o limite máximo de perda aceitável no dia."
        >
          <Field id="loss-banca" label="Valor da banca (R$)" value={lossBanca} onChange={setLossBanca} placeholder="Ex: 1000" />
          <Field id="loss-pct" label="Stop Loss (%)" value={lossPct} onChange={setLossPct} placeholder="Ex: 10" />
          <CalcButton
            onClick={() => {
              const banca = toNumber(lossBanca)
              const pct = toNumber(lossPct)
              if (!lossBanca || !lossPct || banca <= 0 || pct <= 0) {
                setLossError('Preencha a banca e o percentual de stop loss com valores maiores que zero.')
                setLossResult(null)
                return
              }
              setLossError('')
              const valor = (banca * pct) / 100
              setLossResult({ valor, minima: banca - valor })
            }}
          >
            Calcular
          </CalcButton>
          {lossError && <p className="mt-3 text-xs text-red-400">{lossError}</p>}
          {lossResult && (
            <ResultBox>
              <ResultRow label="Stop Loss em reais" value={fmt(lossResult.valor)} />
              <ResultRow label="Banca mínima" value={fmt(lossResult.minima)} />
            </ResultBox>
          )}
        </ToolCard>

        <ToolCard
          icon="🚀"
          title="Simulador de Crescimento"
          description="Simule o crescimento da banca ao longo dos dias."
        >
          <Field id="sim-banca" label="Banca inicial (R$)" value={simBanca} onChange={setSimBanca} placeholder="Ex: 500" />
          <Field id="sim-meta" label="Meta diária (%)" value={simMeta} onChange={setSimMeta} placeholder="Ex: 3" />
          <Field
            id="sim-dias"
            label={`Dias (máx. ${MAX_DIAS_SIMULACAO})`}
            value={simDias}
            onChange={setSimDias}
            placeholder="Ex: 30"
          />
          <CalcButton
            onClick={() => {
              const bancaInicial = toNumber(simBanca)
              const meta = toNumber(simMeta)
              if (!simBanca || !simDias || bancaInicial <= 0 || toNumber(simDias) <= 0) {
                setSimError('Preencha a banca inicial e a quantidade de dias com valores maiores que zero.')
                setSimFinal(null)
                return
              }
              setSimError('')
              let banca = bancaInicial
              const dias = Math.min(MAX_DIAS_SIMULACAO, Math.max(1, Math.round(toNumber(simDias))))
              const rows: { dia: number; banca: number }[] = []
              for (let d = 1; d <= dias; d += 1) {
                banca *= 1 + meta / 100
                rows.push({ dia: d, banca })
              }
              setSimRows(rows)
              setSimFinal(banca)
            }}
          >
            Simular
          </CalcButton>
          {simError && <p className="mt-3 text-xs text-red-400">{simError}</p>}
          {simFinal !== null && (
            <ResultBox>
              <ResultRow label="Valor estimado da banca" value={fmt(simFinal)} />
              <MiniLineChart data={simRows.map((r) => r.banca)} />
              <div className="mt-3 max-h-40 overflow-auto rounded-lg border border-border">
                <table className="w-full text-xs">
                  <thead className="sticky top-0 bg-surface text-muted-foreground">
                    <tr>
                      <th className="px-2 py-1.5 text-left">Dia</th>
                      <th className="px-2 py-1.5 text-left">Banca</th>
                    </tr>
                  </thead>
                  <tbody>
                    {simRows.map((r) => (
                      <tr key={r.dia} className="border-t border-border">
                        <td className="px-2 py-1.5">{r.dia}</td>
                        <td className="px-2 py-1.5">{fmt(r.banca)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ResultBox>
          )}
        </ToolCard>

        <ToolCard
          icon="🛟"
          title="Calculadora de Recuperação"
          description="Entenda o esforço necessário para recuperar uma perda."
        >
          <Field id="rec-banca" label="Banca atual (R$)" value={recBanca} onChange={setRecBanca} placeholder="Ex: 800" />
          <Field id="rec-perda" label="Valor perdido (R$)" value={recPerda} onChange={setRecPerda} placeholder="Ex: 200" />
          <CalcButton
            onClick={() => {
              const bancaAtualCalc = toNumber(recBanca)
              const perda = toNumber(recPerda)
              if (!recBanca || !recPerda || bancaAtualCalc <= 0 || perda <= 0) {
                setRecError('Preencha a banca atual e o valor perdido com valores maiores que zero.')
                setRecResult(null)
                return
              }
              setRecError('')
              const original = bancaAtualCalc + perda
              const pPerdido = original > 0 ? (perda / original) * 100 : 0
              const pRecuperar = bancaAtualCalc > 0 ? (perda / bancaAtualCalc) * 100 : 0
              setRecResult({ pPerdido, pRecuperar })
            }}
          >
            Calcular
          </CalcButton>
          {recError && <p className="mt-3 text-xs text-red-400">{recError}</p>}
          {recResult && (
            <ResultBox>
              <ResultRow label="Percentual perdido" value={pfmt(recResult.pPerdido)} />
              <ResultRow label="% necessário para recuperar" value={pfmt(recResult.pRecuperar)} />
            </ResultBox>
          )}
        </ToolCard>

        {/* Diário de Sessões */}
        <ToolCard
          icon="📋"
          title="Diário de Sessões"
          description="Registre suas sessões e acompanhe o histórico completo."
          wide
        >
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            <Field id="diary-data" label="Data" type="date" value={formData} onChange={setFormData} />
            <Field
              id="diary-estrategia"
              label="Estratégia utilizada"
              type="text"
              value={formEstrategia}
              onChange={setFormEstrategia}
              placeholder="Ex: Entradas curtas"
            />
            <Field id="diary-inicial" label="Banca inicial (R$)" value={formInicial} onChange={setFormInicial} />
            <Field id="diary-final" label="Banca final (R$)" value={formFinal} onChange={setFormFinal} />
          </div>
          <div className="mb-3.5">
            <label htmlFor="diary-obs" className="mb-1.5 block text-xs font-semibold text-muted-foreground">
              Observações
            </label>
            <textarea
              id="diary-obs"
              value={formObs}
              onChange={(e) => setFormObs(e.target.value)}
              rows={2}
              placeholder="Observações da sessão"
              className="w-full rounded-lg border border-border bg-white/5 px-3 py-2.5 text-sm text-foreground outline-none transition-all focus:border-brand focus:ring-4 focus:ring-brand/20"
            />
          </div>
          <CalcButton onClick={addSession}>Registrar Sessão</CalcButton>
          {formError && <p className="mt-3 text-xs text-red-400">{formError}</p>}

          <div className="mt-4 max-h-64 overflow-auto rounded-lg border border-border">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-surface text-muted-foreground">
                <tr>
                  <th className="px-2.5 py-2 text-left">Data</th>
                  <th className="px-2.5 py-2 text-left">Estratégia</th>
                  <th className="px-2.5 py-2 text-left">Inicial</th>
                  <th className="px-2.5 py-2 text-left">Final</th>
                  <th className="px-2.5 py-2 text-left">Resultado</th>
                  <th className="px-2.5 py-2 text-left">Obs.</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {sessions.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-2.5 py-3 text-muted-foreground">
                      Nenhuma sessão registrada ainda.
                    </td>
                  </tr>
                )}
                {sessions
                  .slice()
                  .reverse()
                  .map((s) => {
                    const resultado = s.final - s.inicial
                    return (
                      <tr key={s.id} className="border-t border-border">
                        <td className="px-2.5 py-2">{s.data}</td>
                        <td className="px-2.5 py-2">{s.estrategia}</td>
                        <td className="px-2.5 py-2">{fmt(s.inicial)}</td>
                        <td className="px-2.5 py-2">{fmt(s.final)}</td>
                        <td className={`px-2.5 py-2 font-bold ${resultado >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                          {fmt(resultado)}
                        </td>
                        <td className="px-2.5 py-2">{s.obs || '—'}</td>
                        <td className="px-2.5 py-2">
                          <button
                            onClick={() => removeSession(s.id)}
                            className="rounded-md border border-border px-2 py-1 text-[0.7rem] text-muted-foreground hover:border-red-400 hover:text-red-400"
                          >
                            Excluir
                          </button>
                        </td>
                      </tr>
                    )
                  })}
              </tbody>
            </table>
          </div>
        </ToolCard>

        {/* Estatísticas */}
        <ToolCard
          icon="📊"
          title="Estatísticas"
          description="Visão geral automática com base no seu diário de sessões."
          wide
        >
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            <StatCard label="Total de sessões" value={String(stats.total)} />
            <StatCard label="Lucro total" value={fmt(stats.totalLucro)} tone="pos" />
            <StatCard label="Perdas totais" value={fmt(stats.totalPerdas)} tone="neg" />
            <StatCard label="Melhor sessão" value={stats.total ? fmt(stats.melhor) : '—'} tone="pos" />
            <StatCard label="Pior sessão" value={stats.total ? fmt(stats.pior) : '—'} tone="neg" />
            <StatCard label="Média por sessão" value={fmt(stats.media)} />
          </div>
          <MiniBarChart data={sessions.map((s) => s.final)} />
        </ToolCard>
      </div>

      <div className="mx-auto mt-14 max-w-3xl border-t border-border pt-6 text-center">
        <p className="text-xs leading-relaxed text-muted-foreground">
          Estas ferramentas têm finalidade exclusivamente educativa e de gestão financeira. Elas não
          preveem resultados nem garantem ganhos em jogos de azar.
        </p>
      </div>
    </main>
  )
}
