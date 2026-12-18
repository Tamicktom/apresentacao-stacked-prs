//* Libraries imports
import type { MouseEvent } from "react";
import { Slide } from "@revealjs/react";

//* Hooks imports
import { useFragmentSteps } from "../../../hooks/useFragmentSteps";

//* Types imports
import type { AlternativeSimProps } from "./types";

type EpicStep = 0 | 1 | 2 | 3;

const EPIC_STATUS: Record<EpicStep, { label: string; className: string }> = {
  0: {
    label: "epic/checkout criada da main",
    className: "gh-pill bg-gh-blue/15 text-gh-blue border border-gh-blue/40 font-mono",
  },
  1: {
    label: "6 sub-PRs na epic (0% em prod)",
    className: "gh-pill bg-gh-purple/15 text-gh-purple border border-gh-purple/40 font-mono",
  },
  2: {
    label: "14 dias de drift contra a main",
    className: "gh-pill bg-gh-yellow/15 text-gh-yellow border border-gh-yellow/50 font-mono",
  },
  3: {
    label: "Merge final • 3 conflitos",
    className: "gh-pill bg-gh-red/15 text-gh-red border border-gh-red/50 font-mono",
  },
};

function EpicGraphSvg(props: { step: EpicStep }) {
  const { step } = props;

  return (
    <svg viewBox="0 0 640 330" className="w-full h-full max-h-[340px]">
      {/* Linha da main */}
      <line
        x1="60"
        y1="95"
        x2={step >= 2 ? "575" : "240"}
        y2="95"
        stroke="#848d97"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <rect x="28" y="42" width="64" height="24" rx="6" fill="#161b22" stroke="#30363d" />
      <text
        x="60"
        y="58"
        textAnchor="middle"
        fill="#e6edf3"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="600"
      >
        main
      </text>

      {/* Commit inicial m0 */}
      <circle cx="60" cy="95" r="13" fill="#0d1117" stroke="#848d97" strokeWidth="3" />
      <text
        x="60"
        y="99"
        textAnchor="middle"
        fill="#e6edf3"
        fontFamily="ui-monospace, monospace"
        fontSize="10"
        fontWeight="700"
      >
        m0
      </text>

      {/* Curva de saída para epic/checkout */}
      <path
        d="M 60 95 C 105 95, 110 225, 160 225 L 480 225"
        fill="none"
        stroke="#a371f7"
        strokeWidth="3.5"
        strokeDasharray={step === 0 ? "6 5" : undefined}
      />

      <rect
        x="110"
        y="258"
        width="112"
        height="24"
        rx="6"
        fill="rgba(163,113,247,0.16)"
        stroke="#a371f7"
      />
      <text
        x="166"
        y="274"
        textAnchor="middle"
        fill="#a371f7"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="600"
      >
        epic/checkout
      </text>

      {/* Passo 1+: sub-PRs mergeados na epic */}
      {step >= 1 ? (
        <g className="anim-pop">
          <circle cx="195" cy="225" r="14" fill="#0d1117" stroke="#3fb950" strokeWidth="3" />
          <text
            x="195"
            y="229"
            textAnchor="middle"
            fill="#3fb950"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
            fontWeight="700"
          >
            db
          </text>

          <circle cx="330" cy="225" r="14" fill="#0d1117" stroke="#58a6ff" strokeWidth="3" />
          <text
            x="330"
            y="229"
            textAnchor="middle"
            fill="#58a6ff"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
            fontWeight="700"
          >
            api
          </text>

          <circle cx="465" cy="225" r="14" fill="#0d1117" stroke="#a371f7" strokeWidth="3" />
          <text
            x="465"
            y="229"
            textAnchor="middle"
            fill="#a371f7"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
            fontWeight="700"
          >
            ui
          </text>
          <text
            x="330"
            y="200"
            textAnchor="middle"
            fill="#848d97"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
          >
            6 sub-PRs aprovados, mas parados fora da main
          </text>
        </g>
      ) : (
        <text
          x="320"
          y="214"
          textAnchor="middle"
          fill="#484f58"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
        >
          aguardando sub-PRs (db, api, ui)...
        </text>
      )}

      {/* Passo 2+: main avança com commits de outros times */}
      {step >= 2 ? (
        <g className="anim-pop">
          {[
            { x: 195, label: "m1" },
            { x: 310, label: "m2" },
            { x: 425, label: "m3" },
            { x: 540, label: "m4" },
          ].map((commit) => (
            <g key={commit.label}>
              <circle cx={commit.x} cy="95" r="13" fill="#0d1117" stroke="#d29922" strokeWidth="3" />
              <text
                x={commit.x}
                y="99"
                textAnchor="middle"
                fill="#d29922"
                fontFamily="ui-monospace, monospace"
                fontSize="10"
                fontWeight="700"
              >
                {commit.label}
              </text>
            </g>
          ))}
          <text
            x="370"
            y="65"
            textAnchor="middle"
            fill="#d29922"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
          >
            outros times mergeiam 4 PRs na main (+14 dias de drift)
          </text>
        </g>
      ) : null}

      {/* Passo 3: tentativa de merge big bang com conflitos */}
      {step >= 3 ? (
        <g className="anim-pop">
          <path
            d="M 479 225 C 535 225, 540 155, 575 112"
            fill="none"
            stroke="#f85149"
            strokeWidth="3.5"
            strokeDasharray="6 4"
          />
          <circle cx="575" cy="95" r="17" fill="#0d1117" stroke="#f85149" strokeWidth="3.5" />
          <text
            x="575"
            y="100"
            textAnchor="middle"
            fill="#f85149"
            fontFamily="ui-monospace, monospace"
            fontSize="13"
            fontWeight="700"
          >
            ✕
          </text>
          <rect
            x="458"
            y="138"
            width="162"
            height="28"
            rx="6"
            fill="#371d20"
            stroke="#f85149"
          />
          <text
            x="539"
            y="156"
            textAnchor="middle"
            fill="#f85149"
            fontFamily="ui-monospace, monospace"
            fontSize="10"
            fontWeight="700"
          >
            PR +1.980L • 3 conflitos
          </text>
        </g>
      ) : null}
    </svg>
  );
}

