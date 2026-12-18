//* Libraries imports
import { useState } from "react";
import type { MouseEvent, ReactNode } from "react";
import { Slide } from "@revealjs/react";

//* Data imports
import type { Sim2Step } from "../../data/simulators";

//* Hooks imports
import { useFragmentSteps } from "../../hooks/useFragmentSteps";

type Sim2RebaseMode = "with-update-refs" | "without-update-refs";

type Sim2BranchTone = "ok" | "warning" | "danger";

type Sim2BranchRow = {
  name: string;
  hash: string;
  status: string;
  tone: Sim2BranchTone;
};

type Sim2Status = {
  label: string;
  className: string;
};

function getSim2Status(currentStep: Sim2Step, mode: Sim2RebaseMode): Sim2Status {
  if (currentStep === 0) {
    return {
      label: "Stack sincronizada",
      className: "gh-pill bg-gh-green/15 text-gh-green border border-gh-green/40 font-mono",
    };
  }

  if (currentStep === 1) {
    return {
      label: "Desalinhada (PR #2 e #3 obsoletos)",
      className: "gh-pill bg-gh-yellow/15 text-gh-yellow border border-gh-yellow/50 font-mono",
    };
  }

  if (mode === "without-update-refs") {
    if (currentStep === 2) {
      return {
        label: "Sem --update-refs (feat/api ficou em c2)",
        className: "gh-pill bg-gh-red/15 text-gh-red border border-gh-red/50 font-mono",
      };
    }

    return {
      label: "GitHub divergente (PR #3 duplica c2')",
      className: "gh-pill bg-gh-red/15 text-gh-red border border-gh-red/50 font-mono",
    };
  }

  if (currentStep === 2) {
    return {
      label: "Rebase local (pronto p/ push)",
      className: "gh-pill bg-gh-blue/15 text-gh-blue border border-gh-blue/40 font-mono",
    };
  }

  return {
    label: "GitHub atualizado",
    className: "gh-pill bg-gh-purple/15 text-gh-purple border border-gh-purple/40 font-mono",
  };
}

function getSim2Branches(currentStep: Sim2Step, mode: Sim2RebaseMode): Sim2BranchRow[] {
  if (mode === "without-update-refs" && currentStep >= 2) {
    return [
      {
        name: "feat/db",
        hash: "fix",
        status: currentStep === 2 ? "À frente (local)" : "Sincronizada",
        tone: currentStep === 2 ? "warning" : "ok",
      },
      {
        name: "feat/api",
        hash: "c2",
        status: currentStep === 2 ? "Parada em c2" : "PR #2 obsoleto",
        tone: "danger",
      },
      {
        name: "feat/ui",
        hash: "c3'",
        status: currentStep === 2 ? "Duplica c2' (local)" : "PR #3 duplica c2'",
        tone: "danger",
      },
    ];
  }

  return [
    {
      name: "feat/db",
      hash: currentStep === 0 ? "c1" : "fix",
      status:
        currentStep === 0
          ? "Sincronizada"
          : currentStep < 3
            ? "À frente (local)"
            : "Sincronizada",
      tone: currentStep === 0 || currentStep === 3 ? "ok" : "warning",
    },
    {
      name: "feat/api",
      hash: currentStep < 2 ? "c2" : "c2'",
      status:
        currentStep === 1
          ? "Base obsoleta"
          : currentStep === 2
            ? "Rebaseada (local)"
            : "Sincronizada",
      tone: currentStep === 0 || currentStep === 3 ? "ok" : "warning",
    },
    {
      name: "feat/ui",
      hash: currentStep < 2 ? "c3" : "c3'",
      status:
        currentStep === 1
          ? "Base obsoleta"
          : currentStep === 2
            ? "Rebaseada (local)"
            : "Sincronizada",
      tone: currentStep === 0 || currentStep === 3 ? "ok" : "warning",
    },
  ];
}

function getBranchToneClassName(tone: Sim2BranchTone): string {
  switch (tone) {
    case "ok":
      return "text-gh-green text-xs font-semibold";
    case "warning":
      return "text-gh-yellow text-xs font-semibold";
    case "danger":
      return "text-gh-red text-xs font-semibold";
  }
}

