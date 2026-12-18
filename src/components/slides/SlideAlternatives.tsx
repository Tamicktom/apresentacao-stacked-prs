//* Libraries imports
import { Fragment } from "react";
import type { ComponentType } from "react";
import { Slide, Stack } from "@revealjs/react";

//* Components imports
import {
  AlertIcon,
  CheckIcon,
  ClockIcon,
  GitBranchIcon,
  GitCommitIcon,
  SlidersIcon,
} from "../icons/Octicons";
import { SlideHeader } from "../ui/SlideHeader";
import { SlideEpicBranchSim } from "./alternatives/SlideEpicBranchSim";
import { SlideFeatureFlagsSim } from "./alternatives/SlideFeatureFlagsSim";
import { SlidePatchSeriesSim } from "./alternatives/SlidePatchSeriesSim";
import { SlideSequentialPRsSim } from "./alternatives/SlideSequentialPRsSim";

//* Types imports
import type { AlternativeSimProps } from "./alternatives/types";

//* Data imports
import {
  HISTORICAL_WORKAROUNDS,
  type HistoricalWorkaroundIcon,
  type HistoricalWorkaroundId,
} from "../../data/slides";

const ALTERNATIVE_SIMULATORS: Record<HistoricalWorkaroundId, ComponentType<AlternativeSimProps>> = {
  "epic-branch": SlideEpicBranchSim,
  "sequential-prs": SlideSequentialPRsSim,
  "patch-series": SlidePatchSeriesSim,
  "feature-flags": SlideFeatureFlagsSim,
};

function AlternativeIcon(props: { icon: HistoricalWorkaroundIcon; className: string; size?: number }) {
  const size = props.size ?? 18;
  switch (props.icon) {
    case "branch":
      return <GitBranchIcon size={size} fill="currentColor" className={props.className} />;
    case "clock":
      return <ClockIcon size={size} className={props.className} />;
    case "commit":
      return <GitCommitIcon size={size} className={props.className} />;
    case "sliders":
      return <SlidersIcon size={size} className={props.className} />;
  }
}

export function SlideAlternatives() {
  return (
    <Stack className="stack">
      <Slide>
        <div className="flex flex-col gap-4">
          <SlideHeader
            className="mb-0"
            eyebrow="Alternativas"
            title="Alternativas ao PR gigante"
            subtitle="Quatro abordagens usadas no dia a dia para não juntar tudo em um PR só."
          />

          <div className="grid grid-cols-4 gap-4">
            {HISTORICAL_WORKAROUNDS.map((item, index) => (
              <div
                key={item.id}
                className={`gh-box-subtle p-4 border ${item.accentBorderClassName}`}
              >
                <div className="flex items-center justify-between pb-3">
                  <AlternativeIcon icon={item.icon} className={item.iconClassName} />
                  <span className={item.badgeClassName}>{item.badgeLabel}</span>
                </div>
                <div className="text-xs font-mono text-gh-muted pb-1">Alternativa {index + 1}</div>
                <h3 className="text-base font-semibold text-gh-text pb-2">{item.shortTitle}</h3>
                <p className="text-sm text-gh-muted leading-relaxed">{item.shortSummary}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="notes">
          <p>
            Antes de entrar em Stacked PRs, vale situar outras quatro abordagens usadas para fugir do
            PR gigante. Nem todas são &ldquo;históricas&rdquo;: feature flags com trunk-based
            development seguem muito atuais e complementares às stacks, e patch series continuam sendo
            o padrão no kernel Linux, no Gerrit e no Phabricator.
          </p>
          <p>
            Em resumo: epic branches acumulam drift e terminam em um merge grande; PRs em série geram
            tempo ocioso esperando cada aprovação; revisão commit a commit esbarra no modelo 1 branch
            = 1 PR do GitHub; e feature flags funcionam melhor quando o contrato já está estável.
          </p>
          <p>
            O que a stack aproveita: a ergonomia das patch series (Linux, Gerrit e Phabricator) no
            modelo de branches do GitHub, sem epic branch longa e sem esperar cada merge.
          </p>
          <p>
            Desça com a seta para baixo para ver o conceito e o simulador de cada alternativa, uma a
            uma. A seta para a direita pula a seção inteira.
          </p>
        </aside>
      </Slide>

      {HISTORICAL_WORKAROUNDS.map((item, index) => {
        const Simulator = ALTERNATIVE_SIMULATORS[item.id];
        const previous = HISTORICAL_WORKAROUNDS[index - 1];
        const next = HISTORICAL_WORKAROUNDS[index + 1];
        const eyebrow = `Alternativa ${index + 1} de ${HISTORICAL_WORKAROUNDS.length}`;

        return (
          <Fragment key={item.id}>
            <Slide>
              <div className="flex flex-col gap-4">
                <SlideHeader
                  className="mb-0"
                  eyebrow={eyebrow}
                  title={
                    <span className="flex items-center gap-3">
                      <AlternativeIcon
                        icon={item.icon}
                        className={`${item.iconClassName} shrink-0`}
                        size={24}
                      />
                      <span>{item.title}</span>
                      <span className={item.badgeClassName}>{item.badgeLabel}</span>
                    </span>
                  }
                  subtitle={item.shortSummary}
                />

                <div className={`gh-box-subtle p-4 border ${item.accentBorderClassName}`}>
                  <div className="bg-gh-bg border border-gh-border rounded-md px-4 py-3 font-mono text-sm text-gh-blue text-center">
                    {item.pattern}
                  </div>
                  <p className="text-center text-sm text-gh-muted pt-2.5">{item.patternCaption}</p>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="gh-box overflow-hidden">
                    <div className="gh-box-header flex items-center gap-2 text-sm font-semibold text-gh-green">
                      <CheckIcon size={15} className="shrink-0" />
                      <span>Como funciona</span>
                    </div>
                    <ul className="p-4 space-y-2.5 text-sm text-gh-text">
                      {item.howItWorked.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="text-gh-green font-bold pt-0.5">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="gh-box overflow-hidden">
                    <div className="gh-box-header flex items-center gap-2 text-sm font-semibold text-gh-yellow">
                      <AlertIcon size={15} className="shrink-0" />
                      <span>Onde dói</span>
                    </div>
                    <ul className="p-4 space-y-2.5 text-sm text-gh-text">
                      {item.painPoints.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="text-gh-yellow font-bold pt-0.5">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm font-mono text-gh-muted">
                  <span>↑ {previous ? previous.simShortTitle : "Todas as alternativas"}</span>
                  <span className="text-gh-blue">↓ {item.simShortTitle}</span>
                </div>
              </div>

              <aside className="notes">
                <p>
                  {item.title}: {item.patternCaption}
                </p>
                <p>
                  Desça com a seta para baixo para abrir o simulador e, depois, para avançar os passos
                  dele.
                </p>
              </aside>
            </Slide>

            <Simulator
              eyebrow={`${eyebrow} • Simulador`}
              previousLabel={`↑ ${item.title}`}
              nextLabel={next ? `↓ ${next.title}` : "→ O que são Stacked PRs?"}
            />
          </Fragment>
        );
      })}
    </Stack>
  );
}