const EPIC_EXPLANATIONS: Record<EpicStep, { title: string; body: string; note: string }> = {
  0: {
    title: "Estado inicial: branch de feature",
    body: "Para não jogar código incompleto na main, o time cria epic/checkout a partir de m0.",
    note: 'Clique em "1. Mergear sub-PRs" ou pressione ↓ para simular.',
  },
  1: {
    title: "Passo 1: sub-PRs fora da produção",
    body: "DB, API e UI foram revisados na epic/checkout, mas 1.980 linhas ficaram represadas fora da main.",
    note: "Enquanto a feature não fecha, outros times seguem entregando na main.",
  },
  2: {
    title: "Passo 2: drift de duas semanas",
    body: "A main recebeu migrations (m1), refactor (m2) e auth (m3, m4). A epic/checkout ficou defasada.",
    note: "Quanto mais tempo a epic vive, mais caro fica sincronizá-la.",
  },
  3: {
    title: "Passo 3: o merge final volta a ser grande",
    body: "Ao abrir epic/checkout → main, surgem 3 conflitos e um diff de +1.980 linhas — o problema original.",
    note: "Sub-PRs pequenos durante a sprint, mas integração concentrada no final.",
  },
};

export function SlideEpicBranchSim(props: AlternativeSimProps) {
  const { step, goToStep, reset, fragmentContainerRef, fragmentIndices } =
    useFragmentSteps<EpicStep>(3);

  function handleStep(next: EpicStep, event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    if (next === step + 1) {
      goToStep(next);
    }
  }

  function handleReset(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    reset();
  }

  const status = EPIC_STATUS[step];
  const explanation = EPIC_EXPLANATIONS[step];

  const daysOut = step === 0 ? "0 dias" : step === 1 ? "3 dias" : "14 dias";
  const queuedLines = step === 0 ? "0 linhas" : "+1.980 -84";
  const conflicts = step < 3 ? "0" : "3 arquivos";
  const inProd = "0%";

  return (
    <Slide data-prevent-swipe="">
      <span ref={fragmentContainerRef} aria-hidden="true" className="sr-only pointer-events-none">
        {fragmentIndices.map((index) => (
          <span key={index} className="fragment" data-fragment-index={index} />
        ))}
      </span>

      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-gh-purple">
            {props.eyebrow}
          </span>
          <h2 className="text-2xl font-bold text-gh-text">
            Simulador: branch de integração (&quot;epic branch&quot;)
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={step >= 1}
            onClick={(event) => handleStep(1, event)}
            className="gh-btn gh-btn-purple"
          >
            1. Mergear sub-PRs
          </button>
          <button
            type="button"
            disabled={step !== 1}
            onClick={(event) => handleStep(2, event)}
            className="gh-btn gh-btn-attention"
          >
            2. Passar 2 semanas
          </button>
          <button
            type="button"
            disabled={step !== 2}
            onClick={(event) => handleStep(3, event)}
            className="gh-btn gh-btn-danger"
          >
            3. Abrir PR → main
          </button>
          <button type="button" onClick={handleReset} className="gh-btn">
            ↺ Resetar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 h-[455px]">
        <div className="col-span-7 gh-box flex flex-col overflow-hidden">
          <div className="gh-box-header flex items-center justify-between">
            <span className="text-sm font-semibold text-gh-text">
              Divergência: main vs. epic/checkout
            </span>
            <span className={status.className}>{status.label}</span>
          </div>
          <div className="flex-1 flex items-center justify-center p-3">
            <EpicGraphSvg step={step} />
          </div>
        </div>

        <div className="col-span-5 flex flex-col gap-3">
          <div className="gh-box overflow-hidden">
            <div className="gh-box-header flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-gh-text">Métricas da epic branch</span>
              <span className="text-xs font-mono text-gh-muted">ilustrativo</span>
            </div>
            <div className="p-3 grid grid-cols-2 gap-2.5 font-mono text-sm">
              <div className="bg-gh-card border border-gh-border rounded-md p-2.5">
                <div className="text-xs text-gh-muted">Tempo fora da main</div>
                <div className={`font-semibold mt-0.5 ${step >= 2 ? "text-gh-yellow" : "text-gh-text"}`}>
                  {daysOut}
                </div>
              </div>
              <div className="bg-gh-card border border-gh-border rounded-md p-2.5">
                <div className="text-xs text-gh-muted">Diff pendente p/ main</div>
                <div className={`font-semibold mt-0.5 ${step >= 3 ? "text-gh-red" : "text-gh-purple"}`}>
                  {queuedLines}
                </div>
              </div>
              <div className="bg-gh-card border border-gh-border rounded-md p-2.5">
                <div className="text-xs text-gh-muted">Conflitos de merge</div>
                <div className={`font-semibold mt-0.5 ${step >= 3 ? "text-gh-red" : "text-gh-green"}`}>
                  {conflicts}
                </div>
              </div>
              <div className="bg-gh-card border border-gh-border rounded-md p-2.5">
                <div className="text-xs text-gh-muted">Entregue em prod</div>
                <div className="font-semibold mt-0.5 text-gh-yellow">{inProd}</div>
              </div>
            </div>
          </div>

          <div className="flex-1 gh-box-subtle p-4 flex flex-col justify-between">
            <div>
              <div className="text-sm font-semibold text-gh-text mb-1.5">{explanation.title}</div>
              <p className="text-sm text-gh-muted leading-snug">{explanation.body}</p>
            </div>
            <div
              className={`mt-3 rounded-md border p-2.5 text-xs font-mono ${
                step === 3
                  ? "bg-gh-red/10 border-gh-red/40 text-gh-red"
                  : "bg-gh-bg border-gh-border text-gh-blue"
              }`}
            >
              {explanation.note}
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
          Cenário ilustrativo mostrando o trade-off da epic branch: os sub-PRs ficam pequenos e
          fáceis de revisar dentro de epic/checkout, mas nada entra na main durante dias ou semanas.
          Quando outros times avançam a main (m1..m4), o merge final concentra conflitos e risco de
          produção.
        </p>
      </aside>
    </Slide>
  );
}
