export type ExampleStackLayer = {
  readonly number: number;
  readonly title: string;
  readonly head: string;
  readonly base: string;
  readonly purpose: string;
};

export const EXAMPLE_STACK_REPO_URL = "https://github.com/Tamicktom/apresentacao-stacked-prs";

//* GitHub gives the stack its own number (3), so the third PR is #4
export const EXAMPLE_STACK_URL = `${EXAMPLE_STACK_REPO_URL}/stack/3`;

//* Real PRs of this repository, from the bottom of the stack to the top
export const EXAMPLE_STACK: readonly ExampleStackLayer[] = [
  {
    number: 1,
    title: "Dados da stack de exemplo",
    head: "feat/example-stack-data",
    base: "master",
    purpose: "Tipos e dados das três camadas. Nada muda na tela.",
  },
  {
    number: 2,
    title: "Slide da stack de exemplo",
    head: "feat/example-stack-slide",
    base: "feat/example-stack-data",
    purpose: "O componente que lê os dados da camada 1. Ainda fora do deck.",
  },
  {
    number: 4,
    title: "Slide no deck e na documentação",
    head: "feat/example-stack-deck",
    base: "feat/example-stack-slide",
    purpose: "Registra o slide no App.tsx. É aqui que o público passa a ver.",
  },
];

export function getPullRequestUrl(layer: ExampleStackLayer): string {
  return `${EXAMPLE_STACK_REPO_URL}/pull/${layer.number}`;
}
