//* Libraries imports
import { Slide } from "@revealjs/react";

//* Components imports
import {
  BookIcon,
  CheckIcon,
  CodeIcon,
  GitBranchIcon,
  OctocatIcon,
  PrMergedIcon,
  PrOpenIcon,
} from "../icons/Octicons";
import { SlideHeader } from "../ui/SlideHeader";

//* Data imports
import { ECOSYSTEM_TOOLS, type EcosystemToolIcon } from "../../data/slides";

function ToolIcon(props: { icon: EcosystemToolIcon; className: string }) {
  switch (props.icon) {
    case "octocat":
      return <OctocatIcon size={16} fill="currentColor" className={props.className} />;
    case "branch":
      return <GitBranchIcon size={16} fill="currentColor" className={props.className} />;
    case "pr-merged":
      return <PrMergedIcon size={16} className={props.className} />;
    case "code":
      return <CodeIcon size={16} className={props.className} />;
    case "pr-open":
      return <PrOpenIcon size={16} className={props.className} />;
    case "book":
      return <BookIcon size={16} className={props.className} />;
  }
}

export function SlideEcosystem() {
  return (
    <Slide>
      <SlideHeader
        className="mb-4"
        eyebrow="Ecossistema"
        title="Ferramentas para Stacked PRs"
        subtitle="Para quem usa GitHub, a extensão nativa gh stack já cobre o básico; CLIs de terceiros e VCS alternativos entram conforme a necessidade."
      />

      <div className="grid grid-cols-3 gap-3 mb-3.5">
        {ECOSYSTEM_TOOLS.map((tool) => (
          <div key={tool.name} className="gh-box-subtle p-3.5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <ToolIcon icon={tool.icon} className={`${tool.iconClassName} shrink-0`} />
                  <h3 className="text-sm font-semibold text-gh-text truncate">{tool.name}</h3>
                </div>
                <span className={`${tool.badgeClassName} shrink-0`}>{tool.badgeLabel}</span>
              </div>
              <p className="text-xs font-mono text-gh-blue mb-1.5">{tool.command}</p>
              <p className="text-sm text-gh-muted leading-snug">{tool.description}</p>
            </div>
            <div
              className={`mt-2.5 pt-2 border-t border-gh-border text-xs ${tool.footerClassName} font-medium`}
            >
              {tool.footerLabel}
            </div>
          </div>
        ))}
      </div>

      <div className="gh-box px-4 py-3 flex items-center gap-3">
        <CheckIcon size={16} className="text-gh-green shrink-0" />
        <div>
          <div className="text-sm font-semibold text-gh-text">
            Como escolher no dia a dia?
          </div>
          <p className="text-sm text-gh-muted mt-0.5 leading-snug">
            No GitHub, comece pelo <strong className="text-gh-green">gh stack</strong>. Sem o
            nativo, <strong className="text-gh-text">Git puro</strong> (
            <code className="font-mono text-xs">rebase.updateRefs</code>) cobre stacks curtas;{" "}
            <strong className="text-gh-blue">git-spice</strong> ou{" "}
            <strong className="text-gh-purple">Graphite</strong> entram para automação extra ou
            dashboard de review.
          </p>
        </div>
      </div>

      <aside className="notes">
        <p>
          Ordem prática de decisão para quem já está no GitHub: primeiro avaliar o suporte nativo
          com <code>gh stack</code>, porque resolve as regras de branch, CI e merge atômico dentro
          da própria plataforma.
        </p>
        <p>
          Sobre o ecossistema externo: o Graphite anunciou aquisição pelo Cursor em dezembro de
          2025 e continua operando como produto independente. O git-spice é uma alternativa open
          source em Go que também funciona no GitLab.
        </p>
        <p>
          Nota de precisão sobre ferramentas centradas em commit: Sapling (Meta) integra com o
          GitHub via <code>sl pr submit</code>; ghstack (PyTorch/Meta) e spr trabalham no modelo 1
          commit = 1 PR. Já o git-branchless (não listado no card) é focado em smartlog, restack e{" "}
          <code>git sync</code> local — não impõe 1 commit = 1 PR. Por fim, Jujutsu (jj) é um VCS
          compatível com repositórios Git que faz rebase automático de descendentes por design.
        </p>
      </aside>
    </Slide>
  );
}
