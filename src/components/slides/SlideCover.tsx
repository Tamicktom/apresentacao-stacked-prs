//* Libraries imports
import { Slide } from "@revealjs/react";

//* Components imports
import { GitBranchIcon, PrOpenIcon } from "../icons/Octicons";

//* Data imports
import { COVER_STACK_ITEMS } from "../../data/slides";

export function SlideCover() {
  return (
    <Slide>
      <div className="grid grid-cols-12 gap-8 items-center h-full">
        <div className="col-span-7 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <span className="gh-state-open">
              <PrOpenIcon />
              Open
            </span>
            <span className="text-sm font-mono text-gh-muted">
              Guia interativo • Engenharia de software e Git
            </span>
          </div>

          <h1 className="text-5xl font-bold tracking-tight text-gh-text leading-tight mb-4">
            Stacked PRs no GitHub
          </h1>

          <p className="text-lg text-gh-muted leading-relaxed mb-6 max-w-xl">
            Conceitos, fluxo de trabalho, code review e merge na prática — com simuladores
            interativos para trabalhar com branches empilhadas.
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {COVER_STACK_ITEMS.map((item) => (
              <span key={item.label} className={item.className}>
                {item.label}
              </span>
            ))}
          </div>
        </div>

        <div className="col-span-5 flex items-center justify-center">
          <div className="w-full gh-box shadow-xl anim-float">
            <div className="gh-box-header flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-gh-text">
                <GitBranchIcon />
                <span className="font-mono">stack-graph.svg</span>
              </div>
              <span className="gh-pill bg-gh-green/15 text-gh-green border border-gh-green/40 font-mono">
                3 PRs
              </span>
            </div>

            <div className="p-4">
              <svg viewBox="0 0 380 340" className="w-full h-auto" aria-label="Diagrama animado de Stacked PRs">
                <line
                  x1="64"
                  y1="295"
                  x2="64"
                  y2="48"
                  stroke="#30363d"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <line
                  x1="64"
                  y1="295"
                  x2="64"
                  y2="48"
                  stroke="#58a6ff"
                  strokeWidth="2"
                  className="anim-dash"
                />

                <g transform="translate(0, 18)">
                  <circle cx="64" cy="34" r="13" fill="#0d1117" stroke="#a371f7" strokeWidth="3" />
                  <circle cx="64" cy="34" r="4.5" fill="#a371f7" />
                  <rect
                    x="98"
                    y="8"
                    width="265"
                    height="52"
                    rx="6"
                    fill="#161b22"
                    stroke="#30363d"
                    strokeWidth="1.2"
                  />
                  <text
                    x="114"
                    y="29"
                    fill="#e6edf3"
                    fontFamily="-apple-system, sans-serif"
                    fontSize="13"
                    fontWeight="600"
                  >
                    PR #3 • Frontend (UI)
                  </text>
                  <text
                    x="114"
                    y="48"
                    fill="#58a6ff"
                    fontFamily="ui-monospace, monospace"
                    fontSize="11"
                  >
                    feat/ui → feat/api
                  </text>
                  <rect x="294" y="18" width="56" height="20" rx="10" fill="rgba(46,160,67,0.18)" />
                  <text
                    x="322"
                    y="32"
                    textAnchor="middle"
                    fill="#3fb950"
                    fontFamily="ui-monospace, monospace"
                    fontSize="10"
                    fontWeight="600"
                  >
                    +380
                  </text>
                </g>

                <g transform="translate(0, 102)">
                  <circle cx="64" cy="34" r="13" fill="#0d1117" stroke="#58a6ff" strokeWidth="3" />
                  <circle cx="64" cy="34" r="4.5" fill="#58a6ff" />
                  <rect
                    x="98"
                    y="8"
                    width="265"
                    height="52"
                    rx="6"
                    fill="#161b22"
                    stroke="#30363d"
                    strokeWidth="1.2"
                  />
                  <text
                    x="114"
                    y="29"
                    fill="#e6edf3"
                    fontFamily="-apple-system, sans-serif"
                    fontSize="13"
                    fontWeight="600"
                  >
                    PR #2 • Endpoint (API)
                  </text>
                  <text
                    x="114"
                    y="48"
                    fill="#58a6ff"
                    fontFamily="ui-monospace, monospace"
                    fontSize="11"
                  >
                    feat/api → feat/db
                  </text>
                  <rect x="294" y="18" width="56" height="20" rx="10" fill="rgba(46,160,67,0.18)" />
                  <text
                    x="322"
                    y="32"
                    textAnchor="middle"
                    fill="#3fb950"
                    fontFamily="ui-monospace, monospace"
                    fontSize="10"
                    fontWeight="600"
                  >
                    +300
                  </text>
                </g>

                <g transform="translate(0, 186)">
                  <circle cx="64" cy="34" r="13" fill="#0d1117" stroke="#3fb950" strokeWidth="3" />
                  <circle cx="64" cy="34" r="4.5" fill="#3fb950" />
                  <rect
                    x="98"
                    y="8"
                    width="265"
                    height="52"
                    rx="6"
                    fill="#161b22"
                    stroke="#30363d"
                    strokeWidth="1.2"
                  />
                  <text
                    x="114"
                    y="29"
                    fill="#e6edf3"
                    fontFamily="-apple-system, sans-serif"
                    fontSize="13"
                    fontWeight="600"
                  >
                    PR #1 • Schema (DB)
                  </text>
                  <text
                    x="114"
                    y="48"
                    fill="#58a6ff"
                    fontFamily="ui-monospace, monospace"
                    fontSize="11"
                  >
                    feat/db → main
                  </text>
                  <rect x="294" y="18" width="56" height="20" rx="10" fill="rgba(46,160,67,0.18)" />
                  <text
                    x="322"
                    y="32"
                    textAnchor="middle"
                    fill="#3fb950"
                    fontFamily="ui-monospace, monospace"
                    fontSize="10"
                    fontWeight="600"
                  >
                    +140
                  </text>
                </g>

                <g transform="translate(0, 268)">
                  <circle cx="64" cy="28" r="11" fill="#21262d" stroke="#848d97" strokeWidth="2.5" />
                  <rect
                    x="98"
                    y="8"
                    width="136"
                    height="38"
                    rx="6"
                    fill="#161b22"
                    stroke="#30363d"
                    strokeWidth="1.2"
                  />
                  <text
                    x="166"
                    y="32"
                    textAnchor="middle"
                    fill="#e6edf3"
                    fontFamily="ui-monospace, monospace"
                    fontSize="12"
                    fontWeight="600"
                  >
                    main (default)
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <aside className="notes">
        <p>
          Apresentação prática sobre Stacked PRs no GitHub: como dividir uma feature grande em PRs
          pequenos e encadeados, manter a pilha sincronizada com Git e integrar no GitHub (tanto no
          fluxo manual quanto no suporte nativo gh stack).
        </p>
        <p>
          Dica de navegação: use as setas para avançar os slides e também os passos dos simuladores
          lineares; pressione O para abrir a visão geral e S para acompanhar estas notas. O slide
          &ldquo;Alternativas ao PR gigante&rdquo; continua para baixo: use a seta para baixo, porque a
          seta para a direita pula a seção.
        </p>
      </aside>
    </Slide>
  );
}
