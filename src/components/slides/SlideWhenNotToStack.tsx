//* Libraries imports
import { Slide } from "@revealjs/react";

//* Components imports
import { GitBranchIcon, PrOpenIcon } from "../icons/Octicons";
import { SlideHeader } from "../ui/SlideHeader";

type TradeOffItem = {
  readonly title: string;
  readonly detail: string;
};

const OPERATIONAL_COSTS: readonly TradeOffItem[] = [
  {
    title: "Rebases e force-pushes frequentes:",
    detail: "alterar a base exige atualizar todas as branches acima.",
  },
  {
    title: "CI multiplicado:",
    detail: "cada restack dispara pipelines de novo em todos os PRs da pilha.",
  },
  {
    title: "Carga cognitiva no review:",
    detail: "quem revisa precisa saber a ordem das camadas e acompanhar o contexto.",
  },
];

const WHEN_TO_AVOID: readonly TradeOffItem[] = [
  {
    title: "Mudança pequena ou isolada:",
    detail: "se cabe em um único PR claro, empilhar só gera trabalho extra.",
  },
  {
    title: "Stacks longas que apodrecem:",
    detail: "acima de 3 ou 4 camadas, o drift contra a main multiplica conflitos.",
  },
  {
    title: "Time sem ritmo de revisão:",
    detail: "a pilha só anda quando o PR da base recebe review rápido.",
  },
];

export function SlideWhenNotToStack() {
  return (
    <Slide>
      <SlideHeader
        className="mb-4"
        eyebrow="Trade-offs"
        eyebrowColorClass="text-gh-yellow"
        title="Custos e quando não usar"
        subtitle="Empilhar PRs reduz o tamanho de cada revisão, mas transfere coordenação para o fluxo do time."
      />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-7 flex flex-col gap-4">
          <div className="gh-box overflow-hidden">
            <div className="gh-box-header flex items-center justify-between">
              <span className="text-sm font-semibold text-gh-text">Custos operacionais</span>
              <span className="gh-pill bg-gh-yellow/15 text-gh-yellow border border-gh-yellow/40 font-mono">
                Manutenção
              </span>
            </div>
            <ul className="p-4 space-y-2.5 text-sm text-gh-text leading-snug">
              {OPERATIONAL_COSTS.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5">
                  <span className="text-gh-yellow font-bold mt-0.5">•</span>
                  <span>
                    <strong className="text-gh-text">{item.title}</strong>{" "}
                    <span className="text-gh-muted">{item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="gh-box overflow-hidden">
            <div className="gh-box-header flex items-center justify-between">
              <span className="text-sm font-semibold text-gh-text">Quando não vale a pena</span>
              <span className="gh-pill bg-gh-red/15 text-gh-red border border-gh-red/40 font-mono">
                Evite stack
              </span>
            </div>
            <ul className="p-4 space-y-2.5 text-sm text-gh-text leading-snug">
              {WHEN_TO_AVOID.map((item) => (
                <li key={item.title} className="flex items-start gap-2.5">
                  <span className="text-gh-red font-bold mt-0.5">•</span>
                  <span>
                    <strong className="text-gh-text">{item.title}</strong>{" "}
                    <span className="text-gh-muted">{item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="col-span-5 flex flex-col gap-4">
          <div className="gh-box border-gh-yellow/50 overflow-hidden flex-1 flex flex-col justify-between">
            <div>
              <div className="gh-box-header flex items-center gap-2 text-sm font-semibold text-gh-text">
                <GitBranchIcon size={15} fill="currentColor" className="text-gh-yellow shrink-0" />
                <span>E se pedirem para refazer o PR #1?</span>
              </div>
              <div className="p-4 space-y-2.5 text-sm text-gh-text leading-snug">
                <p>
                  Corrija a base (<span className="gh-branch-ref">feat/db</span>) e faça restack das
                  camadas acima.
                </p>
                <p className="text-gh-muted">
                  Se o desenho mudou demais,{" "}
                  <strong className="text-gh-text">descarte e refaça os PRs de cima</strong> — muitas
                  vezes custa menos do que resolver conflitos em cascata.
                </p>
              </div>
            </div>
            <div className="px-4 py-2.5 bg-gh-card border-t border-gh-border font-mono text-xs text-gh-muted flex items-center justify-between">
              <span>feat/db (ajustado) → main</span>
              <span className="text-gh-yellow">restack ou refazer #2/#3</span>
            </div>
          </div>

          <div className="gh-box border-gh-blue/50 overflow-hidden flex-1 flex flex-col justify-between">
            <div>
              <div className="gh-box-header flex items-center gap-2 text-sm font-semibold text-gh-text">
                <PrOpenIcon size={15} className="text-gh-blue shrink-0" />
                <span>Quando mergear a base na main?</span>
              </div>
              <div className="p-4 space-y-2.5 text-sm text-gh-text leading-snug">
                <p>
                  A vantagem da stack é <strong className="text-gh-blue">adiar o merge</strong> da base
                  enquanto o desenho ainda muda, ajustando com restack.
                </p>
                <p className="text-gh-muted">
                  Mergear o PR #1 cedo tem o risco da feature flag: descobrir{" "}
                  <strong className="text-gh-text">multi-moeda</strong> depois exige migration
                  extra. Integre quando a base estiver estável.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <aside className="notes">
        <p>
          Nenhuma técnica é gratuita. Empilhar PRs reduz o atrito de revisão, mas adiciona custos
          operacionais que precisam ficar claros antes de o time adotar o fluxo.
        </p>
        <p>
          Custos no dia a dia: cada ajuste na base gera rebases e force-pushes nas camadas de cima.
          Em times com pipelines lentos ou caros, o CI roda de novo em todos os PRs da pilha a cada
          restack. Além disso, o revisor tem uma carga cognitiva extra: precisa entender em que ordem
          ler os PRs e confiar no que vem nas camadas seguintes.
        </p>
        <p>
          Quando evitar: não crie stack para correções ou tarefas pequenas que cabem bem em um PR.
          Evite também pilhas longas com cinco ou seis PRs abertos por semanas — elas acumulam drift
          em relação à main e viram uma fonte constante de conflitos. E o pré-requisito mais
          importante é a cultura de revisão: a stack só anda se o PR da base for revisado rápido; se
          o PR #1 ficar parado dias, tudo acima dele envelhece junto.
        </p>
        <p>
          Pergunta comum: e se o revisor pedir para refazer o design do PR #1 quando #2 e #3 já
          estão prontos? O fluxo padrão é corrigir a base e rodar restack. Mas vale ser pragmático:
          se a mudança de contrato for profunda, muitas vezes é mais barato jogar fora as branches
          superiores e reescrever usando a nova base do que brigar com conflitos commit por commit.
        </p>
        <p>
          Por fim, atenção ao momento de mergear a base. Às vezes se diz que o grande ganho é
          mergear o PR #1 logo para a main, mas isso carrega o mesmo problema de mergear código
          parcial atrás de feature flag: se durante a construção da UI aparecer um requisito de
          multi-moeda e a tabela orders já estiver em produção, você terá que abrir novas migrations
          e PRs corretivos. A vantagem real da stack é poder segurar o merge da base enquanto o
          desenho ainda está em movimento, validar o contrato ponta a ponta, corrigir com restack e
          só mergear cedo quando a base estiver realmente estável.
        </p>
      </aside>
    </Slide>
  );
}
