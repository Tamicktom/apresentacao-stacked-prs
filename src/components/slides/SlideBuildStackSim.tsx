//* Libraries imports
import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import { Slide } from "@revealjs/react";

//* Components imports
import { PrOpenIcon } from "../icons/Octicons";

//* Data imports
import { SIM1_STEPS, type Sim1Step } from "../../data/simulators";

//* Hooks imports
import { useFragmentSteps } from "../../hooks/useFragmentSteps";

type Sim1Progress = 0 | 1 | 2 | 3;

type Sim1GraphNode = {
  y: number;
  label: string;
  hash: string;
  color: string;
  visible: boolean;
  isHead: boolean;
};

function getGraphNodes(currentStep: Sim1Progress): Sim1GraphNode[] {
  return [
    {
      y: 335,
      label: "main",
      hash: "00f1a2",
      color: "#8b949e",
      visible: true,
      isHead: currentStep === 0,
    },
    {
      y: 240,
      label: "feat/db",
      hash: "a1b2c3",
      color: "#3fb950",
      visible: currentStep >= 1,
      isHead: currentStep === 1,
    },
    {
      y: 145,
      label: "feat/api",
      hash: "d4e5f6",
      color: "#58a6ff",
      visible: currentStep >= 2,
      isHead: currentStep === 2,
    },
    {
      y: 50,
      label: "feat/ui",
      hash: "g7h8i9",
      color: "#a371f7",
      visible: currentStep >= 3,
      isHead: currentStep === 3,
    },
  ];
}

function Sim1GitGraph(props: { currentStep: Sim1Progress }) {
  const nodes = getGraphNodes(props.currentStep);

  return (
    <svg id="sim1-svg" viewBox="0 0 320 390" className="w-full h-full max-h-[400px]">
      {nodes.map((node, index) => {
        if (index === 0 || !node.visible) {
          return null;
        }

        const previous = nodes[index - 1];

        return (
          <g key={`edge-${node.label}`}>
            <line
              x1="65"
              y1={previous.y - 14}
              x2="65"
              y2={node.y + 14}
              stroke={node.color}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <polygon
              points={`65,${previous.y - 14} 59,${previous.y - 24} 71,${previous.y - 24}`}
              fill={node.color}
            />
          </g>
        );
      })}

      {nodes.map((node) =>
        node.visible ? (
          <g key={node.label} className="anim-pop">
            <circle cx="65" cy={node.y} r="14" fill="#0d1117" stroke={node.color} strokeWidth="3.5" />
            <circle cx="65" cy={node.y} r="5" fill={node.color} />
            <rect
              x="92"
              y={node.y - 17}
              width="112"
              height="34"
              rx="8"
              fill="#0d1117"
              stroke={node.color}
              strokeWidth="1.5"
            />
            <text
              x="104"
              y={node.y - 1}
              fill="#e6edf3"
              fontFamily="JetBrains Mono"
              fontSize="12"
              fontWeight="700"
            >
              {node.label}
            </text>
            <text x="104" y={node.y + 12} fill="#8b949e" fontFamily="JetBrains Mono" fontSize="10">
              {node.hash}
            </text>
            {node.isHead ? (
              <g>
                <rect
                  x="214"
                  y={node.y - 11}
                  width="54"
                  height="22"
                  rx="6"
                  fill="rgba(88,166,255,0.2)"
                  stroke="#58a6ff"
                  strokeWidth="1"
                />
                <text
                  x="241"
                  y={node.y + 4}
                  textAnchor="middle"
                  fill="#58a6ff"
                  fontFamily="JetBrains Mono"
                  fontSize="10"
                  fontWeight="700"
                >
                  HEAD
                </text>
              </g>
            ) : null}
          </g>
        ) : (
          <g key={node.label}>
            <circle
              cx="65"
              cy={node.y}
              r="11"
              fill="none"
              stroke="#30363d"
              strokeWidth="2"
              strokeDasharray="4 4"
            />
            <text x="95" y={node.y + 4} fill="#484f58" fontFamily="JetBrains Mono" fontSize="11">
              aguardando {node.label}...
            </text>
          </g>
        ),
      )}
    </svg>
  );
}

function Sim1Terminal(props: { currentStep: Sim1Progress }) {
  if (props.currentStep === 0) {
    return (
      <>
        <div className="text-gh-muted">$ git status</div>
        <div className="text-gh-text">
          On branch <span className="text-gh-blue">main</span>
        </div>
        <div className="text-gh-muted">nothing to commit, working tree clean</div>
        <div className="mt-4 p-3 rounded-lg bg-gh-card border border-gh-border text-xs text-gh-muted">
          Clique em <strong className="text-gh-green">1. Criar PR #1 (feat/db)</strong> acima ou
          pressione <kbd className="font-mono text-gh-text">→</kbd> para iniciar a stack.
        </div>
      </>
    );
  }

  const visibleSteps = SIM1_STEPS.slice(0, props.currentStep);

  return (
    <>
      {visibleSteps.map((step) => (
        <div
          key={step.step}
          className="p-2.5 rounded-lg bg-gh-card/80 border border-gh-border/80 anim-pop"
        >
          <div className="text-xs font-semibold mb-1" style={{ color: step.color }}>
            # Passo {step.step}: {step.branch} (base: {step.base})
          </div>
          {step.cmds.map((command) => (
            <div key={command} className="text-xs text-gh-text leading-relaxed">
              <span className="text-gh-green">$</span> {command}
            </div>
          ))}
        </div>
      ))}
    </>
  );
}

