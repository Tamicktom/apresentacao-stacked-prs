//* Libraries imports
import { Fragment } from "react";
import { Slide } from "@revealjs/react";

//* Components imports
import { SearchIcon, ShieldCheckIcon, StackIcon, ZapIcon } from "../icons/Octicons";
import { SlideHeader } from "../ui/SlideHeader";

//* Data imports
import {
  STACKED_BENEFITS,
  type StackedBenefitIcon,
  type TextSegment,
} from "../../data/slides";

function BenefitIcon(props: { icon: StackedBenefitIcon }) {
  switch (props.icon) {
    case "zap":
      return <ZapIcon size={15} className="shrink-0" />;
    case "search":
      return <SearchIcon size={15} className="shrink-0" />;
    case "stack":
      return <StackIcon size={15} className="shrink-0" />;
    case "shield":
      return <ShieldCheckIcon size={15} className="shrink-0" />;
  }
}

function BenefitDescription(props: { segments: readonly TextSegment[] }) {
  return (
    <p className="text-sm text-gh-muted leading-snug">
      {props.segments.map((segment, index) =>
        segment.className ? (
          <span key={index} className={segment.className}>
            {segment.text}
          </span>
        ) : (
          <Fragment key={index}>{segment.text}</Fragment>
        ),
      )}
    </p>
  );
}

export function SlideWhatAreStackedPRs() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="Fundamento"
        title="O que são Stacked PRs?"
        subtitle={
          <>
            Uma <strong className="text-gh-text">cadeia de PRs pequenos e dependentes</strong>, onde
            cada PR usa a branch do PR anterior como <span className="gh-branch-ref">base branch</span>.
          </>
        }
      />

      <div className="gh-box-subtle p-5 mb-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex-1 bg-gh-bg border border-gh-purple/60 rounded-md p-3.5 text-center">
            <div className="text-xs font-mono text-gh-purple mb-1">PR #3 • Camada 3</div>
            <div className="font-semibold text-gh-text text-base">Frontend (UI)</div>
            <div className="text-xs font-mono text-gh-muted mt-1">
              base: <span className="text-gh-blue">feat/api</span>
            </div>
          </div>

          <div className="text-gh-purple font-mono text-lg font-bold px-1">→</div>

          <div className="flex-1 bg-gh-bg border border-gh-blue/60 rounded-md p-3.5 text-center">
            <div className="text-xs font-mono text-gh-blue mb-1">PR #2 • Camada 2</div>
            <div className="font-semibold text-gh-text text-base">Endpoint (API)</div>
            <div className="text-xs font-mono text-gh-muted mt-1">
              base: <span className="text-gh-blue">feat/db</span>
            </div>
          </div>

          <div className="text-gh-blue font-mono text-lg font-bold px-1">→</div>

          <div className="flex-1 bg-gh-bg border border-gh-green/60 rounded-md p-3.5 text-center">
            <div className="text-xs font-mono text-gh-green mb-1">PR #1 • Camada 1</div>
            <div className="font-semibold text-gh-text text-base">Schema (DB)</div>
            <div className="text-xs font-mono text-gh-muted mt-1">
              base: <span className="text-gh-blue">main</span>
            </div>
          </div>

          <div className="text-gh-green font-mono text-lg font-bold px-1">→</div>

          <div className="flex-1 bg-gh-bg border border-gh-border rounded-md p-3.5 text-center">
            <div className="text-xs font-mono text-gh-muted mb-1">Base raiz</div>
            <div className="gh-branch-ref">main</div>
            <div className="text-xs text-gh-muted mt-1.5">Código em produção</div>
          </div>
        </div>
        <p className="text-center text-sm text-gh-muted mt-3">
          A seta <span className="font-mono text-gh-text">→</span> significa &quot;é mergeado em&quot;.
          Cada PR mostra no diff <strong className="text-gh-blue">apenas</strong> as próprias
          alterações.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {STACKED_BENEFITS.map((benefit) => (
          <div key={benefit.title} className="gh-box-subtle p-4">
            <div className={`flex items-center gap-2 mb-2 ${benefit.titleClassName}`}>
              <BenefitIcon icon={benefit.icon} />
              <span>{benefit.title}</span>
            </div>
            <BenefitDescription segments={benefit.description} />
          </div>
        ))}
      </div>

      <aside className="notes">
        <p>
          Stacked PRs dividem uma feature grande em PRs pequenos e encadeados: o PR #1 aponta para a
          main, o PR #2 usa a branch do PR #1 como base, e o PR #3 usa a branch do PR #2. A seta
          head → base usada em todo o deck indica o sentido do merge.
        </p>
        <p>
          Como o GitHub calcula o diff em relação à base branch escolhida, cada revisor enxerga
          somente o código daquela camada — sem repetir os arquivos das camadas de baixo.
        </p>
        <p>
          Dois pontos de cautela nos benefícios: em &ldquo;Entrega incremental&rdquo;, a vantagem
          real é poder escolher entre adiar o merge da base enquanto o desenho ainda está mudando
          (ajustando via restack) ou integrar a base cedo quando o contrato já está estável. E em
          &ldquo;Reverts menores&rdquo;, um PR pequeno é mais fácil de entender ao reverter, mas
          sempre exige verificar as camadas acima — reverter a base quebra o que depende dela.
        </p>
      </aside>
    </Slide>
  );
}
