//* Libraries imports
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { Slide } from "@revealjs/react";

//* Components imports
import { LockIcon, PrMergedIcon, PrOpenIcon, StopIcon } from "../../icons/Octicons";

//* Hooks imports
import { useFragmentSteps } from "../../../hooks/useFragmentSteps";

//* Types imports
import type { AlternativeSimProps } from "./types";

type SeqStep = 0 | 1 | 2 | 3 | 4;

type TimelineRow = {
  id: number;
  label: string;
  branch: string;
  codeStartPct: number;
  codeWidthPct: number;
  waitStartPct: number;
  waitWidthPct: number;
  visibleAt: SeqStep;
  mergedAt: SeqStep;
  colorClass: string;
};

const TIMELINE_ROWS: readonly TimelineRow[] = [
  {
    id: 1,
    label: "PR #1 • Schema (DB)",
    branch: "feat/db → main",
    codeStartPct: 0,
    codeWidthPct: 8,
    waitStartPct: 8,
    waitWidthPct: 26,
    visibleAt: 1,
    mergedAt: 2,
    colorClass: "bg-gh-green",
  },
  {
    id: 2,
    label: "PR #2 • Endpoint (API)",
    branch: "feat/api → main",
    codeStartPct: 34,
    codeWidthPct: 8,
    waitStartPct: 42,
    waitWidthPct: 26,
    visibleAt: 3,
    mergedAt: 3,
    colorClass: "bg-gh-blue",
  },
  {
    id: 3,
    label: "PR #3 • Frontend (UI)",
    branch: "feat/ui → main",
    codeStartPct: 68,
    codeWidthPct: 8,
    waitStartPct: 76,
    waitWidthPct: 24,
    visibleAt: 4,
    mergedAt: 4,
    colorClass: "bg-gh-purple",
  },
];

const SEQ_METRICS: Record<SeqStep, { codingHours: number; waitingHours: number; leadDays: string }> = {
  0: { codingHours: 0, waitingHours: 0, leadDays: "0 dias" },
  1: { codingHours: 2, waitingHours: 4, leadDays: "0,5 dia" },
  2: { codingHours: 2, waitingHours: 14, leadDays: "1,8 dias" },
  3: { codingHours: 4, waitingHours: 28, leadDays: "3,5 dias" },
  4: { codingHours: 6, waitingHours: 40, leadDays: "5,0 dias" },
};

