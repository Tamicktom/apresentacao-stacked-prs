//* Libraries imports
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { Slide } from "@revealjs/react";

//* Components imports
import { AlertIcon, CommentIcon, PrOpenIcon, StopIcon } from "../../icons/Octicons";

//* Hooks imports
import { useFragmentSteps } from "../../../hooks/useFragmentSteps";

//* Types imports
import type { AlternativeSimProps } from "./types";

type PatchStep = 0 | 1 | 2;
type ViewMode = "commits" | "files";

type CommitItem = {
  index: string;
  oldHash: string;
  newHash: string;
  title: string;
  files: string;
  colorClass: string;
};

const COMMITS: readonly CommitItem[] = [
  {
    index: "1/3",
    oldHash: "a1b2c3",
    newHash: "a9f012",
    title: "feat(db): add orders table migration",
    files: "2 arquivos (+140 -0)",
    colorClass: "text-gh-green",
  },
  {
    index: "2/3",
    oldHash: "d4e5f6",
    newHash: "e8c321",
    title: "feat(api): create POST /orders handler",
    files: "8 arquivos (+670 -36)",
    colorClass: "text-gh-blue",
  },
  {
    index: "3/3",
    oldHash: "g7h8i9",
    newHash: "f1d990",
    title: "feat(ui): add CheckoutForm component",
    files: "18 arquivos (+1.170 -48)",
    colorClass: "text-gh-purple",
  },
];

