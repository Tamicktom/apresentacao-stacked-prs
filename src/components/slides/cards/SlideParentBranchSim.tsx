//* Libraries imports
import type { MouseEvent } from "react";
import { Slide } from "@revealjs/react";

//* Hooks imports
import { useFragmentSteps } from "../../../hooks/useFragmentSteps";

//* Data imports
import { DELIVERY_CARDS, PARENT_CARD, type DeliveryCard } from "../../../data/cards";

type ParentStep = 0 | 1 | 2 | 3;

const ACTIONS: readonly { step: ParentStep; label: string; className: string }[] = [
  { step: 1, label: "1. Concluir CHK-110", className: "gh-btn-primary" },
  { step: 2, label: "2. Concluir CHK-120", className: "gh-btn-primary" },
  { step: 3, label: "3. Fechar o card pai", className: "gh-btn-purple" },
];

const EXPLANATIONS: Record<ParentStep, { title: string; body: string }> = {
  0: {
    title: "Mesmos cards, mesmos 6 PRs",
    body: "A única diferença é para onde eles vão: para a branch do card pai ou para a main.",
  },
  1: {
    title: "Primeira entrega pronta",
    body: "Os dois lados revisaram 3 PRs pequenos. Só o lado direito integrou alguma coisa.",
  },
  2: {
    title: "Tudo revisado",
    body: "À esquerda, a feature inteira ainda está fora da main, e o drift continua crescendo.",
  },
  3: {
    title: "O card pai como branch é a epic branch de novo",
    body: "Vale só quando nada pode chegar à main antes do fim e uma feature flag não resolve.",
  },
};

function formatLines(lines: number) {
  return lines.toLocaleString("pt-BR");
}

function sumLines(cards: readonly DeliveryCard[]) {
  const prs = cards.flatMap((card) => card.tasks.map((task) => task.pr));
  return {
    added: prs.reduce((total, pr) => total + pr.added, 0),
    removed: prs.reduce((total, pr) => total + pr.removed, 0),
  };
}

const TOTAL = sumLines(DELIVERY_CARDS);

