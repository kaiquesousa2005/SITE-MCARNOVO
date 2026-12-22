"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { ArrowLeft, ArrowRight, Calculator, Car, Check, ShieldCheck } from "lucide-react"
import WhatsAppIcon from "@/components/site/whatsapp-icon"
import { whatsappLink } from "@/lib/site"
import { cn } from "@/lib/utils"

interface PersonalData {
  nomeCompleto: string
  cpf: string
  dataNascimento: string
  telefone: string
  email: string
  possuiCNH: boolean
  entrada: string
  observacoes: string
}

const INITIAL: PersonalData = {
  nomeCompleto: "",
  cpf: "",
  dataNascimento: "",
  telefone: "",
  email: "",
  possuiCNH: false,
  entrada: "",
  observacoes: "",
}

const STEPS = ["Seus dados", "Contato"] as const

const inputClass =
  "h-12 w-full rounded-lg border border-input bg-background px-4 text-base outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/20"

function onlyDigits(value: string) {
  return value.replace(/\D/g, "")
}

function formatPhone(value: string) {
  const d = onlyDigits(value).slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

function formatCPF(value: string) {
  const d = onlyDigits(value).slice(0, 11)
  return d
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2")
}

function formatDate(value: string) {
  const d = onlyDigits(value).slice(0, 8)
  return d.replace(/(\d{2})(\d)/, "$1/$2").replace(/(\d{2})(\d)/, "$1/$2")
}

function formatMoneyInput(value: string) {
  const d = onlyDigits(value)
  if (!d) return ""
  return `R$ ${Number(d).toLocaleString("pt-BR")}`
}

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

export default function SimulacaoForm() {
  const searchParams = useSearchParams()
  const [data, setData] = useState<PersonalData>(INITIAL)
  const [step, setStep] = useState(0)
  const [sent, setSent] = useState(false)

  const vehicle = useMemo(() => {
    const marca = searchParams.get("marca")
    const modelo = searchParams.get("modelo")
    if (!marca || !modelo) return null
    const preco = Number(searchParams.get("preco") || 0)
    return {
      marca,
      modelo,
      versao: searchParams.get("versao") || "",
      ano: searchParams.get("ano") || "",
      cor: searchParams.get("cor") || "Não informado",
      preco: preco > 0 ? `R$ ${preco.toLocaleString("pt-BR")}` : "",
    }
  }, [searchParams])

  const update = <K extends keyof PersonalData>(field: K, value: PersonalData[K]) =>
    setData((prev) => ({ ...prev, [field]: value }))

  const stepValid = [
    data.nomeCompleto.trim().length > 3 && onlyDigits(data.cpf).length === 11 && onlyDigits(data.dataNascimento).length === 8,
    onlyDigits(data.telefone).length >= 10 && /\S+@\S+\.\S+/.test(data.email),
  ]

  const buildMessage = () => {
    const lines = ["*SOLICITAÇÃO DE SIMULAÇÃO DE FINANCIAMENTO*", "MCAR Veículos", ""]
    if (vehicle) {
      lines.push(
        "*Veículo:*",
        `${vehicle.marca} ${vehicle.modelo} ${vehicle.versao}`.trim(),
        `Ano: ${vehicle.ano} · Cor: ${vehicle.cor}`,
        vehicle.preco ? `Preço: ${vehicle.preco}` : "",
        "",
      )
    }
    lines.push(
      "*Dados pessoais:*",
      `Nome: ${data.nomeCompleto}`,
      `CPF: ${data.cpf}`,
      `Nascimento: ${data.dataNascimento}`,
      `Possui CNH: ${data.possuiCNH ? "Sim" : "Não"}`,
      "",
      "*Contato:*",
      `Telefone: ${data.telefone}`,
      `E-mail: ${data.email}`,
      data.entrada ? `Entrada pretendida: ${data.entrada}` : "",
      "",
      `*Observações:* ${data.observacoes || "Nenhuma"}`,
    )
    return lines.filter((line, i, arr) => !(line === "" && arr[i - 1] === "")).join("\n")
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (step < STEPS.length - 1) {
      if (stepValid[step]) setStep(step + 1)
      return
    }
    if (!stepValid[step]) return
    window.open(whatsappLink(buildMessage()), "_blank", "noopener,noreferrer")
    setSent(true)
  }

  return (
    <>
      <section className="bg-foreground text-background" aria-labelledby="simulacao-titulo">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-12 lg:px-6 lg:py-16">
          <Link href="/estoque" className="flex w-fit items-center gap-2 text-sm text-background/70 hover:text-background">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Voltar ao estoque
          </Link>
          <h1
            id="simulacao-titulo"
            className="text-balance font-display text-4xl font-black uppercase italic tracking-tight lg:text-5xl"
          >
            Simule seu financiamento
          </h1>
          <p className="max-w-2xl text-pretty leading-relaxed text-background/70">
            Preencha em menos de 1 minuto. Nossa equipe consulta os principais bancos e retorna pelo WhatsApp com as
            melhores condições para o seu perfil.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:px-6">
          <div className="rounded-2xl border bg-card p-6 shadow-sm lg:p-8">
            {sent ? (
              <div className="flex flex-col items-center gap-4 py-10 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-success/15 text-success">
                  <Check className="h-7 w-7" aria-hidden="true" />
                </span>
                <h2 className="font-display text-2xl font-black uppercase italic">Pedido enviado!</h2>
                <p className="max-w-md leading-relaxed text-muted-foreground">
                  Abrimos o WhatsApp com seus dados. Basta enviar a mensagem e um consultor retorna em breve com a
                  simulação.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => window.open(whatsappLink(buildMessage()), "_blank", "noopener,noreferrer")}
                    className="flex items-center gap-2 rounded-lg bg-success px-5 py-3 font-semibold text-success-foreground hover:bg-success/90"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    Abrir WhatsApp novamente
                  </button>
                  <Link href="/estoque" className="rounded-lg border px-5 py-3 font-semibold hover:bg-muted">
                    Continuar vendo carros
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8" noValidate>
                <ol className="flex items-center gap-3" aria-label="Etapas">
                  {STEPS.map((label, index) => (
                    <li key={label} className="flex flex-1 items-center gap-3">
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                          index < step && "bg-primary text-primary-foreground",
                          index === step && "bg-primary text-primary-foreground ring-4 ring-primary/20",
                          index > step && "bg-muted text-muted-foreground",
                        )}
                        aria-current={index === step ? "step" : undefined}
                      >
                        {index < step ? <Check className="h-4 w-4" aria-hidden="true" /> : index + 1}
                      </span>
                      <span className={cn("text-sm font-semibold", index > step && "text-muted-foreground")}>{label}</span>
                      {index < STEPS.length - 1 && <span className="h-px flex-1 bg-border" aria-hidden="true" />}
                    </li>
                  ))}
                </ol>

                {step === 0 && (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Field id="nome" label="Nome completo">
                        <input
                          id="nome"
                          autoComplete="name"
                          className={inputClass}
                          placeholder="Como está no seu documento"
                          value={data.nomeCompleto}
                          onChange={(e) => update("nomeCompleto", e.target.value)}
                          required
                        />
                      </Field>
                    </div>
                    <Field id="cpf" label="CPF">
                      <input
                        id="cpf"
                        inputMode="numeric"
                        className={inputClass}
                        placeholder="000.000.000-00"
                        value={data.cpf}
                        onChange={(e) => update("cpf", formatCPF(e.target.value))}
                        required
                      />
                    </Field>
                    <Field id="nascimento" label="Data de nascimento">
                      <input
                        id="nascimento"
                        inputMode="numeric"
                        autoComplete="bday"
                        className={inputClass}
                        placeholder="DD/MM/AAAA"
                        value={data.dataNascimento}
                        onChange={(e) => update("dataNascimento", formatDate(e.target.value))}
                        required
                      />
                    </Field>
                    <label className="flex cursor-pointer items-center gap-3 rounded-lg border p-4 sm:col-span-2 has-[:checked]:border-primary has-[:checked]:bg-secondary">
                      <input
                        type="checkbox"
                        className="h-5 w-5 accent-[hsl(var(--primary))]"
                        checked={data.possuiCNH}
                        onChange={(e) => update("possuiCNH", e.target.checked)}
                      />
                      <span className="text-sm font-medium">Possuo CNH (Carteira Nacional de Habilitação)</span>
                    </label>
                  </div>
                )}

                {step === 1 && (
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="telefone" label="WhatsApp">
                      <input
                        id="telefone"
                        type="tel"
                        autoComplete="tel"
                        className={inputClass}
                        placeholder="(85) 99999-9999"
                        value={data.telefone}
                        onChange={(e) => update("telefone", formatPhone(e.target.value))}
                        required
                      />
                    </Field>
                    <Field id="email" label="E-mail">
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        className={inputClass}
                        placeholder="seu@email.com"
                        value={data.email}
                        onChange={(e) => update("email", e.target.value)}
                        required
                      />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field id="entrada" label="Valor de entrada (opcional)" hint="Pode ser em dinheiro ou seu usado na troca.">
                        <input
                          id="entrada"
                          inputMode="numeric"
                          className={inputClass}
                          placeholder="R$ 0"
                          value={data.entrada}
                          onChange={(e) => update("entrada", formatMoneyInput(e.target.value))}
                        />
                      </Field>
                    </div>
                    <div className="sm:col-span-2">
                      <Field id="observacoes" label="Observações (opcional)">
                        <textarea
                          id="observacoes"
                          rows={4}
                          className={cn(inputClass, "h-auto py-3 leading-relaxed")}
                          placeholder="Ex.: tenho um carro para dar na troca, prefiro parcelas em 48x..."
                          value={data.observacoes}
                          onChange={(e) => update("observacoes", e.target.value)}
                        />
                      </Field>
                    </div>
                  </div>
                )}

                <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-between">
                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="flex items-center justify-center gap-2 rounded-lg border px-5 py-3 font-semibold hover:bg-muted"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      Voltar
                    </button>
                  ) : (
                    <span />
                  )}
                  {step < STEPS.length - 1 ? (
                    <button
                      type="submit"
                      disabled={!stepValid[step]}
                      className="flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      Continuar
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!stepValid[step]}
                      className="flex items-center justify-center gap-2 rounded-lg bg-success px-6 py-3 font-semibold text-success-foreground hover:bg-success/90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      Enviar pelo WhatsApp
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>

          <aside className="flex flex-col gap-6">
            <div className="rounded-2xl border bg-card p-6">
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary">
                <Car className="h-4 w-4" aria-hidden="true" />
                Veículo
              </h2>
              {vehicle ? (
                <div className="mt-4 flex flex-col gap-4">
                  <div>
                    <p className="font-display text-2xl font-black uppercase italic leading-tight">
                      {vehicle.marca} {vehicle.modelo}
                    </p>
                    {vehicle.versao && <p className="text-sm text-muted-foreground">{vehicle.versao}</p>}
                  </div>
                  <dl className="grid grid-cols-2 gap-3 text-sm">
                    <div className="rounded-lg bg-muted px-3 py-2">
                      <dt className="text-xs text-muted-foreground">Ano</dt>
                      <dd className="font-semibold">{vehicle.ano}</dd>
                    </div>
                    <div className="rounded-lg bg-muted px-3 py-2">
                      <dt className="text-xs text-muted-foreground">Cor</dt>
                      <dd className="font-semibold">{vehicle.cor}</dd>
                    </div>
                  </dl>
                  {vehicle.preco && (
                    <div className="flex items-end justify-between border-t pt-4">
                      <span className="text-sm text-muted-foreground">Valor à vista</span>
                      <span className="font-display text-2xl font-black text-primary">{vehicle.preco}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-4 flex flex-col gap-3">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Ainda não escolheu? Você pode simular sem um veículo específico ou escolher um no estoque.
                  </p>
                  <Link href="/estoque" className="flex w-fit items-center gap-1 text-sm font-semibold text-primary hover:underline">
                    Escolher no estoque
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-secondary p-6">
              <h2 className="flex items-center gap-2 font-semibold">
                <Calculator className="h-5 w-5 text-primary" aria-hidden="true" />
                Como funciona
              </h2>
              <ol className="mt-4 flex flex-col gap-4 text-sm">
                {[
                  ["Preencha seus dados", "Só o necessário para a análise de crédito."],
                  ["Envie pelo WhatsApp", "A mensagem chega direto para um consultor."],
                  ["Receba as propostas", "Comparamos bancos parceiros e retornamos com a melhor taxa."],
                ].map(([title, text], index) => (
                  <li key={title} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-semibold">{title}</p>
                      <p className="text-muted-foreground">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-5 flex items-start gap-2 border-t border-primary/15 pt-4 text-xs leading-relaxed text-muted-foreground">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Seus dados são usados apenas para a simulação, conforme nossa{" "}
                <Link href="/politica-privacidade" className="font-semibold text-primary hover:underline">
                  Política de Privacidade
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
