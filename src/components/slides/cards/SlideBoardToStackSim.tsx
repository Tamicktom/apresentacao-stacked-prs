//* Libraries imports
import type { MouseEvent } from "react";
import { Slide } from "@revealjs/react";

//* Components imports
import { MainBar, PrPile } from "./PrPile";

//* Hooks imports
import { useFragmentSteps } from "../../../hooks/useFragmentSteps";

//* Data imports
import { DELIVERY_CARDS, ORDER_CARD, PARENT_CARD, PAYMENT_CARD } from "../../../data/cards";

type BoardStep = 0 | 1 | 2 | 3 | 4;

type CardStatus = "todo" | "review" | "done";

const STATUS: Record<CardStatus, { label: string; dotClassName: string }> = {
  todo: { label: "Todo", dotClassName: "border-gh-muted" },
  review: { label: "In Review", dotClassName: "border-gh-green bg-gh-green" },
  done: { label: "Done", dotClassName: "border-gh-purple bg-gh-purple" },
};

const ACTIONS: readonly { step: BoardStep; label: string; className: string }[] = [
  { step: 1, label: "1. Marcar dependências", className: "gh-btn-attention" },
  { step: 2, label: "2. Empilhar CHK-110", className: "gh-btn-primary" },
  { step: 3, label: "3. Mergear a stack", className: "gh-btn-purple" },
  { step: 4, label: "4. Empilhar CHK-120", className: "gh-btn-primary" },
];

const EXPLANATIONS: Record<BoardStep, { title: string; body: string }> = {
  0: {
    title: "O board mostra escopo",
    body: "A árvore diz o que faz parte do quê. Ainda não diz em que ordem abrir os PRs.",
  },
  1: {
    title: "“Bloqueado por” mostra a ordem",
    body: "API precisa do DB, e a UI precisa da API. Essa corrente é a stack.",
  },
  2: {
    title: "Card filho vira stack, card neto vira PR",
    body: "CHK-110 não ganha branch própria: é só o nome da pilha. O card pai também não.",
  },
  3: {
    title: "A entrega chega à main, sem esperar o pai",
    body: "CHK-110 está pronto e integrado. CHK-100 segue aberto, só acompanhando.",
  },
  4: {
    title: "A segunda stack nasce da main",
    body: "CHK-120 dependia de CHK-110, que já entrou. São duas stacks de 3, não uma de 6.",
  },
};

function getStatus(cardId: string, step: BoardStep): CardStatus {
  if (cardId === ORDER_CARD.id) {
    return step >= 3 ? "done" : step === 2 ? "review" : "todo";
  }
  return step === 4 ? "review" : "todo";
}

function StatusDot(props: { status: CardStatus }) {
  return (
    <span
      className={`w-3 h-3 rounded-full border-2 shrink-0 ${STATUS[props.status].dotClassName}`}
    />
  );
}

function BlockedBy(props: { id: string }) {
  return (
    <span className="anim-pop gh-pill bg-gh-yellow/15 text-gh-yellow border border-gh-yellow/40 whitespace-nowrap">
      bloqueado por {props.id}
    </span>
  );
}