function Sim2LinearGraph() {
  return (
    <g>
      <line x1="80" y1="190" x2="540" y2="190" stroke="#30363d" strokeWidth="4" strokeLinecap="round" />

      <circle cx="80" cy="190" r="14" fill="#0d1117" stroke="#848d97" strokeWidth="3" />
      <text
        x="80"
        y="194"
        textAnchor="middle"
        fill="#e6edf3"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="700"
      >
        m0
      </text>
      <rect x="46" y="216" width="68" height="24" rx="6" fill="#161b22" stroke="#30363d" />
      <text
        x="80"
        y="232"
        textAnchor="middle"
        fill="#848d97"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
      >
        main
      </text>

      <circle cx="220" cy="190" r="14" fill="#0d1117" stroke="#3fb950" strokeWidth="3" />
      <text
        x="220"
        y="194"
        textAnchor="middle"
        fill="#3fb950"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="700"
      >
        c1
      </text>
      <rect x="180" y="138" width="80" height="24" rx="6" fill="rgba(63,185,80,0.15)" stroke="#3fb950" />
      <text
        x="220"
        y="154"
        textAnchor="middle"
        fill="#3fb950"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="600"
      >
        feat/db
      </text>

      <circle cx="380" cy="190" r="14" fill="#0d1117" stroke="#58a6ff" strokeWidth="3" />
      <text
        x="380"
        y="194"
        textAnchor="middle"
        fill="#58a6ff"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="700"
      >
        c2
      </text>
      <rect x="336" y="138" width="88" height="24" rx="6" fill="rgba(88,166,255,0.15)" stroke="#58a6ff" />
      <text
        x="380"
        y="154"
        textAnchor="middle"
        fill="#58a6ff"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="600"
      >
        feat/api
      </text>

      <circle cx="540" cy="190" r="14" fill="#0d1117" stroke="#a371f7" strokeWidth="3" />
      <text
        x="540"
        y="194"
        textAnchor="middle"
        fill="#a371f7"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="700"
      >
        c3
      </text>
      <rect x="500" y="138" width="80" height="24" rx="6" fill="rgba(163,113,247,0.15)" stroke="#a371f7" />
      <text
        x="540"
        y="154"
        textAnchor="middle"
        fill="#a371f7"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="600"
      >
        feat/ui
      </text>
    </g>
  );
}

function Sim2DivergedGraph() {
  return (
    <g>
      <line x1="80" y1="210" x2="200" y2="210" stroke="#30363d" strokeWidth="4" />
      <path
        d="M 200 210 C 245 210, 255 120, 320 120 L 490 120"
        fill="none"
        stroke="#d29922"
        strokeWidth="3"
        strokeDasharray="6 5"
      />
      <path d="M 200 210 C 245 210, 255 275, 320 275" fill="none" stroke="#3fb950" strokeWidth="4" />

      <circle cx="80" cy="210" r="14" fill="#0d1117" stroke="#848d97" strokeWidth="3" />
      <text
        x="80"
        y="214"
        textAnchor="middle"
        fill="#e6edf3"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="700"
      >
        m0
      </text>
      <text
        x="80"
        y="246"
        textAnchor="middle"
        fill="#848d97"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
      >
        main
      </text>

      <circle cx="200" cy="210" r="14" fill="#0d1117" stroke="#3fb950" strokeWidth="3" />
      <text
        x="200"
        y="214"
        textAnchor="middle"
        fill="#3fb950"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="700"
      >
        c1
      </text>

      <g className="anim-pop">
        <circle cx="320" cy="275" r="16" fill="#0d1117" stroke="#d29922" strokeWidth="3.5" />
        <text
          x="320"
          y="279"
          textAnchor="middle"
          fill="#d29922"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          fontWeight="700"
        >
          fix
        </text>
        <rect x="276" y="302" width="88" height="24" rx="6" fill="rgba(63,185,80,0.18)" stroke="#3fb950" />
        <text
          x="320"
          y="318"
          textAnchor="middle"
          fill="#3fb950"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          fontWeight="700"
        >
          feat/db
        </text>
      </g>

      <text
        x="415"
        y="48"
        textAnchor="middle"
        fill="#d29922"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
      >
        base obsoleta (apontam para c1)
      </text>

      <circle cx="340" cy="120" r="14" fill="#0d1117" stroke="#58a6ff" strokeWidth="3" opacity="0.85" />
      <text
        x="340"
        y="124"
        textAnchor="middle"
        fill="#58a6ff"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="700"
      >
        c2
      </text>
      <rect x="296" y="68" width="88" height="24" rx="6" fill="rgba(210,153,34,0.15)" stroke="#d29922" />
      <text
        x="340"
        y="84"
        textAnchor="middle"
        fill="#d29922"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="600"
      >
        feat/api
      </text>

      <circle cx="490" cy="120" r="14" fill="#0d1117" stroke="#a371f7" strokeWidth="3" opacity="0.85" />
      <text
        x="490"
        y="124"
        textAnchor="middle"
        fill="#a371f7"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="700"
      >
        c3
      </text>
      <rect x="446" y="68" width="88" height="24" rx="6" fill="rgba(210,153,34,0.15)" stroke="#d29922" />
      <text
        x="490"
        y="84"
        textAnchor="middle"
        fill="#d29922"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="600"
      >
        feat/ui
      </text>
    </g>
  );
}

