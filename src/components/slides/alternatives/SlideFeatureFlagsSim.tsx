//* Libraries imports
import { useState } from "react";
import type { MouseEvent } from "react";
import { Slide } from "@revealjs/react";

//* Components imports
import { CheckIcon, InfoIcon, PrMergedIcon } from "../../icons/Octicons";

//* Hooks imports
import { useFragmentSteps } from "../../../hooks/useFragmentSteps";

//* Types imports
import type { AlternativeSimProps } from "./types";

type FlagStep = 0 | 1 | 2 | 3;

export function SlideFeatureFlagsSim(props: AlternativeSimProps) {
  const { step, goToStep, reset, fragmentContainerRef, fragmentIndices } =
    useFragmentSteps<FlagStep>(3);
  const [flagEnabled, setFlagEnabled] = useState(false);

  function handleStep(next: FlagStep, event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    if (next === step + 1) {
      goToStep(next);
    }
  }

  function handleToggleFlag(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    setFlagEnabled((prev) => !prev);
  }

  function handleReset(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    setFlagEnabled(false);
    reset();
  }

  const prodStatus =
    step === 0
      ? "main estável (nenhum código novo)"
      : !flagEnabled
        ? "Prod segura • código inativo atrás da flag"
        : step >= 3
          ? "Flag ligada com contrato incompleto"
          : "Flag ligada antes da UI existir";

  return (
    <Slide data-prevent-swipe="">
      <span ref={fragmentContainerRef} aria-hidden="true" className="sr-only pointer-events-none">
        {fragmentIndices.map((index) => (
          <span key={index} className="fragment" data-fragment-index={index} />
        ))}
      </span>

      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-gh-green">
              {props.eyebrow}
            </span>
            <span className="text-xs font-mono text-gh-muted">• cenário ilustrativo</span>
          </div>
          <h2 className="text-2xl font-bold text-gh-text">
            Simulador: feature flags + código parcial na <code className="font-mono text-gh-blue">main</code>
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={step >= 1}
            onClick={(event) => handleStep(1, event)}
            className="gh-btn gh-btn-primary"
          >
            1. Mergear schema
          </button>
          <button
            type="button"
            disabled={step !== 1}
            onClick={(event) => handleStep(2, event)}
            className="gh-btn gh-btn-primary"
          >
            2. Mergear API (OFF)
          </button>
          <button
            type="button"
            disabled={step !== 2}
            onClick={(event) => handleStep(3, event)}
            className="gh-btn gh-btn-attention"
          >
            3. Mudar contrato na UI
          </button>
          <button type="button" onClick={handleReset} className="gh-btn">
            ↺ Resetar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 h-[455px]">
        {/* Painel Esquerdo: Estado da main em produção */}
        <div className="col-span-7 gh-box flex flex-col overflow-hidden">
          <div className="gh-box-header flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="gh-branch-ref">main</span>
              <span className="text-sm font-semibold text-gh-text">Código integrado em produção</span>
            </div>
            <span
              className={`gh-pill font-mono border ${
                flagEnabled && step > 0
                  ? "bg-gh-yellow/15 text-gh-yellow border-gh-yellow/50"
                  : "bg-gh-green/15 text-gh-green border-gh-green/40"
              }`}
            >
              {prodStatus}
            </span>
          </div>

          <div className="flex-1 p-4 flex flex-col justify-between gap-3">
            {/* Cards das 3 camadas na main */}
            <div className="space-y-2.5">
              {/* Camada 1: Schema */}
              <div
                className={`rounded-md border px-3.5 py-2.5 flex items-center justify-between transition-colors ${
                  step >= 3
                    ? "bg-gh-yellow/10 border-gh-yellow/50"
                    : step >= 1
                      ? "bg-gh-purple/5 border-gh-border"
                      : "bg-gh-bg border-gh-border opacity-55"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-gh-text">
                    {step >= 1 ? (
                      <span className="text-gh-purple">
                        <PrMergedIcon />
                      </span>
                    ) : null}
                    <span>PR #1 • Tabela orders (total_cents)</span>
                  </div>
                  <div className="text-xs font-mono text-gh-muted mt-0.5">
                    {step >= 3
                      ? "Já aplicada em prod: exige PR #4 com nova migration (currency)."
                      : step >= 1
                        ? "Merged na main • tabela vazia sem consumidor"
                        : "Ainda não criado"}
                  </div>
                </div>
                <span
                  className={`gh-pill font-mono border shrink-0 ${
                    step >= 3
                      ? "bg-gh-yellow/15 text-gh-yellow border-gh-yellow/50"
                      : step >= 1
                        ? "bg-gh-bg text-gh-muted border-gh-border"
                        : "bg-gh-bg text-gh-muted border-gh-border"
                  }`}
                >
                  {step >= 3 ? "Migração extra" : step >= 1 ? "Inativo" : "Pendente"}
                </span>
              </div>

              {/* Camada 2: API */}
              <div
                className={`rounded-md border px-3.5 py-2.5 flex items-center justify-between transition-colors ${
                  step >= 3
                    ? "bg-gh-yellow/10 border-gh-yellow/50"
                    : step >= 2
                      ? "bg-gh-purple/5 border-gh-border"
                      : "bg-gh-bg border-gh-border opacity-55"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-gh-text">
                    {step >= 2 ? (
                      <span className="text-gh-purple">
                        <PrMergedIcon />
                      </span>
                    ) : null}
                    <span>PR #2 • POST /orders protegido por flag</span>
                  </div>
                  <div className="text-xs font-mono text-gh-muted mt-0.5">
                    {step >= 3
                      ? "Contrato DTO antigo já está na main: exige PR #5 para adaptar."
                      : step >= 2
                        ? "Merged na main • retorna 404 com flags.newCheckout === false"
                        : "Ainda não criado"}
                  </div>
                </div>
                <span
                  className={`gh-pill font-mono border shrink-0 ${
                    step >= 3
                      ? "bg-gh-yellow/15 text-gh-yellow border-gh-yellow/50"
                      : step >= 2
                        ? flagEnabled
                          ? "bg-gh-green/15 text-gh-green border-gh-green/40"
                          : "bg-gh-bg text-gh-muted border-gh-border"
                        : "bg-gh-bg text-gh-muted border-gh-border"
                  }`}
                >
                  {step >= 3
                    ? "Refatoração extra"
                    : step >= 2
                      ? flagEnabled
                        ? "Exposto"
                        : "Flag OFF"
                      : "Pendente"}
                </span>
              </div>

              {/* Camada 3: UI */}
              <div
                className={`rounded-md border px-3.5 py-2.5 flex items-center justify-between transition-colors ${
                  step >= 3
                    ? "bg-gh-red/10 border-gh-red/40"
                    : "bg-gh-bg border-gh-border opacity-55"
                }`}
              >
                <div>
                  <div className="text-sm font-semibold text-gh-text">
                    PR #3 • CheckoutForm (UI em desenvolvimento)
                  </div>
                  <div className="text-xs font-mono text-gh-muted mt-0.5">
                    {step >= 3
                      ? "Novo requisito de multi-moeda (BRL/USD) altera contrato de #1 e #2."
                      : "Aguardando implementação da tela"}
                  </div>
                </div>
                <span
                  className={`gh-pill font-mono border shrink-0 ${
                    step >= 3
                      ? "bg-gh-red/15 text-gh-red border-gh-red/40"
                      : "bg-gh-bg text-gh-muted border-gh-border"
                  }`}
                >
                  {step >= 3 ? "Contrato mudou" : "Em aberto"}
                </span>
              </div>
            </div>

            {/* Trecho de código da feature flag */}
            <div className="bg-gh-card border border-gh-border rounded-md p-3 font-mono text-xs space-y-1">
              <div className="text-gh-muted">// src/routes/orders.controller.ts (na main)</div>
              <div>
                <span className="text-gh-purple">if</span> (!flags.
                <span className={flagEnabled ? "text-gh-green font-semibold" : "text-gh-yellow font-semibold"}>
                  newCheckout
                </span>
                ) <span className="text-gh-purple">return</span> res.status(404).end();{" "}
                <span className="text-gh-muted">
                  // {flagEnabled ? "ON (tráfego ativo)" : "OFF (rollback instantâneo)"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Painel Direito: Controle da Flag + Trade-offs */}
        <div className="col-span-5 flex flex-col gap-3">
          <div className="gh-box overflow-hidden">
            <div className="gh-box-header flex items-center justify-between">
              <span className="text-sm font-semibold text-gh-text">Controle de feature flag</span>
              <span
                className={`gh-pill font-mono border ${
                  flagEnabled
                    ? "bg-gh-green/15 text-gh-green border-gh-green/40"
                    : "bg-gh-bg text-gh-muted border-gh-border"
                }`}
              >
                {flagEnabled ? "ON" : "OFF"}
              </span>
            </div>
            <div className="p-3.5 flex items-center justify-between gap-3">
              <div className="text-xs">
                <div className="font-mono text-sm text-gh-text font-semibold">flags.newCheckout</div>
                <div className="text-gh-muted mt-0.5">
                  Teste ligar/desligar o rollback em produção.
                </div>
              </div>
              <button
                type="button"
                onClick={handleToggleFlag}
                className={`gh-btn font-mono shrink-0 ${flagEnabled ? "gh-btn-primary" : ""}`}
              >
                {flagEnabled ? (
                  <>
                    <CheckIcon /> Flag ON
                  </>
                ) : (
                  "Ligar flag"
                )}
              </button>
            </div>
          </div>

          <div className="flex-1 gh-box-subtle p-4 flex flex-col justify-between text-sm">
            <div className="space-y-2">
              <div className="font-semibold text-gh-text">
                {step === 0
                  ? "Bom aliado, mas não resolve tudo sozinho"
                  : step < 3
                    ? "Ponto forte: PRs pequenos e entrega contínua"
                    : "Onde dói: retrabalho em código já mergeado"}
              </div>
              <p className="text-gh-muted leading-snug">
                {step === 0
                  ? "Trunk-based com feature flags integra peças pequenas direto na main. Avance 1 → 2 → 3 ou pressione ↓ para ver o limite."
                  : step < 3
                    ? "As camadas entraram na main com rollback em um clique. O custo aparece quando a última camada muda o contrato anterior."
                    : "Com #1 e #2 já em produção, mudar o contrato exige novas migrations, PRs corretivos e limpeza de flags."}
              </p>
            </div>

            <div className="mt-3 rounded-md bg-gh-green/10 border border-gh-green/40 p-2.5 text-xs text-gh-text flex items-start gap-2">
              <InfoIcon size={14} className="text-gh-green shrink-0 mt-0.5" />
              <span>
                <strong className="text-gh-green">Combinação prática:</strong> use{" "}
                <strong>Stacked PRs</strong> para validar o desenho ponta a ponta e{" "}
                <strong>feature flags</strong> para controlar o rollout.
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs font-mono text-gh-muted">
        <span>{props.previousLabel}</span>
        <span className="text-gh-blue">{props.nextLabel}</span>
      </div>

      <aside className="notes">
        <p>
          Feature flags e trunk-based development são excelentes para rollout progressivo e
          rollback rápido, mas quando o contrato entre banco, API e UI ainda está mudando, mergear
          as primeiras camadas cedo demais gera migrations e refatorações extras. Na prática,
          Stacked PRs e feature flags se complementam: a stack ajuda a validar o desenho antes do
          merge, e a flag controla a exposição em produção depois.
        </p>
      </aside>
    </Slide>
  );
}