export function SlideBoardToStackSim() {
  const { step, goToStep, reset, fragmentContainerRef, fragmentIndices } =
    useFragmentSteps<BoardStep>(4);

  function handleStep(next: BoardStep, event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    goToStep(next);
  }

  function handleReset(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    reset();
  }

  const explanation = EXPLANATIONS[step];

  return (
    <Slide data-prevent-swipe="">
      <span ref={fragmentContainerRef} aria-hidden="true" className="sr-only pointer-events-none">
        {fragmentIndices.map((index) => (
          <span key={index} className="fragment" data-fragment-index={index} />
        ))}
      </span>

      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-gh-green">
            Cards e stacks • Simulador
          </span>
          <h2 className="text-2xl font-bold text-gh-text">Simulador: do board à stack</h2>
        </div>

        <div className="flex items-center gap-2">
          {ACTIONS.map((action) => (
            <button
              key={action.step}
              type="button"
              disabled={step !== action.step - 1}
              onClick={(event) => handleStep(action.step, event)}
              className={`gh-btn ${action.className}`}
            >
              {action.label}
            </button>
          ))}
          <button type="button" onClick={handleReset} className="gh-btn">
            ↺ Resetar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 h-[400px]">
        <div className="gh-box flex flex-col overflow-hidden">
          <div className="gh-box-header flex items-center justify-between">
            <span className="text-sm font-semibold text-gh-text">Board</span>
            <span className="text-xs font-mono text-gh-muted">pai → filho → neto</span>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-2.5 px-4 text-sm">
            <div className="flex items-center gap-2.5">
              <StatusDot status={step >= 2 ? "review" : "todo"} />
              <span className="font-mono text-xs text-gh-muted">{PARENT_CARD.id}</span>
              <span className="font-semibold text-gh-text">{PARENT_CARD.title}</span>
              <span className="ml-auto text-xs text-gh-muted">
                {step >= 3 ? "1 de 2 entregas prontas" : "sem branch"}
              </span>
            </div>

            {DELIVERY_CARDS.map((card) => {
              const status = getStatus(card.id, step);
              return (
                <div key={card.id} className="ml-1.5 pl-4 border-l border-gh-border">
                  <div className="flex items-center gap-2.5 h-7">
                    <StatusDot status={status} />
                    <span className="font-mono text-xs text-gh-muted">{card.id}</span>
                    <span className="font-semibold text-gh-text">{card.title}</span>
                    <span className="ml-auto flex items-center gap-2">
                      {card.blockedBy && step >= 1 && step < 3 ? (
                        <BlockedBy id={card.blockedBy} />
                      ) : null}
                      {status !== "todo" ? (
                        <span className="text-xs text-gh-muted">{STATUS[status].label}</span>
                      ) : null}
                    </span>
                  </div>

                  <div className="ml-1.5 pl-4 border-l border-gh-border">
                    {card.tasks.map((task) => (
                      <div key={task.id} className="flex items-center gap-2.5 h-8">
                        <StatusDot status={status} />
                        <span className="font-mono text-xs text-gh-muted">{task.id}</span>
                        <span className="text-gh-text">{task.title}</span>
                        <span className="ml-auto flex items-center gap-2">
                          {task.blockedBy && step >= 1 && status !== "done" ? (
                            <BlockedBy id={task.blockedBy} />
                          ) : null}
                          {status !== "todo" ? (
                            <span className="text-xs font-mono text-gh-blue">#{task.pr.number}</span>
                          ) : null}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="gh-box flex flex-col overflow-hidden">
          <div className="gh-box-header flex items-center justify-between">
            <span className="text-sm font-semibold text-gh-text">Pull requests</span>
            <span className="text-xs font-mono text-gh-muted">de baixo para cima</span>
          </div>

          <div className="flex-1 flex flex-col justify-end gap-2 p-4">
            {step < 2 ? (
              <div className="flex-1 flex items-center justify-center text-sm text-gh-muted">
                Nenhum PR aberto ainda
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 items-end">
                <PrPile tasks={ORDER_CARD.tasks} merged={step >= 3} />
                {step === 4 ? <PrPile tasks={PAYMENT_CARD.tasks} /> : null}
              </div>
            )}
            <MainBar label={step >= 3 ? "+820 -20 integrados" : undefined} />
          </div>
        </div>
      </div>

      <div className="mt-3 gh-box-subtle px-4 py-3">
        <div className="text-sm font-semibold text-gh-text">{explanation.title}</div>
        <p className="text-sm text-gh-muted mt-0.5">{explanation.body}</p>
      </div>

      <div className="mt-3 text-xs font-mono text-gh-muted">
        <span>↑ Card é árvore, stack é linha</span>
        <span className="text-gh-blue ml-6">↓ Empilhar ou abrir em paralelo?</span>
      </div>

      <aside className="notes">
        <p>
          É a mesma feature de 6 PRs do começo da apresentação, agora vista pelo board. Primeiro
          marcamos quem bloqueia quem; só depois decidimos a base de cada PR.
        </p>
        <p>
          Repare que a árvore não define a pilha sozinha: CHK-110 e CHK-120 são irmãos, mas o
          segundo depende do primeiro. Como a primeira stack já entrou na main, a segunda começa
          dela, e nenhuma pilha passa de 3 PRs. Se não desse para esperar, dava para empilhar a
          segunda sobre a primeira, pagando o custo de uma pilha mais alta.
        </p>
      </aside>
    </Slide>
  );
}