function Sim2RebasedGraph(props: { syncedColor: string }) {
  return (
    <g>
      <path
        d="M 170 215 C 210 215, 225 100, 290 100 L 420 100"
        fill="none"
        stroke="#30363d"
        strokeWidth="2"
        strokeDasharray="4 4"
        opacity="0.55"
      />
      <circle cx="290" cy="100" r="11" fill="#0d1117" stroke="#484f58" strokeWidth="2" opacity="0.5" />
      <text
        x="290"
        y="104"
        textAnchor="middle"
        fill="#484f58"
        fontFamily="ui-monospace, monospace"
        fontSize="10"
      >
        c2
      </text>
      <circle cx="420" cy="100" r="11" fill="#0d1117" stroke="#484f58" strokeWidth="2" opacity="0.5" />
      <text
        x="420"
        y="104"
        textAnchor="middle"
        fill="#484f58"
        fontFamily="ui-monospace, monospace"
        fontSize="10"
      >
        c3
      </text>
      <text
        x="355"
        y="76"
        textAnchor="middle"
        fill="#848d97"
        fontFamily="ui-monospace, monospace"
        fontSize="10"
      >
        commits antigos substituídos
      </text>

      <line
        x1="65"
        y1="215"
        x2="565"
        y2="215"
        stroke={props.syncedColor}
        strokeWidth="4"
        strokeLinecap="round"
      />

      <circle cx="65" cy="215" r="13" fill="#0d1117" stroke="#848d97" strokeWidth="3" />
      <text
        x="65"
        y="219"
        textAnchor="middle"
        fill="#e6edf3"
        fontFamily="ui-monospace, monospace"
        fontSize="10"
        fontWeight="700"
      >
        m0
      </text>
      <text
        x="65"
        y="248"
        textAnchor="middle"
        fill="#848d97"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
      >
        main
      </text>

      <circle cx="170" cy="215" r="13" fill="#0d1117" stroke="#3fb950" strokeWidth="3" />
      <text
        x="170"
        y="219"
        textAnchor="middle"
        fill="#3fb950"
        fontFamily="ui-monospace, monospace"
        fontSize="10"
        fontWeight="700"
      >
        c1
      </text>

      <circle cx="290" cy="215" r="14" fill="#0d1117" stroke="#3fb950" strokeWidth="3" />
      <text
        x="290"
        y="219"
        textAnchor="middle"
        fill="#3fb950"
        fontFamily="ui-monospace, monospace"
        fontSize="10"
        fontWeight="700"
      >
        fix
      </text>
      <rect x="250" y="245" width="80" height="24" rx="6" fill="rgba(63,185,80,0.15)" stroke="#3fb950" />
      <text
        x="290"
        y="261"
        textAnchor="middle"
        fill="#3fb950"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="600"
      >
        feat/db
      </text>

      <g className="anim-pop">
        <circle cx="425" cy="215" r="15" fill="#0d1117" stroke="#58a6ff" strokeWidth="3.5" />
        <text
          x="425"
          y="219"
          textAnchor="middle"
          fill="#58a6ff"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          fontWeight="700"
        >
          c2'
        </text>
        <rect x="381" y="245" width="88" height="24" rx="6" fill="rgba(88,166,255,0.15)" stroke="#58a6ff" />
        <text
          x="425"
          y="261"
          textAnchor="middle"
          fill="#58a6ff"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          fontWeight="600"
        >
          feat/api
        </text>
      </g>

      <g className="anim-pop">
        <circle cx="565" cy="215" r="15" fill="#0d1117" stroke="#a371f7" strokeWidth="3.5" />
        <text
          x="565"
          y="219"
          textAnchor="middle"
          fill="#a371f7"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          fontWeight="700"
        >
          c3'
        </text>
        <rect x="525" y="245" width="80" height="24" rx="6" fill="rgba(163,113,247,0.15)" stroke="#a371f7" />
        <text
          x="565"
          y="261"
          textAnchor="middle"
          fill="#a371f7"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          fontWeight="600"
        >
          feat/ui
        </text>
      </g>
    </g>
  );
}

