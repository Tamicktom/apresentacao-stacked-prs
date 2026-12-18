//* Libraries imports
import { Slide } from "@revealjs/react";

//* Components imports
import { EyeIcon, InfoIcon, OctocatIcon, PencilIcon } from "../icons/Octicons";
import { SlideHeader } from "../ui/SlideHeader";

export function SlideCodeReview() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="Colaboração"
        title="Como fazer code review de stacked PRs"
        subtitle="Autor e revisor precisam seguir o mesmo contrato visual no GitHub."
      />

      <div className="grid grid-cols-2 gap-6">
        <div className="gh-box flex flex-col justify-between overflow-hidden">
          <div>
            <div className="gh-box-header flex items-center gap-2 text-sm font-semibold text-gh-text">
              <PencilIcon size={15} className="text-gh-blue shrink-0" />
              <span>Para o autor</span>
            </div>
            <div className="p-5">
              <ul className="space-y-2.5 text-sm text-gh-text mb-4">
                <li className="flex items-start gap-2">
                  <span className="text-gh-blue font-bold">1.</span>
                  <span>
                    <strong>Títulos numerados:</strong> prefixe com{" "}
                    <code className="font-mono text-xs bg-gh-card px-1.5 py-0.5 rounded border border-gh-border">
                      [1/3]
                    </code>
                    ,{" "}
                    <code className="font-mono text-xs bg-gh-card px-1.5 py-0.5 rounded border border-gh-border">
                      [2/3]
                    </code>
                    ,{" "}
                    <code className="font-mono text-xs bg-gh-card px-1.5 py-0.5 rounded border border-gh-border">
                      [3/3]
                    </code>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gh-blue font-bold">2.</span>
                  <span>
                    <strong>Base correta:</strong> aponte cada PR para a branch anterior, não para{" "}
                    <span className="gh-branch-ref">main</span>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gh-blue font-bold">3.</span>
                  <span>
                    <strong>Tabela da stack:</strong> inclua a lista de camadas na descrição de cada
                    PR.
                  </span>
                </li>
              </ul>

              <div className="bg-gh-card border border-gh-border rounded-md p-3 font-mono text-xs">
                <div className="text-gh-muted mb-1.5 font-sans text-xs font-semibold">
                  Descrição do PR (Markdown):
                </div>
                <div className="space-y-1 text-gh-muted">
                  <div>| Stack | PR | Status |</div>
                  <div>|---|---|---|</div>
                  <div className="text-gh-green">| 1/3 | #101 feat: DB schema | Approved |</div>
                  <div className="text-gh-blue font-semibold">
                    | 2/3 | #102 feat: API endpoint (atual) | In review |
                  </div>
                  <div className="text-gh-purple">| 3/3 | #103 feat: Checkout UI | Draft |</div>
                </div>
              </div>
            </div>
          </div>

          <div className="px-5 py-3 bg-gh-card border-t border-gh-border text-sm text-gh-muted flex items-center gap-2.5">
            <InfoIcon size={15} className="text-gh-blue shrink-0" />
            <span>
              <strong className="text-gh-text">Dica:</strong> o botão{" "}
              <span className="gh-btn py-0 px-2 text-xs">Edit</span> ao lado do título troca a base
              branch em dois cliques.
            </span>
          </div>
        </div>

        <div className="gh-box flex flex-col justify-between overflow-hidden">
          <div>
            <div className="gh-box-header flex items-center gap-2 text-sm font-semibold text-gh-text">
              <EyeIcon size={15} className="text-gh-purple shrink-0" />
              <span>Para o revisor</span>
            </div>
            <div className="p-5">
              <ul className="space-y-4 text-sm text-gh-text">
                <li className="flex items-start gap-2.5">
                  <span className="gh-pill bg-gh-purple/15 text-gh-purple border border-gh-purple/40 font-mono shrink-0 mt-0.5">
                    Bottom-up
                  </span>
                  <span>
                    <strong>Revise de baixo para cima:</strong> comece por{" "}
                    <code className="font-mono text-xs">[1/3]</code>, depois{" "}
                    <code className="font-mono text-xs">[2/3]</code> e{" "}
                    <code className="font-mono text-xs">[3/3]</code>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="gh-pill bg-gh-yellow/15 text-gh-yellow border border-gh-yellow/40 font-mono shrink-0 mt-0.5">
                    Base
                  </span>
                  <span>
                    <strong>Valide o cabeçalho antes do diff:</strong> confira{" "}
                    <span className="gh-branch-ref">feat/ui</span> →{" "}
                    <span className="gh-branch-ref">feat/api</span>; se estiver em{" "}
                    <span className="gh-branch-ref gh-branch-ref-danger">main</span>, avise o autor.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="gh-pill bg-gh-green/15 text-gh-green border border-gh-green/40 font-mono shrink-0 mt-0.5">
                    Escopo
                  </span>
                  <span>
                    <strong>Foque na camada atual:</strong> não peça código da UI no PR do banco.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="px-5 py-3 bg-gh-card border-t border-gh-border text-sm text-gh-muted flex items-center gap-2.5">
            <OctocatIcon size={15} fill="currentColor" className="text-gh-green shrink-0" />
            <span>
              No suporte nativo (<code className="font-mono text-xs text-gh-text">gh stack</code>), o
              mapa da stack aparece automaticamente no merge box.
            </span>
          </div>
        </div>
      </div>

      <aside className="notes">
        <p>
          O sucesso de Stacked PRs depende menos de comandos e mais de combinar convenções entre
          autor e revisor.
        </p>
        <p>
          Do lado do autor: numerar os títulos com [1/3], [2/3] e [3/3] deixa a ordem clara na lista
          de PRs; conferir a base branch impede que o diff de camadas anteriores vaze; e incluir uma
          tabela de navegação na descrição ajuda o revisor a saltar entre camadas (no modo manual;
          ferramentas como git-spice, Graphite e o suporte nativo gh stack geram essa navegação
          automaticamente). Se o autor abrir um PR apontando para main por engano, basta clicar em
          Edit ao lado do título para corrigir a base em dois cliques.
        </p>
        <p>
          Do lado do revisor: revise sempre de baixo para cima, pois mudanças na base alteram as
          camadas acima. Antes de abrir Files changed, bata o olho no cabeçalho para validar se a
          base branch está correta. Por fim, mantenha o feedback focado na camada atual, sabendo que
          as camadas seguintes já estão (ou estarão) na mesma pilha.
        </p>
      </aside>
    </Slide>
  );
}
