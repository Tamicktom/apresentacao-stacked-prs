//* Libraries imports
import { Slide } from "@revealjs/react";

//* Components imports
import { CodeIcon, EyeIcon, StackIcon } from "../icons/Octicons";
import { SlideHeader } from "../ui/SlideHeader";

//* Data imports
import { EXAMPLE_STACK, EXAMPLE_STACK_URL, getPullRequestUrl } from "../../data/exampleStack";

const EXPLORE_COMMANDS = [
  { command: "gh pr diff 2", comment: "só a camada do meio" },
  { command: "gh pr checkout 4", comment: "o topo traz tudo" },
  { command: "git log --oneline -3", comment: "um commit por camada" },
] as const;

const REVIEW_STEPS = [
  "Abra o PR #1 e confira a base antes do diff.",
  "Suba para o #2: os dados do #1 não aparecem no diff.",
  "No #4, só sobra o registro no deck. O número 3 é o da própria stack.",
] as const;

export function SlideExampleStack() {
  return (
    <Slide>
      <SlideHeader
        eyebrow="Apêndice • Exemplo real"
        eyebrowColorClass="text-gh-green"
        title="Este slide chegou aqui em uma stack"
        subtitle="Três PRs do repositório desta apresentação, cada um com a base na branch de baixo."
      />

      <div className="grid grid-cols-12 gap-5">
        <div className="col-span-7 gh-box overflow-hidden">
          <div className="gh-box-header flex items-center gap-2 text-sm font-semibold text-gh-text">
            <StackIcon size={14} className="text-gh-blue shrink-0" />
            <span>A stack, da base ao topo</span>
          </div>
          <ol>
            {EXAMPLE_STACK.map((layer) => (
              <li
                key={layer.number}
                className="px-4 py-3.5 border-t border-gh-border first:border-t-0"
              >
                <a
                  href={getPullRequestUrl(layer)}
                  target="_blank"
                  rel="noreferrer"
                  className="text-base font-semibold text-gh-blue"
                >
                  #{layer.number} {layer.title}
                </a>
                <p className="text-sm text-gh-muted leading-snug mt-1 mb-2">{layer.purpose}</p>
                <span className="gh-branch-ref">
                  {layer.head} → {layer.base}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="col-span-5 flex flex-col gap-5">
          <div className="gh-box overflow-hidden">
            <div className="gh-box-header flex items-center gap-2 text-sm font-semibold text-gh-text">
              <EyeIcon size={14} className="text-gh-green shrink-0" />
              <span>Como ler</span>
            </div>
            <ol className="p-4 space-y-2 text-sm text-gh-muted leading-snug list-decimal list-inside">
              {REVIEW_STEPS.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="gh-box overflow-hidden">
            <div className="gh-box-header flex items-center gap-2 text-sm font-semibold text-gh-text">
              <CodeIcon size={14} className="text-gh-blue shrink-0" />
              <span>No terminal, dentro do clone</span>
            </div>
            <ul className="p-4 space-y-2 font-mono text-xs">
              {EXPLORE_COMMANDS.map((item) => (
                <li key={item.command}>
                  <span className="text-gh-blue">{item.command}</span>{" "}
                  <span className="text-gh-muted"># {item.comment}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={EXAMPLE_STACK_URL}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-mono text-gh-blue break-all"
          >
            {EXAMPLE_STACK_URL.replace("https://", "")}
          </a>
        </div>
      </div>

      <aside className="notes">
        <p>
          Slide de apoio para as perguntas. Os três PRs são reais e públicos: o primeiro traz os
          dados, o segundo o componente e o terceiro coloca o slide no deck. Abra o #2 no navegador e
          mostre que o diff só tem o componente, porque a base dele é a branch do #1, e não a master.
        </p>
      </aside>
    </Slide>
  );
}