function Sim2RebasedWithoutUpdateRefsGraph() {
  return (
    <g>
      {/* Ramo antigo mantido vivo porque feat/api ainda aponta para c2 */}
      <path
        d="M 170 215 C 210 215, 225 108, 290 108"
        fill="none"
        stroke="#f85149"
        strokeWidth="3"
        strokeDasharray="6 4"
      />
      <line
        x1="290"
        y1="108"
        x2="420"
        y2="108"
        stroke="#30363d"
        strokeWidth="2"
        strokeDasharray="4 4"
        opacity="0.55"
      />

      {/* c2 antigo ainda com feat/api apontando para ele */}
      <g className="anim-pop">
        <circle cx="290" cy="108" r="14" fill="#0d1117" stroke="#f85149" strokeWidth="3" />
        <text
          x="290"
          y="112"
          textAnchor="middle"
          fill="#f85149"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          fontWeight="700"
        >
          c2
        </text>
        <rect
          x="218"
          y="54"
          width="144"
          height="24"
          rx="6"
          fill="rgba(248,81,73,0.16)"
          stroke="#f85149"
        />
        <text
          x="290"
          y="70"
          textAnchor="middle"
          fill="#f85149"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          fontWeight="700"
        >
          feat/api (parada)
        </text>
      </g>

      {/* c3 antigo descartado */}
      <circle cx="420" cy="108" r="11" fill="#0d1117" stroke="#484f58" strokeWidth="2" opacity="0.5" />
      <text
        x="420"
        y="112"
        textAnchor="middle"
        fill="#484f58"
        fontFamily="ui-monospace, monospace"
        fontSize="10"
      >
        c3
      </text>
      <text
        x="420"
        y="86"
        textAnchor="middle"
        fill="#848d97"
        fontFamily="ui-monospace, monospace"
        fontSize="9.5"
      >
        c3 antigo
      </text>

      {/* Nova linha rebaseada: m0 -> c1 -> fix -> c2' -> c3' */}
      <line x1="65" y1="215" x2="290" y2="215" stroke="#3fb950" strokeWidth="4" strokeLinecap="round" />
      <line x1="290" y1="215" x2="565" y2="215" stroke="#d29922" strokeWidth="4" strokeLinecap="round" />

      <circle cx="65" cy="215" r="13" fill="#0d1117" stroke="#848d97" strokeWidth="3" />
      <text
        x="65"
        y="219"
        textAnchor="middle"
        fill="#e6edf3"
        fontFamily="ui-monospace, monospace"
        fontSize="10"
        fontWeight="700"
      >
        m0
      </text>
      <text
        x="65"
        y="248"
        textAnchor="middle"
        fill="#848d97"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
      >
        main
      </text>

      <circle cx="170" cy="215" r="13" fill="#0d1117" stroke="#3fb950" strokeWidth="3" />
      <text
        x="170"
        y="219"
        textAnchor="middle"
        fill="#3fb950"
        fontFamily="ui-monospace, monospace"
        fontSize="10"
        fontWeight="700"
      >
        c1
      </text>

      <circle cx="290" cy="215" r="14" fill="#0d1117" stroke="#3fb950" strokeWidth="3" />
      <text
        x="290"
        y="219"
        textAnchor="middle"
        fill="#3fb950"
        fontFamily="ui-monospace, monospace"
        fontSize="10"
        fontWeight="700"
      >
        fix
      </text>
      <rect x="250" y="245" width="80" height="24" rx="6" fill="rgba(63,185,80,0.15)" stroke="#3fb950" />
      <text
        x="290"
        y="261"
        textAnchor="middle"
        fill="#3fb950"
        fontFamily="ui-monospace, monospace"
        fontSize="11"
        fontWeight="600"
      >
        feat/db
      </text>

      {/* c2' sem ponteiro de feat/api */}
      <g className="anim-pop">
        <circle
          cx="425"
          cy="215"
          r="15"
          fill="#0d1117"
          stroke="#d29922"
          strokeWidth="3.5"
          strokeDasharray="4 2"
        />
        <text
          x="425"
          y="219"
          textAnchor="middle"
          fill="#d29922"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          fontWeight="700"
        >
          c2'
        </text>
        <rect
          x="365"
          y="245"
          width="120"
          height="24"
          rx="6"
          fill="rgba(210,153,34,0.14)"
          stroke="#d29922"
          strokeDasharray="4 3"
        />
        <text
          x="425"
          y="261"
          textAnchor="middle"
          fill="#d29922"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          fontWeight="600"
        >
          sem ponteiro
        </text>
      </g>

      {/* c3' com feat/ui carregando c2' + c3' */}
      <g className="anim-pop">
        <circle cx="565" cy="215" r="15" fill="#0d1117" stroke="#a371f7" strokeWidth="3.5" />
        <text
          x="565"
          y="219"
          textAnchor="middle"
          fill="#a371f7"
          fontFamily="ui-monospace, monospace"
          fontSize="10"
          fontWeight="700"
        >
          c3'
        </text>
        <rect x="525" y="245" width="80" height="24" rx="6" fill="rgba(163,113,247,0.15)" stroke="#a371f7" />
        <text
          x="565"
          y="261"
          textAnchor="middle"
          fill="#a371f7"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          fontWeight="600"
        >
          feat/ui
        </text>
      </g>

      {/* Aviso de consequência */}
      <g className="anim-pop">
        <rect
          x="36"
          y="298"
          width="568"
          height="36"
          rx="8"
          fill="rgba(248,81,73,0.12)"
          stroke="#f85149"
          strokeWidth="1"
        />
        <text
          x="320"
          y="320"
          textAnchor="middle"
          fill="#f85149"
          fontFamily="ui-monospace, monospace"
          fontSize="11"
          fontWeight="600"
        >
          PR #2 fica obsoleto (c2) • diff do PR #3 (feat/ui → feat/api) agora duplica c2'
        </text>
      </g>
    </g>
  );
}

