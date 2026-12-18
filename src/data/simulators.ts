//* Simulator 1 — building a stack

export type Sim1Step = {
  step: 1 | 2 | 3;
  branch: string;
  base: string;
  prNum: string;
  title: string;
  commitHash: string;
  commitMsg: string;
  lines: string;
  files: string;
  color: string;
  cmds: readonly string[];
};

export const SIM1_STEPS: readonly Sim1Step[] = [
  {
    step: 1,
    branch: "feat/db",
    base: "main",
    prNum: "#101",
    title: "[1/3] feat: criar schema de pedidos",
    commitHash: "a1b2c3",
    commitMsg: "feat(db): add orders table migration",
    lines: "+140 -0",
    files: "2 arquivos",
    color: "#3fb950",
    cmds: [
      "git checkout -b feat/db main",
      'git commit -m "feat(db): add orders table migration"',
      "git push -u origin feat/db",
      'gh pr create --base main --title "[1/3] feat: DB schema"',
    ],
  },
  {
    step: 2,
    branch: "feat/api",
    base: "feat/db",
    prNum: "#102",
    title: "[2/3] feat: endpoint POST /orders",
    commitHash: "d4e5f6",
    commitMsg: "feat(api): create POST /orders handler",
    lines: "+300 -12",
    files: "3 arquivos",
    color: "#58a6ff",
    cmds: [
      "git checkout -b feat/api feat/db",
      'git commit -m "feat(api): create POST /orders handler"',
      "git push -u origin feat/api",
      'gh pr create --base feat/db --title "[2/3] feat: API endpoint"',
    ],
  },
  {
    step: 3,
    branch: "feat/ui",
    base: "feat/api",
    prNum: "#103",
    title: "[3/3] feat: tela de checkout",
    commitHash: "g7h8i9",
    commitMsg: "feat(ui): add CheckoutForm component",
    lines: "+380 -8",
    files: "3 arquivos",
    color: "#a371f7",
    cmds: [
      "git checkout -b feat/ui feat/api",
      'git commit -m "feat(ui): add CheckoutForm component"',
      "git push -u origin feat/ui",
      'gh pr create --base feat/api --title "[3/3] feat: Checkout UI"',
    ],
  },
];

//* Simulator 2 — cascade rebase

export type Sim2Step = 0 | 1 | 2 | 3;

//* Simulator 3 — reviewer view

export type Sim3PrId = 1 | 2 | 3;

export type Sim3BaseMode = "correct" | "wrong";

export type Sim3File = {
  path: string;
  layer: string;
  color: string;
  add: number;
  del: number;
  snippet: string;
};

export type Sim3MetaEntry = {
  num: string;
  title: string;
  head: string;
  correctBase: string;
  commitsCorrect: number;
  commitsWrong: number;
};

export const SIM3_META: Record<Sim3PrId, Sim3MetaEntry> = {
  1: {
    num: "#101",
    title: "[1/3] feat: criar schema de pedidos",
    head: "feat/db",
    correctBase: "main",
    commitsCorrect: 1,
    commitsWrong: 1,
  },
  2: {
    num: "#102",
    title: "[2/3] feat: endpoint POST /orders",
    head: "feat/api",
    correctBase: "feat/db",
    commitsCorrect: 1,
    commitsWrong: 2,
  },
  3: {
    num: "#103",
    title: "[3/3] feat: tela de checkout",
    head: "feat/ui",
    correctBase: "feat/api",
    commitsCorrect: 1,
    commitsWrong: 3,
  },
};

export const SIM3_FILES_DB: readonly Sim3File[] = [
  {
    path: "db/migrations/004_create_orders.sql",
    layer: "PR #1 (DB)",
    color: "#3fb950",
    add: 85,
    del: 0,
    snippet: "+ CREATE TABLE orders (id UUID PRIMARY KEY, total_cents INT NOT NULL);",
  },
  {
    path: "src/models/order.model.ts",
    layer: "PR #1 (DB)",
    color: "#3fb950",
    add: 55,
    del: 0,
    snippet: "+ export interface OrderEntity { id: string; totalCents: number; }",
  },
];

export const SIM3_FILES_API: readonly Sim3File[] = [
  {
    path: "src/routes/orders.controller.ts",
    layer: "PR #2 (API)",
    color: "#58a6ff",
    add: 168,
    del: 4,
    snippet: '+ router.post("/orders", validateOrder, createOrderHandler);',
  },
  {
    path: "src/services/orders.service.ts",
    layer: "PR #2 (API)",
    color: "#58a6ff",
    add: 132,
    del: 8,
    snippet: "+ export async function createOrder(dto: CreateOrderDTO) { ... }",
  },
];

export const SIM3_FILES_UI: readonly Sim3File[] = [
  {
    path: "src/components/CheckoutForm.tsx",
    layer: "PR #3 (UI)",
    color: "#a371f7",
    add: 318,
    del: 6,
    snippet: "+ export function CheckoutForm({ onSubmit }: Props) { ... }",
  },
  {
    path: "src/hooks/useCreateOrder.ts",
    layer: "PR #3 (UI)",
    color: "#a371f7",
    add: 62,
    del: 2,
    snippet: '+ return useMutation((payload) => api.post("/orders", payload));',
  },
];

//* Simulator 4 — merge flow

export type MergeStrategy = "merge" | "rebase" | "squash" | "native";

export type MergePR = {
  id: number;
  title: string;
  head: string;
  base: string;
  ownLines: number;
  status: "ready" | "merged";
  branchDeleted: boolean;
  previousBase?: string;
  autoRebased?: boolean;
};

export type MergeBranch = {
  /** Ids of the PRs whose code is in the branch. */
  layers: readonly number[];
  /** Subset of `layers` that the open stack shares by commit SHA (squash and rebase create new SHAs). */
  sharedLayers: readonly number[];
};

export type MergeFeedback = {
  type: "info" | "success" | "warning" | "error";
  text: string;
};

export type MergeSimState = {
  strategy: MergeStrategy;
  prs: MergePR[];
  branches: Record<string, MergeBranch>;
  mainHistory: string[];
  logs: string[];
  feedback: MergeFeedback;
};

export type MergeSimAction =
  | { type: "SET_STRATEGY"; strategy: MergeStrategy }
  | { type: "TRY_MERGE"; prId: number }
  | { type: "DELETE_BRANCH"; prId: number }
  | { type: "SYNC_STACK"; prId: number }
  | { type: "RESET" };