function Lane(props: {
  name: string;
  cards: readonly DeliveryCard[];
  emptyLabel: string;
  accentClassName: string;
}) {
  return (
    <div className="bg-gh-card border border-gh-border rounded-md p-3">
      <span className="font-mono text-sm font-semibold text-gh-text">{props.name}</span>
      <div className="grid grid-cols-2 gap-2 mt-2 h-[52px]">
        {props.cards.length === 0 ? (
          <div className="col-span-2 flex items-center justify-center border border-dashed border-gh-border rounded-md text-sm text-gh-muted">
            {props.emptyLabel}
          </div>
        ) : (
          props.cards.map((card) => (
            <div
              key={card.id}
              className={`anim-pop border rounded-md px-3 flex flex-col justify-center ${props.accentClassName}`}
            >
              <span className="text-sm font-semibold text-gh-text truncate">{card.title}</span>
              <span className="text-xs font-mono text-gh-muted">
                PRs #{card.tasks[0].pr.number} a #{card.tasks[card.tasks.length - 1].pr.number}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

function IntegrationMeter(props: { added: number; barClassName: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="text-gh-muted">Linhas na main</span>
        <span className="font-mono text-gh-text">
          {formatLines(props.added)} de {formatLines(TOTAL.added)}
        </span>
      </div>
      <div className="mt-1.5 h-2 bg-gh-btnBg rounded-full overflow-hidden">
        <div
          className={`h-full transition-[width] duration-300 ${props.barClassName}`}
          style={{ width: `${(props.added / TOTAL.added) * 100}%` }}
        />
      </div>
    </div>
  );
}

export function SlideParentBranchSim() {
  const { step, goToStep, reset, fragmentContainerRef, fragmentIndices } =
    useFragmentSteps<ParentStep>(3);

  function handleStep(next: ParentStep, event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    goToStep(next);
  }

  function handleReset(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    reset();
  }

  const finished = DELIVERY_CARDS.slice(0, step);
  const integrated = sumLines(finished);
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
          <h2 className="text-2xl font-bold text-gh-text">
            Simulador: e se o card pai virasse uma branch?
          </h2>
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

      <div className="grid grid-cols-2 gap-4">
        <div className="gh-box overflow-hidden">
          <div className="gh-box-header text-sm font-semibold text-gh-text">
            {PARENT_CARD.id} é uma branch
          </div>
          <div className="p-4 space-y-3">
            <Lane
              name="feat/checkout (card pai)"
              cards={finished}
              emptyLabel="Aguardando as entregas"
              accentClassName="border-gh-yellow/50 bg-gh-yellow/10"
            />
            <Lane
              name="main"
              cards={[]}
              emptyLabel="Nada da feature até o merge final"
              accentClassName=""
            />
            <IntegrationMeter added={0} barClassName="bg-gh-yellow" />
            <div
              className={`rounded-md border px-3 py-2.5 text-sm h-[64px] flex flex-col justify-center ${
                step === 3
                  ? "border-gh-red/50 bg-gh-red/10 text-gh-text"
                  : "border-gh-border text-gh-muted"
              }`}
            >
              {step === 3 ? (
                <>
                  <span className="font-semibold">Falta um PR: feat/checkout → main</span>
                  <span className="font-mono text-xs text-gh-red">
                    +{formatLines(TOTAL.added)} -{TOTAL.removed} em 28 arquivos
                  </span>
                </>
              ) : (
                "Para fechar o card pai: um merge grande no final"
              )}
            </div>
          </div>
        </div>

        <div className="gh-box overflow-hidden">
          <div className="gh-box-header text-sm font-semibold text-gh-text">
            {PARENT_CARD.id} é só um card
          </div>
          <div className="p-4 space-y-3">
            <div className="bg-gh-card border border-gh-border rounded-md p-3">
              <span className="font-mono text-sm font-semibold text-gh-text">
                {PARENT_CARD.id} (no board)
              </span>
              <div className="mt-2 h-[52px] flex items-center justify-between text-sm">
                <span className="text-gh-muted">Entregas concluídas</span>
                <span className="font-mono text-gh-text">{finished.length} de 2</span>
              </div>
            </div>
            <Lane
              name="main"
              cards={finished}
              emptyLabel="Aguardando as entregas"
              accentClassName="border-gh-green/50 bg-gh-green/10"
            />
            <IntegrationMeter added={integrated.added} barClassName="bg-gh-green" />
            <div
              className={`rounded-md border px-3 py-2.5 text-sm h-[64px] flex flex-col justify-center ${
                step === 3
                  ? "border-gh-green/50 bg-gh-green/10 text-gh-text"
                  : "border-gh-border text-gh-muted"
              }`}
            >
              {step === 3 ? (
                <>
                  <span className="font-semibold">Nada para mergear</span>
                  <span className="text-xs text-gh-muted">
                    Feche o card e ligue a feature flag, se houver uma
                  </span>
                </>
              ) : (
                "Para fechar o card pai: concluir os filhos"
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 gh-box-subtle px-4 py-3">
        <div className="text-sm font-semibold text-gh-text">{explanation.title}</div>
        <p className="text-sm text-gh-muted mt-0.5">{explanation.body}</p>
      </div>

      <div className="mt-3 text-xs font-mono text-gh-muted">
        <span>↑ Empilhar ou abrir em paralelo?</span>
        <span className="text-gh-blue ml-6">→ Custos e quando não usar</span>
      </div>

      <aside className="notes">
        <p>
          É a dúvida mais comum de quem organiza o trabalho em cards: criar uma branch para o card
          pai e apontar todos os filhos para ela. Funciona, mas é a epic branch que vimos no começo:
          os PRs são pequenos e a integração continua grande.
        </p>
        <p>
          À direita, cada PR entra na main pronto para conviver com a feature incompleta, em geral
          atrás de uma feature flag. Se isso for impossível, como em uma migração que só funciona
          completa, a branch do pai é uma exceção válida, e dá até para empilhar em cima dela.
        </p>
      </aside>
    </Slide>
  );
}