function Sim2GitGraph(props: { currentStep: Sim2Step; mode: Sim2RebaseMode }) {
  const syncedColor = props.currentStep === 3 ? "#3fb950" : "#58a6ff";

  return (
    <svg id="sim2-svg" viewBox="0 0 640 365" className="w-full h-full max-h-[375px]">
      {props.currentStep === 0 ? <Sim2LinearGraph /> : null}
      {props.currentStep === 1 ? <Sim2DivergedGraph /> : null}
      {props.currentStep >= 2 ? (
        props.mode === "without-update-refs" ? (
          <Sim2RebasedWithoutUpdateRefsGraph />
        ) : (
          <Sim2RebasedGraph syncedColor={syncedColor} />
        )
      ) : null}
    </svg>
  );
}

function Sim2Explanation(props: { currentStep: Sim2Step; mode: Sim2RebaseMode }) {
  let title = "";
  let body: ReactNode = null;
  let command = "";
  let commandClassName =
    "mt-3 bg-gh-bg border border-gh-border rounded-md p-2.5 font-mono text-xs text-gh-green";

  if (props.currentStep === 0) {
    title = "Estado inicial: stack linear";
    body = (
      <>
        As 3 branches estão sincronizadas. Imagine que o revisor pediu um ajuste na migration do{" "}
        <strong>PR #1 (feat/db)</strong>.
      </>
    );
    command = '# Clique em "1. Aplicar fix no PR #1" ou pressione →';
  } else if (props.currentStep === 1) {
    title = "Passo 1: novo commit na base";
    body = (
      <>
        O commit <code className="font-mono text-gh-yellow">fix</code> entrou em{" "}
        <span className="gh-branch-ref">feat/db</span>, mas{" "}
        <span className="gh-branch-ref">feat/api</span> e{" "}
        <span className="gh-branch-ref">feat/ui</span> ainda apontam para{" "}
        <code className="font-mono">c1</code>.
      </>
    );
    command = '$ git checkout feat/db && git commit -m "fix(db): add index"';
  } else if (props.currentStep === 2 && props.mode === "without-update-refs") {
    title = "Passo 2: rebase sem --update-refs";
    body = (
      <>
        O Git recriou <code className="font-mono">c2'</code> e{" "}
        <code className="font-mono">c3'</code> em <span className="gh-branch-ref">feat/ui</span>,
        mas deixou <strong>feat/api no c2 antigo</strong>. O PR #3 passa a duplicar{" "}
        <code className="font-mono">c2'</code>.
      </>
    );
    command = "$ git checkout feat/ui && git rebase feat/db   # sem --update-refs";
    commandClassName =
      "mt-3 bg-gh-red/10 border border-gh-red/40 rounded-md p-2.5 font-mono text-xs text-gh-red";
  } else if (props.currentStep === 2) {
    title = "Passo 2: rebase único com --update-refs";
    body = (
      <>
        A partir de <span className="gh-branch-ref">feat/ui</span>, o Git recriou{" "}
        <code className="font-mono">c2'</code> e <code className="font-mono">c3'</code> sobre{" "}
        <code className="font-mono">fix</code> e <strong>moveu feat/api junto</strong>.
      </>
    );
    command = "$ git checkout feat/ui && git rebase --update-refs feat/db";
  } else if (props.mode === "without-update-refs") {
    title = "Passo 3: push com feat/api para trás";
    body = (
      <>
        No GitHub, o PR #2 fica preso em <code className="font-mono">c2</code> e o PR #3 exibe{" "}
        <code className="font-mono">c2'</code> + <code className="font-mono">c3'</code>. Sem a flag,
        cada branch intermediária precisa de rebase manual.
      </>
    );
    command = "$ git push --force-with-lease origin feat/db feat/ui   # feat/api obsoleta";
    commandClassName =
      "mt-3 bg-gh-red/10 border border-gh-red/40 rounded-md p-2.5 font-mono text-xs text-gh-red";
  } else {
    title = "Passo 3: push seguro em lote";
    body = (
      <>
        Como os hashes mudaram (<code className="font-mono">c2 → c2'</code>),{" "}
        <code className="font-mono text-gh-purple">--force-with-lease</code> atualiza os 3 PRs sem
        sobrescrever trabalho remoto inesperado.
      </>
    );
    command = "$ git push --force-with-lease origin feat/db feat/api feat/ui";
  }

  return (
    <>
      <div>
        <div className="text-sm font-semibold text-gh-text mb-1.5">{title}</div>
        <p className="text-sm text-gh-muted leading-snug">{body}</p>
      </div>
      <div className={commandClassName}>{command}</div>
    </>
  );
}

export function SlideCascadeRebaseSim() {
  const {
    step: currentStep,
    goToStep,
    reset,
    fragmentContainerRef,
    fragmentIndices,
  } = useFragmentSteps<Sim2Step>(3);
  const [rebaseMode, setRebaseMode] = useState<Sim2RebaseMode>("with-update-refs");

  const status = getSim2Status(currentStep, rebaseMode);
  const branches = getSim2Branches(currentStep, rebaseMode);

  function handleAdvance(event: MouseEvent<HTMLButtonElement>, step: 1 | 2 | 3) {
    event.currentTarget.blur();
    if (currentStep + 1 === step) {
      goToStep(step);
    }
  }

  function handleModeChange(event: MouseEvent<HTMLButtonElement>, nextMode: Sim2RebaseMode) {
    event.currentTarget.blur();
    setRebaseMode(nextMode);
  }

  function handleReset(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    setRebaseMode("with-update-refs");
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
          <span className="text-xs font-mono uppercase tracking-wider text-gh-yellow">
            Simulador interativo 2
          </span>
          <h2 className="text-2xl font-bold text-gh-text">
            Rebase em cascata (<code className="font-mono text-gh-blue">--update-refs</code>)
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="sim2-btn-1"
            type="button"
            onClick={(event) => handleAdvance(event, 1)}
            disabled={currentStep >= 1}
            className="gh-btn gh-btn-attention"
          >
            1. Aplicar fix no PR #1
          </button>
          <button
            id="sim2-btn-2"
            type="button"
            onClick={(event) => handleAdvance(event, 2)}
            disabled={currentStep !== 1}
            className={
              rebaseMode === "without-update-refs"
                ? "gh-btn gh-btn-danger"
                : "gh-btn gh-btn-primary"
            }
          >
            {rebaseMode === "without-update-refs"
              ? "2. git rebase feat/db"
              : "2. git rebase --update-refs"}
          </button>
          <button
            id="sim2-btn-3"
            type="button"
            onClick={(event) => handleAdvance(event, 3)}
            disabled={currentStep !== 2}
            className="gh-btn gh-btn-purple"
          >
            3. push --force-with-lease
          </button>
          <button id="sim2-btn-reset" type="button" onClick={handleReset} className="gh-btn">
            ↺ Resetar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4 h-[490px]">
        <div className="col-span-7 gh-box flex flex-col overflow-hidden">
          <div className="gh-box-header flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-gh-text">
              Estado dos commits e branches
            </span>
            <span id="sim2-status-pill" className={status.className}>
              {status.label}
            </span>
          </div>

          <div className="px-3.5 py-2 border-b border-gh-border bg-gh-bg/70 flex items-center justify-between gap-2">
            <span className="text-xs font-mono text-gh-muted">
              {currentStep < 2
                ? "Modo do passo 2:"
                : "Compare o efeito da flag:"}
            </span>
            <div className="gh-segmented">
              <button
                type="button"
                onClick={(event) => handleModeChange(event, "with-update-refs")}
                className={`gh-segmented-btn font-mono text-xs ${
                  rebaseMode === "with-update-refs" ? "active-green" : ""
                }`}
              >
                Com --update-refs
              </button>
              <button
                type="button"
                onClick={(event) => handleModeChange(event, "without-update-refs")}
                className={`gh-segmented-btn font-mono text-xs ${
                  rebaseMode === "without-update-refs" ? "active-danger" : ""
                }`}
              >
                Sem --update-refs
              </button>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center p-2.5">
            <Sim2GitGraph currentStep={currentStep} mode={rebaseMode} />
          </div>
        </div>

        <div className="col-span-5 flex flex-col gap-3">
          <div className="gh-box overflow-hidden">
            <div className="gh-box-header text-sm font-semibold text-gh-text">Branches na stack</div>
            <div id="sim2-branches-list" className="p-3 space-y-2">
              {branches.map((branch) => (
                <div
                  key={branch.name}
                  className="flex items-center justify-between px-3 py-2 rounded-md bg-gh-bg border border-gh-border text-xs font-mono"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={
                        branch.tone === "danger"
                          ? "gh-branch-ref gh-branch-ref-danger"
                          : "gh-branch-ref"
                      }
                    >
                      {branch.name}
                    </span>
                    <span className="text-gh-muted">@ {branch.hash}</span>
                  </div>
                  <span className={getBranchToneClassName(branch.tone)}>{branch.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div id="sim2-explain" className="flex-1 gh-box-subtle p-4 flex flex-col justify-between">
            <Sim2Explanation currentStep={currentStep} mode={rebaseMode} />
          </div>
        </div>
      </div>

      <aside className="notes">
        <p>
          Roteiro sugerido: avance os passos 1, 2 e 3 com a seta direita no modo padrão (Com
          --update-refs) para mostrar como um único rebase em feat/ui move o ponteiro de feat/api
          para c2&apos; automaticamente, seguido de push --force-with-lease em lote.
        </p>
        <p>
          Depois, ainda no passo 2 ou 3, clique em &ldquo;Sem --update-refs&rdquo; para mostrar o
          contraste: sem a flag, feat/api fica parada em c2 antigo, o PR #2 fica obsoleto e o diff
          do PR #3 passa a duplicar c2&apos;.
        </p>
      </aside>
    </Slide>
  );
}