export function SlideSequentialPRsSim(props: AlternativeSimProps) {
  const { step, goToStep, reset, fragmentContainerRef, fragmentIndices } =
    useFragmentSteps<SeqStep>(4);
  const [triedEarlyWork, setTriedEarlyWork] = useState(false);

  useEffect(() => {
    setTriedEarlyWork(false);
  }, [step]);

  function handleAdvance(next: SeqStep, event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    if (next === step + 1) {
      goToStep(next);
      setTriedEarlyWork(false);
    }
  }

  function handleTryEarly(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    setTriedEarlyWork(true);
  }

  function handleReset(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    setTriedEarlyWork(false);
    reset();
  }

  const metrics = SEQ_METRICS[step];
  const waitRatio =
    metrics.codingHours + metrics.waitingHours > 0
      ? Math.round((metrics.waitingHours / (metrics.codingHours + metrics.waitingHours)) * 100)
      : 0;

  return (
    <Slide data-prevent-swipe="">
      <span ref={fragmentContainerRef} aria-hidden="true" className="sr-only pointer-events-none">
        {fragmentIndices.map((index) => (
          <span key={index} className="fragment" data-fragment-index={index} />
        ))}
      </span>

      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-gh-yellow">
            {props.eyebrow}
          </span>
          <h2 className="text-2xl font-bold text-gh-text">
            Simulador: PRs em série (&quot;esperar o merge&quot;)
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={step >= 1}
            onClick={(event) => handleAdvance(1, event)}
            className="gh-btn gh-btn-primary"
          >
            1. Abrir PR #1
          </button>
          <button
            type="button"
            disabled={step !== 1}
            onClick={(event) => handleAdvance(2, event)}
            className="gh-btn gh-btn-attention"
          >
            2. Esperar merge #1
          </button>
          <button
            type="button"
            disabled={step !== 2}
            onClick={(event) => handleAdvance(3, event)}
            className="gh-btn gh-btn-attention"
          >
            3. PR #2 + espera
          </button>
          <button
            type="button"
            disabled={step !== 3}
            onClick={(event) => handleAdvance(4, event)}
            className="gh-btn gh-btn-purple"
          >
            4. PR #3 + espera
          </button>
          <button type="button" onClick={handleReset} className="gh-btn">
            ↺ Resetar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 h-[455px]">
        {/* Timeline Gantt */}
        <div className="col-span-8 gh-box flex flex-col overflow-hidden">
          <div className="gh-box-header flex items-center justify-between">
            <span className="text-sm font-semibold text-gh-text">
              Linha do tempo da sprint (codando vs. bloqueado)
            </span>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="flex items-center gap-1.5 text-gh-blue">
                <span className="w-2.5 h-2.5 rounded-xs bg-gh-blue inline-block" /> Codando
              </span>
              <span className="flex items-center gap-1.5 text-gh-yellow">
                <span className="w-2.5 h-2.5 rounded-xs bg-gh-yellow/70 inline-block" /> Esperando
                review/merge
              </span>
            </div>
          </div>

          <div className="flex-1 p-4 flex flex-col justify-between">
            {/* Cabeçalho dos dias */}
            <div className="grid grid-cols-5 text-xs font-mono text-gh-muted border-b border-gh-border pb-2">
              <span>Dia 1</span>
              <span>Dia 2</span>
              <span>Dia 3</span>
              <span>Dia 4</span>
              <span>Dia 5</span>
            </div>

            {/* Barras das 3 camadas */}
            <div className="space-y-4 my-3">
              {TIMELINE_ROWS.map((row) => {
                const isVisible = step >= row.visibleAt;
                const isMerged = step >= row.mergedAt;
                const isWaitingOnly = row.id === 1 && step === 1;

                return (
                  <div key={row.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        {isMerged ? (
                          <span className="text-gh-purple">
                            <PrMergedIcon />
                          </span>
                        ) : isVisible ? (
                          <span className="text-gh-green">
                            <PrOpenIcon />
                          </span>
                        ) : (
                          <LockIcon size={13} className="text-gh-muted" />
                        )}
                        <span className="text-sm font-semibold text-gh-text">{row.label}</span>
                        <span className="gh-branch-ref">{row.branch}</span>
                      </div>
                      <span className="text-xs font-mono text-gh-muted">
                        {isMerged
                          ? "Merged na main"
                          : isVisible
                            ? "Em fila de review..."
                            : "Bloqueado pelo PR anterior"}
                      </span>
                    </div>

                    <div className="relative h-8 rounded-md bg-gh-card border border-gh-border overflow-hidden">
                      {isVisible ? (
                        <>
                          <div
                            className={`absolute top-1 bottom-1 rounded-xs ${row.colorClass} anim-pop flex items-center justify-center text-[10px] font-mono font-bold text-gh-canvasInset`}
                            style={{
                              left: `${row.codeStartPct}%`,
                              width: `${row.codeWidthPct}%`,
                            }}
                          >
                            2h
                          </div>
                          <div
                            className="absolute top-1 bottom-1 rounded-xs bg-gh-yellow/25 border border-gh-yellow/60 anim-pop flex items-center justify-center text-[10px] font-mono text-gh-yellow"
                            style={{
                              left: `${row.waitStartPct}%`,
                              width: isWaitingOnly ? "10%" : `${row.waitWidthPct}%`,
                            }}
                          >
                            {isWaitingOnly ? "..." : "aguardando merge"}
                          </div>
                        </>
                      ) : (
                        <div className="h-full flex items-center justify-center text-xs font-mono text-gh-muted/70">
                          aguardando merge anterior para sair da main
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Ação educativa de bloqueio */}
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-gh-border">
              <button
                type="button"
                disabled={step === 0 || step === 4}
                onClick={handleTryEarly}
                className="gh-btn font-mono"
              >
                Tentar adiantar próximo PR
              </button>
              <span className="text-xs font-mono text-gh-muted">
                {step === 4
                  ? "Ilustrativo: 6h codando vs. 40h em fila."
                  : "Cada PR precisa esperar o anterior entrar na main."}
              </span>
            </div>
          </div>
        </div>

        {/* Painel Direito: Métricas e Diagnóstico */}
        <div className="col-span-4 flex flex-col gap-3">
          <div className="gh-box overflow-hidden">
            <div className="gh-box-header flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-gh-text">Fluxo em série</span>
              <span className="text-xs font-mono text-gh-muted">ilustrativo</span>
            </div>
            <div className="p-3 space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between bg-gh-card border border-gh-border rounded-md px-3 py-2">
                <span className="text-gh-muted">Tempo codando</span>
                <span className="text-gh-green font-semibold">{metrics.codingHours}h</span>
              </div>
              <div className="flex items-center justify-between bg-gh-card border border-gh-border rounded-md px-3 py-2">
                <span className="text-gh-muted">Tempo bloqueado</span>
                <span className="text-gh-yellow font-semibold">{metrics.waitingHours}h</span>
              </div>
              <div className="flex items-center justify-between bg-gh-card border border-gh-border rounded-md px-3 py-2">
                <span className="text-gh-muted">Lead time total</span>
                <span className="text-gh-text font-semibold">{metrics.leadDays}</span>
              </div>
              <div className="pt-1">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gh-muted">Fração em espera</span>
                  <span className="text-gh-yellow font-semibold">{waitRatio}%</span>
                </div>
                <div className="w-full h-2 bg-gh-bg rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gh-yellow transition-all duration-300"
                    style={{ width: `${waitRatio}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div
            className={`flex-1 rounded-md border p-4 flex flex-col justify-between text-sm ${
              triedEarlyWork
                ? "bg-gh-yellow/15 border-gh-yellow/50"
                : "bg-gh-card border-gh-border"
            }`}
          >
            {triedEarlyWork ? (
              <div className="anim-pop">
                <div className="font-semibold text-gh-yellow mb-1.5 flex items-center gap-2">
                  <StopIcon size={14} className="shrink-0" />
                  <span>O dilema sem Stacked PRs</span>
                </div>
                <p className="text-gh-text leading-snug">
                  Saindo de <span className="gh-branch-ref">main</span>, o código anterior ainda não
                  existe. Saindo da branch local sem empilhar, o PR mistura os diffs.
                </p>
              </div>
            ) : (
              <div>
                <div className="font-semibold text-gh-text mb-1.5">
                  {step === 4
                    ? "PRs limpos, mas 87% em espera"
                    : "Diagnóstico em tempo real"}
                </div>
                <p className="text-gh-muted leading-snug">
                  {step === 0
                    ? 'Clique em "1. Abrir PR #1" ou pressione ↓ para ver o tempo de espera em série.'
                    : step === 4
                      ? "Mesmo com reviews rápidos (~1 dia), a fila em série transformou 6h de código em 5 dias úteis."
                      : "PRs ficam pequenos, mas quem desenvolve espera entre uma camada e outra."}
                </p>
              </div>
            )}
            <div className="text-xs font-mono text-gh-muted pt-2 border-t border-gh-border/60">
              Com Stacked PRs: as 3 camadas correm em paralelo.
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
          Cenário ilustrativo para mostrar o custo de fila quando cada PR espera o merge do anterior:
          mesmo com implementações curtas (2h por camada) e reviews razoáveis, a espera em série
          estica o lead time para vários dias. O botão &ldquo;Tentar adiantar próximo PR&rdquo;
          mostra por que empilhar no GitHub resolve esse bloqueio.
        </p>
      </aside>
    </Slide>
  );
}
