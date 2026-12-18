//* Libraries imports
import { useState } from "react";
import type { MouseEvent } from "react";
import { Slide } from "@revealjs/react";

//* Components imports
import { MainBar, PrPile } from "./PrPile";

//* Data imports
import { ORDER_CARD, type TaskCard } from "../../../data/cards";

const [DB_TASK, API_TASK, UI_TASK] = ORDER_CARD.tasks;

type Scenario = {
  readonly title: string;
  readonly body: string;
  readonly rebased: string;
};

function getScenario(apiNeedsDb: boolean, uiNeedsApi: boolean): Scenario {
  if (apiNeedsDb && uiNeedsApi) {
    return {
      title: "Uma stack de 3",
      body: "Cada PR só funciona em cima do anterior. Empilhar evita esperar cada merge.",
      rebased: "#2 e #3",
    };
  }
  if (apiNeedsDb) {
    return {
      title: "Uma stack de 2 e um PR paralelo",
      body: "A UI segue o contrato combinado e não espera ninguém. Ela vai direto para a main.",
      rebased: "#2",
    };
  }
  if (uiNeedsApi) {
    return {
      title: "Um PR paralelo e uma stack de 2",
      body: "O DB anda sozinho. A pilha começa na API, que é a base da UI.",
      rebased: "nenhum",
    };
  }
  return {
    title: "Três PRs paralelos, sem stack",
    body: "São cards irmãos, mas independentes. Empilhar só criaria rebase e espera.",
    rebased: "nenhum",
  };
}

function buildPiles(apiNeedsDb: boolean, uiNeedsApi: boolean): readonly (readonly TaskCard[])[] {
  const piles: TaskCard[][] = [[DB_TASK]];
  for (const { task, stacked } of [
    { task: API_TASK, stacked: apiNeedsDb },
    { task: UI_TASK, stacked: uiNeedsApi },
  ]) {
    if (stacked) {
      piles[piles.length - 1].push(task);
    } else {
      piles.push([task]);
    }
  }
  return piles;
}

type DependencyToggleProps = {
  question: string;
  yesReason: string;
  noReason: string;
  value: boolean;
  onChange: (value: boolean) => void;
};

function DependencyToggle(props: DependencyToggleProps) {
  function handleClick(value: boolean, event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    props.onChange(value);
  }

  return (
    <div className="gh-box-subtle p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-gh-text">{props.question}</span>
        <div className="gh-segmented shrink-0" role="group" aria-label={props.question}>
          <button
            type="button"
            aria-pressed={props.value}
            onClick={(event) => handleClick(true, event)}
            className={`gh-segmented-btn ${props.value ? "active" : ""}`}
          >
            Sim
          </button>
          <button
            type="button"
            aria-pressed={!props.value}
            onClick={(event) => handleClick(false, event)}
            className={`gh-segmented-btn ${props.value ? "" : "active"}`}
          >
            Não
          </button>
        </div>
      </div>
      <p className="text-sm text-gh-muted mt-2 leading-snug">
        {props.value ? props.yesReason : props.noReason}
      </p>
    </div>
  );
}

export function SlideCardDependencySim() {
  const [apiNeedsDb, setApiNeedsDb] = useState(true);
  const [uiNeedsApi, setUiNeedsApi] = useState(true);

  const piles = buildPiles(apiNeedsDb, uiNeedsApi);
  const scenario = getScenario(apiNeedsDb, uiNeedsApi);

  function handleReset(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    setApiNeedsDb(true);
    setUiNeedsApi(true);
  }

  return (
    <Slide data-prevent-swipe="">
      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-gh-green">
            Cards e stacks • Simulador
          </span>
          <h2 className="text-2xl font-bold text-gh-text">
            Simulador: empilhar ou abrir em paralelo?
          </h2>
        </div>
        <button type="button" onClick={handleReset} className="gh-btn">
          ↺ Resetar
        </button>
      </div>

      <div className="grid grid-cols-12 gap-4 h-[440px]">
        <div className="col-span-5 flex flex-col gap-3">
          <DependencyToggle
            question="A API precisa do DB para funcionar?"
            yesReason="Ela lê e grava na tabela nova, que só existe no PR #1."
            noReason="Ela começa com um repositório em memória, e o banco entra depois."
            value={apiNeedsDb}
            onChange={setApiNeedsDb}
          />
          <DependencyToggle
            question="A UI precisa da API para funcionar?"
            yesReason="O formulário chama o endpoint que só existe no PR #2."
            noReason="O contrato já foi combinado, e a tela usa um mock atrás de uma flag."
            value={uiNeedsApi}
            onChange={setUiNeedsApi}
          />

          <div className="flex-1 gh-box p-4 flex flex-col justify-between">
            <div>
              <div className="text-base font-semibold text-gh-green">{scenario.title}</div>
              <p className="text-sm text-gh-muted mt-1 leading-snug">{scenario.body}</p>
            </div>
            <dl className="border-t border-gh-border pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-gh-muted">PRs que já apontam para a main</dt>
                <dd className="font-mono text-gh-text">{piles.length} de 3</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gh-muted">Se o PR #1 mudar, refaz rebase</dt>
                <dd className="font-mono text-gh-text">{scenario.rebased}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="col-span-7 gh-box flex flex-col overflow-hidden">
          <div className="gh-box-header flex items-center justify-between">
            <span className="text-sm font-semibold text-gh-text">
              {ORDER_CARD.id} {ORDER_CARD.title}
            </span>
            <span className="text-xs font-mono text-gh-muted">mesmos 3 cards netos</span>
          </div>
          <div className="flex-1 flex flex-col justify-end gap-2 p-4">
            <div className="grid grid-cols-3 gap-3 items-end">
              {piles.map((pile) => (
                <PrPile key={pile[0].id} tasks={pile} />
              ))}
            </div>
            <MainBar />
          </div>
        </div>
      </div>

      <div className="mt-3 text-xs font-mono text-gh-muted">
        <span>↑ Do board à stack</span>
        <span className="text-gh-blue ml-6">↓ E se o card pai virasse uma branch?</span>
      </div>

      <aside className="notes">
        <p>
          Os cards são sempre os mesmos. O que muda é a resposta para &ldquo;isso precisa daquilo
          para funcionar?&rdquo;. Este simulador é no mouse: as setas saem do slide.
        </p>
        <p>
          Comece com tudo em Sim. Troque a UI para Não: o PR #3 sai da pilha e aponta para a main.
          Depois troque a API também: três PRs paralelos e nenhuma stack. Ser irmão no board não é
          motivo para empilhar.
        </p>
      </aside>
    </Slide>
  );
}
