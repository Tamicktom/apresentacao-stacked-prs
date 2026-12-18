//* Libraries imports
import { Slide } from "@revealjs/react";

//* Components imports
import { BookIcon, CheckIcon, GitBranchIcon } from "../icons/Octicons";
import { SlideHeader } from "../ui/SlideHeader";

type Takeaway = {
  id: string;
  index: string;
  title: string;
  body: string;
};

type TeamCheck = {
  id: string;
  title: string;
  detail: string;
  titleClassName: string;
};

type ClosingLink = {
  id: string;
  label: string;
  href: string;
};

const TAKEAWAYS: readonly Takeaway[] = [
  {
    id: "takeaway-review",
    index: "01",
    title: "PRs pequenos, de baixo para cima",
    body: "Cada PR tem um propósito. A review começa na base e sobe a pilha.",
  },
  {
    id: "takeaway-merge",
    index: "02",
    title: "Saiba o método de merge",
    body: "Merge commit preserva os SHAs. Squash e rebase pedem restack — ou deixe o gh stack nativo fazer isso.",
  },
  {
    id: "takeaway-cost",
    index: "03",
    title: "Stack tem custo",
    body: "Use quando a fila de review é o gargalo.",
  },
];

const TEAM_CHECKS: readonly TeamCheck[] = [
  {
    id: "team-check-update-refs",
    title: "git config --global rebase.updateRefs true",
    detail: "O rebase passa a atualizar as branches intermediárias junto.",
    titleClassName: "text-sm font-semibold text-gh-blue font-mono",
  },
  {
    id: "team-check-delete-branches",
    title: 'Ativar "Automatically delete head branches"',
    detail: 'Recomendado. O retarget também acontece ao clicar em "Delete branch" depois do merge.',
    titleClassName: "text-sm font-semibold text-gh-text",
  },
  {
    id: "team-check-ci",
    title: "CI em PRs cuja base não é a main",
    detail: "Tire os filtros branches: [main] dos workflows de pull_request.",
    titleClassName: "text-sm font-semibold text-gh-text",
  },
  {
    id: "team-check-titles",
    title: "Títulos [1/N] e tabela da stack",
    detail: "Padronize o título e a tabela de navegação na descrição.",
    titleClassName: "text-sm font-semibold text-gh-text",
  },
  {
    id: "team-check-policy",
    title: "Review de baixo para cima e política de merge",
    detail: "Combine a ordem de review e merge, e qual método o time usa.",
    titleClassName: "text-sm font-semibold text-gh-text",
  },
];

const CLOSING_LINKS: readonly ClosingLink[] = [
  {
    id: "closing-link-github-docs",
    label: "Stacked pull requests",
    href: "https://docs.github.com/en/pull-requests/reference/stacked-pull-requests",
  },
  {
    id: "closing-link-update-refs",
    label: "git rebase --update-refs",
    href: "https://git-scm.com/docs/git-rebase#Documentation/git-rebase.txt---update-refs",
  },
  {
    id: "closing-link-git-spice",
    label: "git-spice",
    href: "https://abhinav.github.io/git-spice/",
  },
];

export function SlideClosing() {
  return (
    <Slide>
      <div className="flex flex-col gap-3">
        <SlideHeader
          className="mb-0"
          eyebrow="Encerramento"
          title="Para levar"
          subtitle="Três decisões, um checklist para o time e onde ler mais."
        />

        <div className="grid grid-cols-3 gap-3">
          {TAKEAWAYS.map((takeaway) => (
            <div key={takeaway.id} className="gh-box-subtle p-3.5">
              <div className="flex items-center gap-2 pb-1.5">
                <span className="font-mono text-xs text-gh-blue">{takeaway.index}</span>
                <h3 className="text-sm font-semibold text-gh-text">{takeaway.title}</h3>
              </div>
              <p className="text-sm text-gh-muted leading-snug">{takeaway.body}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-7 gh-box overflow-hidden">
            <div className="gh-box-header flex items-center gap-2">
              <CheckIcon size={14} className="text-gh-green shrink-0" />
              <span className="text-sm font-semibold text-gh-text">Checklist do time</span>
            </div>
            <ul>
              {TEAM_CHECKS.map((item) => (
                <li
                  key={item.id}
                  className="px-4 py-2 border-t border-gh-border first:border-t-0"
                >
                  <div className={item.titleClassName}>{item.title}</div>
                  <p className="text-sm text-gh-muted leading-snug">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-5 flex flex-col gap-3">
            <div className="gh-box overflow-hidden">
              <div className="gh-box-header flex items-center gap-2">
                <BookIcon size={14} className="text-gh-blue shrink-0" />
                <span className="text-sm font-semibold text-gh-text">Para ler depois</span>
              </div>
              <ul>
                {CLOSING_LINKS.map((link) => (
                  <li key={link.id} className="px-4 py-2 border-t border-gh-border first:border-t-0">
                    <a
                      id={link.id}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold text-gh-blue"
                    >
                      {link.label}
                    </a>
                    <p className="text-xs font-mono text-gh-muted break-all leading-snug">{link.href}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="gh-box border-gh-green/50 px-4 py-3 flex items-center gap-3">
              <GitBranchIcon size={16} fill="currentColor" className="text-gh-green shrink-0" />
              <div>
                <p className="text-xl font-bold text-gh-text">Perguntas?</p>
                <p className="text-sm text-gh-muted leading-snug">
                  O checklist e os links ficam na tela. Pode fotografar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <aside className="notes">
        <p>
          Feche com três decisões. Primeira: PRs pequenos, cada um com um propósito, revisados de
          baixo para cima. Segunda: o método de merge muda o trabalho da stack. Merge commit preserva
          os SHAs e a pilha segue. Squash e rebase exigem restack. Quem puder, deixa o stacked PRs
          nativo do GitHub, o gh stack, fazer isso. Terceira: stack tem custo. Vale quando a fila de
          review é o gargalo, não como padrão para qualquer mudança.
        </p>
        <p>
          O checklist é estático, para o time levar. Ativar git config --global rebase.updateRefs
          true. Ligar Automatically delete head branches é o caminho recomendado, e o retarget também
          acontece quando alguém clica em Delete branch depois do merge. Workflows de CI precisam
          rodar em PRs cuja base não é a main: tirar o filtro branches main do pull_request.
          Padronizar títulos com 1/N e a tabela da stack na descrição. Combinar review e merge de
          baixo para cima, e uma política de merge.
        </p>
        <p>
          Links na tela: a referência de stacked pull requests do GitHub, a documentação do git rebase
          --update-refs, e o git-spice. Depois, abrir para perguntas. Se alguém quiser ver epic
          branch, PRs em série, patch series ou feature flags, os simuladores estão abaixo do slide
          &ldquo;Alternativas ao PR gigante&rdquo;: pressione O e escolha o slide.
        </p>
      </aside>
    </Slide>
  );
}