export function SlidePatchSeriesSim(props: AlternativeSimProps) {
  const { step, goToStep, reset, fragmentContainerRef, fragmentIndices } =
    useFragmentSteps<PatchStep>(2);
  const [viewMode, setViewMode] = useState<ViewMode>("commits");
  const [triedPartialMerge, setTriedPartialMerge] = useState(false);

  useEffect(() => {
    setTriedPartialMerge(false);
  }, [step]);

  function handleStep(next: PatchStep, event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    if (next === step + 1) {
      goToStep(next);
      setTriedPartialMerge(false);
    }
  }

  function handleViewMode(mode: ViewMode, event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    setViewMode(mode);
  }

  function handleTryPartialMerge(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    setTriedPartialMerge(true);
  }

  function handleReset(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    setViewMode("commits");
    setTriedPartialMerge(false);
    reset();
  }

  const isRewritten = step >= 2;

  return (
    <Slide data-prevent-swipe="">
      <span ref={fragmentContainerRef} aria-hidden="true" className="sr-only pointer-events-none">
        {fragmentIndices.map((index) => (
          <span key={index} className="fragment" data-fragment-index={index} />
        ))}
      </span>

      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-gh-blue">
            {props.eyebrow}
          </span>
          <h2 className="text-2xl font-bold text-gh-text">
            Simulador: patch series (&quot;revisa commit a commit&quot;)
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={step >= 1}
            onClick={(event) => handleStep(1, event)}
            className="gh-btn gh-btn-attention"
          >
            1. Comentar commit 1
          </button>
          <button
            type="button"
            disabled={step !== 1}
            onClick={(event) => handleStep(2, event)}
            className="gh-btn gh-btn-purple"
          >
            2. rebase -i / fixup
          </button>
          <button
            type="button"
            onClick={handleTryPartialMerge}
            className="gh-btn gh-btn-danger"
          >
            3. Mergear só DB
          </button>
          <button type="button" onClick={handleReset} className="gh-btn">
            ↺ Resetar
          </button>
        </div>
      </div>

      {/* Mock compacto de PR único no GitHub */}
      <div className="gh-box overflow-hidden h-[455px] flex flex-col">
        <div className="p-3.5 border-b border-gh-border bg-gh-bg">
          <div className="flex items-center justify-between gap-4 mb-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="gh-state-open shrink-0">
                <PrOpenIcon />
                Open
              </span>
              <h3 className="text-base font-semibold text-gh-text truncate">
                feat: fluxo completo de checkout (revisar commit a commit)
              </h3>
              <span className="text-base text-gh-muted font-normal shrink-0">#200</span>
            </div>

            <div className="gh-segmented shrink-0">
              <button
                type="button"
                onClick={(event) => handleViewMode("commits", event)}
                className={`gh-segmented-btn font-mono ${viewMode === "commits" ? "active" : ""}`}
              >
                Commits (3)
              </button>
              <button
                type="button"
                onClick={(event) => handleViewMode("files", event)}
                className={`gh-segmented-btn font-mono ${viewMode === "files" ? "active-danger" : ""}`}
              >
                Files changed (28)
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-gh-muted">
            <div className="flex items-center gap-1.5 font-mono">
              <span className="gh-branch-ref">feat/checkout-all</span>
              <span>→</span>
              <span className="gh-branch-ref">main</span>
              {isRewritten ? (
                <span className="ml-2 gh-pill bg-gh-yellow/15 text-gh-yellow border border-gh-yellow/50">
                  force-pushed • 3 hashes reescritos
                </span>
              ) : null}
            </div>
            <div className="flex items-center gap-2 font-mono">
              <span className="text-xs text-gh-muted">cenário ilustrativo</span>
              <span className="text-gh-border">•</span>
              <span>
                <span className="text-gh-green font-semibold">+1.980</span>{" "}
                <span className="text-gh-red font-semibold">-84</span>
              </span>
            </div>
          </div>
        </div>

        {/* Banner de bloqueio de merge parcial */}
        {triedPartialMerge ? (
          <div className="px-4 py-2.5 bg-gh-red/15 border-b border-gh-red/40 text-sm text-gh-text flex items-center gap-2.5 anim-pop">
            <StopIcon size={15} className="text-gh-red shrink-0" />
            <span>
              <strong>Bloqueado no modelo 1 branch = 1 PR:</strong> mesmo com o commit 1 (DB)
              aprovado, o GitHub não mergeia só a camada 1 sem levar API e UI.
            </span>
          </div>
        ) : null}

        {/* Corpo dividido: Lista de commits ou diff misturado + Comentário de review */}
        <div className="flex-1 grid grid-cols-12 gap-4 p-4 overflow-hidden">
          <div className="col-span-7 flex flex-col gap-2.5 overflow-y-auto gh-scroll pr-1">
            {viewMode === "commits" ? (
              COMMITS.map((commit, idx) => (
                <div
                  key={commit.index}
                  className={`rounded-md border p-3 transition-colors ${
                    isRewritten
                      ? "bg-gh-yellow/5 border-gh-yellow/40"
                      : "bg-gh-card border-gh-border"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`font-mono text-xs font-semibold ${commit.colorClass}`}>
                        [{commit.index}]
                      </span>
                      <span className="text-sm font-semibold text-gh-text truncate">
                        {commit.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-xs shrink-0">
                      {isRewritten ? (
                        <>
                          <span className="line-through text-gh-muted">{commit.oldHash}</span>
                          <span className="text-gh-yellow">→</span>
                          <span className="text-gh-yellow font-semibold">{commit.newHash}</span>
                        </>
                      ) : (
                        <span className="text-gh-muted">{commit.oldHash}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono text-gh-muted">
                    <span>{commit.files}</span>
                    {idx === 0 && step >= 1 ? (
                      <span
                        className={`inline-flex items-center gap-1.5 ${
                          isRewritten ? "text-gh-yellow font-semibold" : "text-gh-blue font-semibold"
                        }`}
                      >
                        {isRewritten ? (
                          <>
                            <AlertIcon size={12} /> 1 thread Outdated
                          </>
                        ) : (
                          <>
                            <CommentIcon size={12} /> 1 comentário aberto
                          </>
                        )}
                      </span>
                    ) : (
                      <span>{isRewritten ? "re-criado no rebase -i" : "aguardando revisão"}</span>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-md border border-gh-red/40 bg-gh-red/5 p-3.5 space-y-2 anim-pop">
                <div className="text-sm font-semibold text-gh-red flex items-center gap-2">
                  <AlertIcon size={14} className="shrink-0" />
                  <span>Visão padrão (&quot;Files changed&quot;): tudo misturado</span>
                </div>
                <p className="text-sm text-gh-muted leading-snug">
                  O revisor cai na aba unificada com os 28 arquivos de DB + API + UI (+1.980 linhas) e
                  precisa filtrar commit por commit manualmente.
                </p>
                <div className="space-y-1 font-mono text-xs text-gh-text pt-1">
                  <div>• db/migrations/004_create_orders.sql (+85)</div>
                  <div>• src/models/order.model.ts (+55)</div>
                  <div>• src/routes/orders.controller.ts (+168 -4)</div>
                  <div>• src/services/orders.service.ts (+132 -8)</div>
                  <div>• src/components/CheckoutForm.tsx (+318 -6)</div>
                  <div>• src/hooks/useCreateOrder.ts (+62 -2)</div>
                  <div className="text-gh-muted">… e mais 22 arquivos</div>
                </div>
              </div>
            )}
          </div>

          {/* Coluna Direita: Thread de Review + Explicação */}
          <div className="col-span-5 flex flex-col gap-3">
            <div className="gh-box-subtle overflow-hidden">
              <div className="gh-box-header flex items-center justify-between text-xs">
                <span className="text-sm font-semibold text-gh-text">Thread de review • commit 1</span>
                {step === 0 ? (
                  <span className="text-xs font-mono text-gh-muted">Sem comentários</span>
                ) : isRewritten ? (
                  <span className="gh-pill bg-gh-yellow/15 text-gh-yellow border border-gh-yellow/50 font-mono">
                    Outdated
                  </span>
                ) : (
                  <span className="gh-pill bg-gh-blue/15 text-gh-blue border border-gh-blue/40 font-mono">
                    Ativo
                  </span>
                )}
              </div>

              <div className="p-3 text-sm">
                {step === 0 ? (
                  <p className="text-gh-muted leading-snug">
                    Clique em <strong className="text-gh-text">1. Comentar commit 1</strong> ou
                    pressione <kbd className="font-mono text-xs text-gh-text">↓</kbd> para simular
                    um ajuste no meio da pilha.
                  </p>
                ) : (
                  <div className="space-y-2 anim-pop">
                    <div className="font-mono text-xs text-gh-muted">
                      @reviewer em <span className="text-gh-text">004_create_orders.sql</span> (commit{" "}
                      <span className={isRewritten ? "line-through text-gh-red" : "text-gh-blue"}>
                        a1b2c3
                      </span>
                      )
                    </div>
                    <p className="text-gh-text bg-gh-bg border border-gh-border rounded-md p-2.5 text-xs">
                      &quot;Faltou adicionar um índice em <code>user_id</code> nessa migration.&quot;
                    </p>
                    {isRewritten ? (
                      <p className="text-xs text-gh-yellow leading-snug">
                        Após <code className="font-mono">git rebase -i</code> +{" "}
                        <code className="font-mono">push --force</code>, os 3 hashes mudaram e a
                        thread ficou <strong>Outdated</strong>.
                      </p>
                    ) : null}
                  </div>
                )}
              </div>
            </div>

            <div className="flex-1 bg-gh-card border border-gh-border rounded-md p-3.5 flex flex-col justify-between text-sm">
              <div>
                <div className="font-semibold text-gh-text mb-1">Por que funciona fora do GitHub?</div>
                <p className="text-gh-muted leading-snug">
                  <strong className="text-gh-blue">Phabricator</strong> e{" "}
                  <strong className="text-gh-blue">Gerrit</strong> rastreiam cada commit com ID
                  estável. No GitHub, a unidade de review e merge é a{" "}
                  <strong className="text-gh-text">branch</strong>.
                </p>
              </div>
              <div className="text-xs font-mono text-gh-blue pt-2 border-t border-gh-border">
                Alterne entre &quot;Commits (3)&quot; e &quot;Files changed (28)&quot; acima.
              </div>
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
          Simulador de patch series no GitHub: avance os passos 1 e 2 para mostrar como um rebase
          interativo no commit 1 reescreve todos os hashes e marca threads de review como Outdated.
          Alterne para &ldquo;Files changed (28)&rdquo; para mostrar o diff unificado e clique em
          &ldquo;3. Mergear só DB&rdquo; para evidenciar que o GitHub não permite merge parcial por
          commit dentro de uma única branch.
        </p>
      </aside>
    </Slide>
  );
}