function Sim1PullRequestList(props: { currentStep: Sim1Progress }) {
  if (props.currentStep === 0) {
    return (
      <div className="p-6 text-center text-sm text-gh-muted">
        <PrOpenIcon size={24} className="mx-auto mb-2.5 opacity-50" />
        Nenhum pull request aberto ainda.
        <br />
        Crie o PR #1 para iniciar a pilha.
      </div>
    );
  }

  const visibleSteps = SIM1_STEPS.slice(0, props.currentStep).slice().reverse();

  return (
    <>
      {visibleSteps.map((step) => (
        <Sim1PullRequestRow key={step.prNum} step={step} />
      ))}
    </>
  );
}

function Sim1PullRequestRow(props: { step: Sim1Step }) {
  const lineParts = props.step.lines.split(" ");
  const addedLines = lineParts[0] ?? "";
  const deletedLines = lineParts[1] ?? "";

  return (
    <div className="p-3.5 bg-gh-bg hover:bg-gh-card/60 transition-colors anim-pop">
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <div className="flex items-center gap-2">
          <span className="text-gh-green mt-0.5">
            <PrOpenIcon />
          </span>
          <span className="text-sm font-semibold text-gh-text">{props.step.title}</span>
        </div>
        <span className="text-xs font-mono text-gh-muted shrink-0">{props.step.prNum}</span>
      </div>
      <div className="flex items-center justify-between text-xs font-mono pl-5">
        <div className="flex items-center gap-1 text-gh-muted">
          <span className="gh-branch-ref">{props.step.branch}</span>
          <span>→</span>
          <span className="gh-branch-ref">{props.step.base}</span>
        </div>
        <div>
          <span className="text-gh-green font-semibold">{addedLines}</span>
          <span className="text-gh-red font-semibold ml-1">{deletedLines}</span>
        </div>
      </div>
    </div>
  );
}

export function SlideBuildStackSim() {
  const {
    step: currentStep,
    goToStep,
    reset,
    fragmentContainerRef,
    fragmentIndices,
  } = useFragmentSteps<Sim1Progress>(3);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const terminal = terminalRef.current;
    if (!terminal) {
      return;
    }

    terminal.scrollTop = terminal.scrollHeight;
  }, [currentStep]);

  const activeBranch = currentStep === 0 ? "main" : SIM1_STEPS[currentStep - 1].branch;

  function handleAdvance(event: MouseEvent<HTMLButtonElement>, step: 1 | 2 | 3) {
    event.currentTarget.blur();
    if (currentStep + 1 === step) {
      goToStep(step);
    }
  }

  function handleReset(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    reset();
  }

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
            Simulador interativo 1
          </span>
          <h2 className="text-2xl font-bold text-gh-text">Construindo uma stack passo a passo</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            id="sim1-btn-1"
            type="button"
            onClick={(event) => handleAdvance(event, 1)}
            disabled={currentStep >= 1}
            className="gh-btn gh-btn-primary"
          >
            1. Criar PR #1 (feat/db)
          </button>
          <button
            id="sim1-btn-2"
            type="button"
            onClick={(event) => handleAdvance(event, 2)}
            disabled={currentStep !== 1}
            className="gh-btn gh-btn-primary"
          >
            2. Empilhar PR #2 (feat/api)
          </button>
          <button
            id="sim1-btn-3"
            type="button"
            onClick={(event) => handleAdvance(event, 3)}
            disabled={currentStep !== 2}
            className="gh-btn gh-btn-primary"
          >
            3. Empilhar PR #3 (feat/ui)
          </button>
          <button id="sim1-btn-reset" type="button" onClick={handleReset} className="gh-btn">
            ↺ Resetar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 h-[490px]">
        <div className="col-span-4 gh-box flex flex-col overflow-hidden">
          <div className="gh-box-header flex items-center justify-between">
            <span className="text-sm font-semibold text-gh-text">Grafo Git (commits)</span>
            <span id="sim1-head-badge" className="gh-branch-ref">
              HEAD → {activeBranch}
            </span>
          </div>
          <div className="flex-1 flex items-center justify-center p-3">
            <Sim1GitGraph currentStep={currentStep} />
          </div>
        </div>

        <div className="col-span-4 gh-box flex flex-col overflow-hidden">
          <div className="gh-box-header flex items-center justify-between">
            <span className="text-sm font-mono font-semibold text-gh-text">terminal — zsh</span>
            <span className="text-xs font-mono text-gh-muted">git + gh cli</span>
          </div>
          <div
            id="sim1-terminal"
            ref={terminalRef}
            className="flex-1 overflow-y-auto gh-scroll font-mono text-xs space-y-2.5 p-3"
          >
            <Sim1Terminal currentStep={currentStep} />
          </div>
        </div>

        <div className="col-span-4 gh-box flex flex-col overflow-hidden">
          <div className="gh-box-header flex items-center justify-between">
            <span className="text-sm font-semibold text-gh-text">Pull requests</span>
            <span id="sim1-pr-count" className="gh-counter">
              {currentStep}
            </span>
          </div>
          <div id="sim1-prs" className="flex-1 overflow-y-auto gh-scroll divide-y divide-gh-border">
            <Sim1PullRequestList currentStep={currentStep} />
          </div>
        </div>
      </div>

      <aside className="notes">
        <p>
          Pressione a seta direita (ou clique nos botões 1, 2 e 3) para montar a stack passo a
          passo. Destaque dois pontos em cada etapa: primeiro, a nova branch nasce da branch
          anterior (git checkout -b ou git switch -c); segundo, ao abrir o PR com gh pr create, a
          flag --base aponta para a branch imediatamente abaixo, não para main.
        </p>
        <p>
          Note no painel direito como cada PR fica pequeno (~150 linhas) e traz sua relação
          head → base explícita.
        </p>
      </aside>
    </Slide>
  );
}
