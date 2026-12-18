//* Libraries imports
import { Slide, Stack } from "@revealjs/react";

//* Components imports
import { SlideHeader } from "../ui/SlideHeader";
import { SlideBoardToStackSim } from "./cards/SlideBoardToStackSim";
import { SlideCardDependencySim } from "./cards/SlideCardDependencySim";
import { SlideParentBranchSim } from "./cards/SlideParentBranchSim";

//* Data imports
import { DELIVERY_CARDS, PARENT_CARD } from "../../data/cards";

const CARD_LEVELS = [
  {
    card: "Card pai",
    git: "Nenhuma branch",
    detail: "Agrupa as entregas e mostra o progresso.",
  },
  {
    card: "Card filho",
    git: "Uma stack",
    detail: "Uma entrega completa. Se for pequena, basta um PR.",
  },
  {
    card: "Card neto",
    git: "Um PR da stack",
    detail: "Pequeno demais para um review próprio? Vira commit.",
  },
] as const;

const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

function Node(props: { x: number; y: number; width: number; label: string; color: string }) {
  return (
    <g>
      <rect
        x={props.x - props.width / 2}
        y={props.y - 15}
        width={props.width}
        height="30"
        rx="6"
        fill="#161b22"
        stroke={props.color}
        strokeWidth="1.5"
      />
      <text
        x={props.x}
        y={props.y + 4.5}
        textAnchor="middle"
        fill="#e6edf3"
        fontFamily={MONO}
        fontSize="13"
        fontWeight="600"
      >
        {props.label}
      </text>
    </g>
  );
}

function CardTreeSvg() {
  return (
    <svg viewBox="0 0 560 200" className="w-full" role="img" aria-label="Card pai com dois filhos e seis netos">
      {DELIVERY_CARDS.map((card, cardIndex) => {
        const childX = 145 + cardIndex * 270;
        return (
          <g key={card.id}>
            <path d={`M 280 45 V 66 H ${childX} V 85`} fill="none" stroke="#848d97" strokeWidth="1.5" />
            {card.tasks.map((task, taskIndex) => {
              const taskX = childX + (taskIndex - 1) * 88;
              return (
                <g key={task.id}>
                  <path
                    d={`M ${childX} 115 V 136 H ${taskX} V 155`}
                    fill="none"
                    stroke="#848d97"
                    strokeWidth="1.5"
                  />
                  <Node x={taskX} y={170} width={78} label={task.id} color="#30363d" />
                </g>
              );
            })}
            <Node x={childX} y={100} width={100} label={card.id} color="#58a6ff" />
          </g>
        );
      })}
      <Node x={280} y={30} width={100} label={PARENT_CARD.id} color="#848d97" />
    </svg>
  );
}

function StackLinesSvg() {
  return (
    <svg viewBox="0 0 560 200" className="w-full" role="img" aria-label="Duas stacks de três PRs, cada uma saindo da main">
      <defs>
        <marker id="cards-stack-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#3fb950" />
        </marker>
      </defs>
      {DELIVERY_CARDS.map((card, cardIndex) => {
        const y = 62 + cardIndex * 92;
        return (
          <g key={card.id}>
            <text x="20" y={y - 26} fill="#848d97" fontFamily={MONO} fontSize="13">
              {card.id}
            </text>
            <Node x={60} y={y} width={80} label="main" color="#848d97" />
            {card.tasks.map((task, taskIndex) => {
              const x = 210 + taskIndex * 140;
              const previousRight = taskIndex === 0 ? 100 : x - 140 + 40;
              return (
                <g key={task.id}>
                  <line
                    x1={x - 40}
                    y1={y}
                    x2={previousRight + 4}
                    y2={y}
                    stroke="#3fb950"
                    strokeWidth="2"
                    markerEnd="url(#cards-stack-arrow)"
                  />
                  <Node x={x} y={y} width={80} label={`PR #${task.pr.number}`} color="#3fb950" />
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

export function SlideCardsToStacks() {
  return (
    <Stack className="stack">
      <Slide>
        <SlideHeader
          className="mb-4"
          eyebrow="Cards e stacks"
          eyebrowColorClass="text-gh-green"
          title="Card é árvore, stack é linha"
          subtitle="Como sair de cards pai, filho e neto, no estilo do Linear, e chegar aos PRs."
        />

        <div className="grid grid-cols-2 gap-5">
          <div className="gh-box overflow-hidden">
            <div className="gh-box-header text-sm text-gh-muted">
              <strong className="text-gh-text">No board:</strong> isso faz parte daquilo
            </div>
            <div className="px-4 py-3">
              <CardTreeSvg />
            </div>
          </div>
          <div className="gh-box overflow-hidden">
            <div className="gh-box-header text-sm text-gh-muted">
              <strong className="text-gh-text">No Git:</strong> isso precisa daquilo para funcionar
            </div>
            <div className="px-4 py-3">
              <StackLinesSvg />
            </div>
          </div>
        </div>

        <div className="gh-box mt-4 grid grid-cols-3 divide-x divide-gh-border">
          {CARD_LEVELS.map((level) => (
            <div key={level.card} className="px-4 py-3">
              <div className="text-sm text-gh-muted">{level.card}</div>
              <div className="text-lg font-semibold text-gh-text">{level.git}</div>
              <p className="text-sm text-gh-muted mt-1 leading-snug">{level.detail}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 text-base text-gh-text">
          Quem decide o que empilhar é o <strong className="text-gh-yellow">“bloqueado por”</strong>,
          não a relação entre pai e filho. Cards independentes viram PRs paralelos.
        </p>

        <div className="mt-3 text-xs font-mono text-gh-blue">↓ Do board à stack</div>

        <aside className="notes">
          <p>
            Board e stack respondem perguntas diferentes. A árvore de cards organiza escopo; a stack
            organiza dependência. Copiar uma na outra é o que leva a criar uma branch para o card
            pai.
          </p>
          <p>
            A correspondência entre filho e stack e entre neto e PR é um ponto de partida, não uma
            regra. Com só dois níveis, o pai equivale à stack e cada filho a um PR.
          </p>
          <p>
            Desça com a seta para baixo: três simuladores, sobre a ordem, a dependência e a branch do
            card pai.
          </p>
        </aside>
      </Slide>

      <SlideBoardToStackSim />
      <SlideCardDependencySim />
      <SlideParentBranchSim />
    </Stack>
  );
}
