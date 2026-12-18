//* Libraries imports
import { Fragment, useEffect, useReducer, useRef } from "react";
import type { MouseEvent } from "react";
import { Slide } from "@revealjs/react";

//* Components imports
import { CheckIcon, GitBranchIcon, PrMergedIcon } from "../icons/Octicons";

//* Data imports
import type {
  MergeFeedback,
  MergePR,
  MergeSimAction,
  MergeSimState,
  MergeStrategy,
} from "../../data/simulators";

const STRATEGY_OPTIONS: readonly { id: MergeStrategy; label: string }[] = [
  { id: "merge", label: "Merge commit" },
  { id: "rebase", label: "Rebase" },
  { id: "squash", label: "Squash" },
  { id: "native", label: "gh stack (nativo)" },
];

const STRATEGY_BADGE: Record<MergeStrategy, string> = {
  merge: "Create a merge commit",
  rebase: "Rebase and merge",
  squash: "Squash and merge",
  native: "GitHub nativo (gh stack)",
};

const FEEDBACK_CLASS: Record<MergeFeedback["type"], string> = {
  info: "bg-gh-blue/10 border-gh-blue/40 text-gh-text",
  success: "bg-gh-green/15 border-gh-green/40 text-gh-text",
  warning: "bg-gh-yellow/15 border-gh-yellow/50 text-gh-text",
  error: "bg-gh-red/15 border-gh-red/50 text-gh-text",
};

const FEEDBACK_BADGE_CLASS: Record<MergeFeedback["type"], string> = {
  info: "bg-gh-blue/20 text-gh-blue border-gh-blue/40",
  success: "bg-gh-green/20 text-gh-green border-gh-green/40",
  warning: "bg-gh-yellow/20 text-gh-yellow border-gh-yellow/50",
  error: "bg-gh-red/20 text-gh-red border-gh-red/50",
};

const FEEDBACK_LABEL: Record<MergeFeedback["type"], string> = {
  info: "Guia",
  success: "OK",
  warning: "Atenção",
  error: "Fora da main",
};

function formatPrList(prs: readonly MergePR[]): string {
  const labels = prs.map((item) => `PR #${item.id}`);
  if (labels.length <= 1) {
    return labels[0] ?? "";
  }
  return `${labels.slice(0, -1).join(", ")} e ${labels[labels.length - 1]}`;
}

function createInitialFeedback(strategy: MergeStrategy): MergeFeedback {
  switch (strategy) {
    case "merge":
      return {
        type: "info",
        text: 'Create a merge commit preserva os SHAs. Siga #1 → "Delete branch" → #2, ou teste o PR #3 fora de ordem.',
      };
    case "rebase":
      return {
        type: "info",
        text: 'Rebase and merge gera novos SHAs no GitHub. Mergeie o #1 e clique em "Delete branch" para ver o rebase por patch-id.',
      };
    case "squash":
      return {
        type: "info",
        text: 'Squash and merge condensa o PR em um commit (S1). Mergeie o #1 e clique em "Delete branch" para ver o rebase --onto.',
      };
    case "native":
      return {
        type: "info",
        text: "GitHub nativo (gh stack): clique em qualquer PR para mergear as camadas abaixo atomicamente e rebasear o restante.",
      };
  }
}

function createInitialMergeState(strategy: MergeStrategy): MergeSimState {
  const initialLog =
    strategy === "native"
      ? `[${STRATEGY_BADGE[strategy]}] Stack aprovada. Mergear qualquer camada integra as de baixo atomicamente.`
      : `[${STRATEGY_BADGE[strategy]}] Stack aprovada. Teste de baixo para cima (#1 → #2 → #3) ou fora de ordem (#3).`;

  return {
    strategy,
    prs: [
      {
        id: 1,
        title: "[1/3] Schema do banco",
        head: "feat/db",
        base: "main",
        ownLines: 140,
        status: "ready",
        branchDeleted: false,
      },
      {
        id: 2,
        title: "[2/3] Endpoint da API",
        head: "feat/api",
        base: "feat/db",
        ownLines: 300,
        status: "ready",
        branchDeleted: false,
      },
      {
        id: 3,
        title: "[3/3] Tela de checkout",
        head: "feat/ui",
        base: "feat/api",
        ownLines: 380,
        status: "ready",
        branchDeleted: false,
      },
    ],
    branches: {
      main: { layers: [], sharedLayers: [] },
      "feat/db": { layers: [1], sharedLayers: [1] },
      "feat/api": { layers: [1, 2], sharedLayers: [1, 2] },
      "feat/ui": { layers: [1, 2, 3], sharedLayers: [1, 2, 3] },
    },
    mainHistory: ["m0 (prod)"],
    logs: [initialLog],
    feedback: createInitialFeedback(strategy),
  };
}

function union(a: readonly number[], b: readonly number[]): number[] {
  return Array.from(new Set([...a, ...b]));
}

// What GitHub shows in "Files changed": everything in head that base does not share by commit SHA.
function getPrLines(state: MergeSimState, pr: MergePR): number {
  const { sharedLayers } = state.branches[pr.base];
  return state.prs
    .filter((item) => state.branches[pr.head].layers.includes(item.id))
    .filter((item) => !sharedLayers.includes(item.id))
    .reduce((total, item) => total + item.ownLines, 0);
}

// The base already has the content, but under new SHAs (squash or rebase), so head repeats it.
function getNeedsRebase(state: MergeSimState, pr: MergePR): boolean {
  const { layers, sharedLayers } = state.branches[pr.base];
  return (
    pr.status === "ready" &&
    state.branches[pr.head].layers.some((id) => layers.includes(id) && !sharedLayers.includes(id))
  );
}

function getOpenBranchesFrom(state: MergeSimState, prId: number): string[] {
  return state.prs
    .filter((item) => item.status === "ready" && item.id >= prId)
    .map((item) => item.head);
}

function mergeIntoBranch(
  state: MergeSimState,
  heads: readonly string[],
  base: string,
  keepsShas: boolean,
): MergeSimState["branches"] {
  const target = state.branches[base];
  const incoming = heads.reduce<number[]>((all, head) => union(all, state.branches[head].layers), []);

  return {
    ...state.branches,
    [base]: {
      layers: union(target.layers, incoming),
      sharedLayers: keepsShas ? union(target.sharedLayers, incoming) : target.sharedLayers,
    },
  };
}

function tryMergeNative(state: MergeSimState, prId: number): MergeSimState {
  const toMerge = state.prs.filter((item) => item.status === "ready" && item.id <= prId);
  if (toMerge.length === 0) {
    return state;
  }

  const remaining = state.prs.filter((item) => item.status === "ready" && item.id > prId);
  const nextBasePr = remaining[0];
  const mergedList = formatPrList(toMerge);
  const newCommits = toMerge.map((item) => `PR #${item.id}`);

  const logs = [
    ...state.logs,
    toMerge.length > 1
      ? `gh stack: merge atômico de ${mergedList} em main (suporta merge, squash ou rebase).`
      : `gh stack: ${mergedList} integrado em main.`,
  ];

  let feedback: MergeFeedback;
  if (nextBasePr) {
    const remainingList = formatPrList(remaining);
    logs.push(
      `GitHub fez rebase automático de ${remainingList} e alterou a base do PR #${nextBasePr.id} para main.`,
    );
    feedback = {
      type: "success",
      text: `${mergedList} ${toMerge.length > 1 ? "integrados atomicamente" : "integrado"} em main. O GitHub rebaseou automaticamente ${remainingList} e mudou a base do PR #${nextBasePr.id} para main — nenhum restack manual.`,
    };
  } else {
    logs.push("Stack completa integrada em main sem restack manual.");
    feedback = {
      type: "success",
      text:
        toMerge.length > 1
          ? `Merge atômico de ${mergedList} concluído. Toda a stack está em main sem precisar de rebase manual.`
          : `${mergedList} integrado em main. Toda a stack foi concluída sem restack manual.`,
    };
  }

  return {
    ...state,
    branches: mergeIntoBranch(
      state,
      toMerge.map((item) => item.head),
      "main",
      true,
    ),
    prs: state.prs.map((item) => {
      if (item.status === "merged") {
        return item;
      }
      if (item.id <= prId) {
        return { ...item, status: "merged", base: "main", autoRebased: false };
      }
      return { ...item, base: item.id === nextBasePr?.id ? "main" : item.base, autoRebased: true };
    }),
    mainHistory: [...state.mainHistory, ...newCommits],
    logs,
    feedback,
  };
}

function askForRebase(state: MergeSimState, pr: MergePR): MergeSimState {
  const oldBase = pr.previousBase ?? "branch-anterior";

  if (state.strategy === "squash") {
    const tipBranch = getOpenBranchesFrom(state, pr.id).at(-1) ?? pr.head;
    return {
      ...state,
      feedback: {
        type: "warning",
        text: `O PR #${pr.id} ainda carrega os commits antigos de ${oldBase}, incompatíveis com o commit squash em ${pr.base}. Clique em "rebase --onto" primeiro.`,
      },
      logs: [
        ...state.logs,
        `PR #${pr.id} aguarda: git rebase --onto origin/${pr.base} ${oldBase} ${tipBranch}`,
      ],
    };
  }

  return {
    ...state,
    feedback: {
      type: "warning",
      text: `O PR #${pr.id} ainda carrega o commit antigo de ${oldBase} (SHA diferente do novo commit em ${pr.base}). Clique em "rebase --update-refs" primeiro.`,
    },
    logs: [
      ...state.logs,
      `PR #${pr.id} aguarda: git fetch origin && git rebase --update-refs origin/${pr.base}`,
    ],
  };
}

// Real GitHub behavior: the merge button always targets the PR's base branch, even when it is not main.
function mergeIntoOtherBranch(state: MergeSimState, pr: MergePR): MergeSimState {
  const basePr = state.prs.find((item) => item.head === pr.base);
  const merged: MergeSimState = {
    ...state,
    branches: mergeIntoBranch(state, [pr.head], pr.base, state.strategy === "merge"),
    prs: state.prs.map((item) => (item.id === pr.id ? { ...item, status: "merged" } : item)),
  };

  if (basePr?.status === "ready") {
    const before = getPrLines(state, basePr);
    const after = getPrLines(merged, basePr);
    return {
      ...merged,
      logs: [
        ...state.logs,
        `PR #${pr.id} (${pr.head}) mergeado em ${pr.base} (fora de ordem).`,
        "main não foi alterada — nada chegou em produção.",
        `Diff do PR #${basePr.id} (${basePr.head}) cresceu: +${before} → +${after} linhas.`,
      ],
      feedback: {
        type: "error",
        text: `O GitHub não bloqueia: o PR #${pr.id} entrou em ${pr.base}, não em main. Nada foi para produção e o PR #${basePr.id} cresceu para +${after} linhas (+${basePr.ownLines} próprias + ${after - basePr.ownLines} absorvidas).`,
      },
    };
  }

  return {
    ...merged,
    logs: [
      ...state.logs,
      `PR #${pr.id} (${pr.head}) mergeado em ${pr.base}, que já tinha sido mergeada.`,
      "main não foi alterada — o código ficou parado em uma branch antiga.",
    ],
    feedback: {
      type: "error",
      text: `${pr.base} já foi mergeada, mas não foi apagada, e o PR #${pr.id} ainda apontava para ela. O GitHub mostra "Merged", só que o código não chegou em main. Faltou o "Delete branch" antes.`,
    },
  };
}

function tryMerge(state: MergeSimState, prId: number): MergeSimState {
  const pr = state.prs.find((item) => item.id === prId);
  if (!pr || pr.status === "merged") {
    return state;
  }

  if (state.strategy === "native") {
    return tryMergeNative(state, prId);
  }

  if (getNeedsRebase(state, pr)) {
    return askForRebase(state, pr);
  }

  if (pr.base !== "main") {
    return mergeIntoOtherBranch(state, pr);
  }

  const commitTag =
    state.strategy === "merge"
      ? `M${pr.id} (#${pr.id})`
      : state.strategy === "rebase"
        ? `c${pr.id}' (novo SHA)`
        : `S${pr.id} (squash)`;

  const mergeLog =
    state.strategy === "merge"
      ? `PR #${pr.id} (${pr.head}) mergeado em main via merge commit (SHAs preservados).`
      : state.strategy === "rebase"
        ? `PR #${pr.id} (${pr.head}) mergeado em main via Rebase and merge (novo SHA c${pr.id}').`
        : `PR #${pr.id} (${pr.head}) mergeado em main via Squash and merge (commit S${pr.id}).`;

  const logs = [...state.logs, mergeLog];
  const branches = mergeIntoBranch(state, [pr.head], "main", state.strategy === "merge");
  const nextPr = state.prs.find((item) => item.status === "ready" && item.base === pr.head);
  const lines = getPrLines(state, pr);

  let feedback: MergeFeedback;
  if (nextPr) {
    logs.push(`${pr.head} ainda existe, e o PR #${nextPr.id} continua apontando para ela.`);
    feedback = {
      type: "info",
      text: `PR #${pr.id} integrado em main. Mas ${pr.head} ainda existe, e o PR #${nextPr.id} continua apontando para ela. Clique em "Delete branch" no PR #${pr.id}.`,
    };
  } else if (state.prs.some((item) => !branches.main.layers.includes(item.id))) {
    feedback = {
      type: "warning",
      text: `PR #${pr.id} integrado em main, mas ainda falta código da stack que foi mergeado em outra branch. Clique em Resetar para testar o fluxo de baixo para cima.`,
    };
  } else if (lines > pr.ownLines) {
    logs.push(`PR #${pr.id} integrado em main carregando +${lines} linhas.`);
    feedback = {
      type: "warning",
      text: `Código chegou em main, mas o PR #${pr.id} foi integrado com +${lines} linhas por causa de um merge anterior fora de main. Clique em Resetar para testar o fluxo de baixo para cima.`,
    };
  } else {
    logs.push("Stack completa integrada em main.");
    feedback = {
      type: "success",
      text:
        state.strategy === "merge"
          ? "Toda a stack (#1, #2 e #3) foi integrada em main sem nenhum rebase manual."
          : "Toda a stack (#1, #2 e #3) foi integrada em main na ordem correta.",
    };
  }

  return {
    ...state,
    branches,
    prs: state.prs.map((item) => (item.id === pr.id ? { ...item, status: "merged" } : item)),
    mainHistory: [...state.mainHistory, commitTag],
    logs,
    feedback,
  };
}

// Follows merged and deleted branches until one that still exists.
function resolveRetargetBase(state: MergeSimState, base: string): string {
  const basePr = state.prs.find((item) => item.head === base);
  return basePr?.branchDeleted ? resolveRetargetBase(state, basePr.base) : base;
}

// Real GitHub behavior: deleting a merged head branch retargets the open PRs that were based on it.
function deleteBranch(state: MergeSimState, prId: number): MergeSimState {
  const pr = state.prs.find((item) => item.id === prId);
  if (!pr || pr.status !== "merged" || pr.branchDeleted) {
    return state;
  }

  const newBase = resolveRetargetBase(state, pr.base);
  const childPr = state.prs.find((item) => item.status === "ready" && item.base === pr.head);
  const logs = [...state.logs, `Branch ${pr.head} apagada (Delete branch).`];
  const next: MergeSimState = {
    ...state,
    prs: state.prs.map((item) => {
      if (item.id === pr.id) {
        return { ...item, branchDeleted: true };
      }
      if (item.id === childPr?.id) {
        return { ...item, base: newBase, previousBase: pr.head };
      }
      return item;
    }),
    logs,
  };

  if (!childPr) {
    return {
      ...next,
      feedback: {
        type: "info",
        text:
          state.strategy === "native"
            ? `${pr.head} apagada. No fluxo nativo é só limpeza: o GitHub já tinha ajustado a stack no merge.`
            : `${pr.head} apagada. Nenhum PR aberto apontava para ela, então nada mais muda.`,
      },
    };
  }

  const child: MergePR = { ...childPr, base: newBase, previousBase: pr.head };
  const lines = getPrLines(next, child);
  logs.push(`GitHub retargetou PR #${child.id}: ${pr.head} → ${newBase}.`);

  if (getNeedsRebase(next, child)) {
    const tipBranch = getOpenBranchesFrom(next, child.id).at(-1) ?? child.head;
    logs.push(`Diff do PR #${child.id} repete commits antigos: +${lines} linhas.`);
    return {
      ...next,
      feedback: {
        type: "warning",
        text:
          state.strategy === "squash"
            ? `O PR #${child.id} agora aponta para ${newBase}, mas ainda carrega os commits antigos de ${pr.head}. Exige "git rebase --onto origin/${newBase} ${pr.head} ${tipBranch}".`
            : `O PR #${child.id} agora aponta para ${newBase}, mas repete commits que entraram com novo SHA. Exige "git rebase --update-refs origin/${newBase}" (o Git descarta os duplicados por patch-id).`,
      },
    };
  }

  if (newBase !== "main") {
    return {
      ...next,
      feedback: {
        type: "warning",
        text: `${pr.head} apagada. O GitHub mudou a base do PR #${child.id} para ${newBase}, que é onde o PR #${pr.id} entrou. Ainda não é main.`,
      },
    };
  }

  if (lines > child.ownLines) {
    return {
      ...next,
      feedback: {
        type: "warning",
        text: `${pr.head} apagada e PR #${child.id} apontando para main, mas com +${lines} linhas: ele também carrega o código que não tinha chegado em main.`,
      },
    };
  }

  return {
    ...next,
    feedback: {
      type: "success",
      text: `${pr.head} apagada, e o GitHub mudou sozinho a base do PR #${child.id} para main. Os SHAs são os mesmos, então o diff continua só com as +${lines} linhas dele. Pode mergear.`,
    },
  };
}

function syncStack(state: MergeSimState, prId: number): MergeSimState {
  const pr = state.prs.find((item) => item.id === prId);
  if (!pr || !getNeedsRebase(state, pr)) {
    return state;
  }

  const openBranches = getOpenBranchesFrom(state, prId);
  const tipBranch = openBranches.at(-1) ?? pr.head;
  const pushTargets = openBranches.join(" ");
  const oldBase = pr.previousBase ?? "branch-anterior";
  const base = state.branches[pr.base];
  const branches = { ...state.branches, [pr.base]: { ...base, sharedLayers: base.layers } };

  if (state.strategy === "rebase") {
    return {
      ...state,
      branches,
      logs: [
        ...state.logs,
        `$ git fetch origin && git rebase --update-refs origin/${pr.base}  # em ${tipBranch}`,
        `$ git push --force-with-lease origin ${pushTargets}`,
      ],
      feedback: {
        type: "success",
        text: `Stack sincronizada sobre origin/${pr.base}. O Git descartou o commit equivalente de ${oldBase} por patch-id (mais barato que o --onto do squash). Agora pode mergear o PR #${prId}.`,
      },
    };
  }

  return {
    ...state,
    branches,
    logs: [
      ...state.logs,
      "$ git fetch origin",
      `$ git rebase --onto origin/${pr.base} ${oldBase} ${tipBranch}`,
      `$ git push --force-with-lease origin ${pushTargets}`,
    ],
    feedback: {
      type: "success",
      text: `Histórico limpo: commits a partir do PR #${prId} transplantados sobre ${pr.base} com --onto${openBranches.length > 1 ? " (updateRefs moveu as branches acima)" : ""}. Agora pode mergear o PR #${prId}.`,
    },
  };
}

function mergeSimReducer(state: MergeSimState, action: MergeSimAction): MergeSimState {
  switch (action.type) {
    case "SET_STRATEGY":
      return createInitialMergeState(action.strategy);
    case "RESET":
      return createInitialMergeState(state.strategy);
    case "TRY_MERGE":
      return tryMerge(state, action.prId);
    case "DELETE_BRANCH":
      return deleteBranch(state, action.prId);
    case "SYNC_STACK":
      return syncStack(state, action.prId);
  }
}

function getMergeButtonLabel(
  pr: MergePR,
  strategy: MergeStrategy,
  allPrs: readonly MergePR[],
): string {
  switch (strategy) {
    case "merge":
      return `Merge commit #${pr.id}`;
    case "rebase":
      return `Rebase & merge #${pr.id}`;
    case "squash":
      return `Squash & merge #${pr.id}`;
    case "native": {
      const slice = allPrs.filter((item) => item.status === "ready" && item.id <= pr.id);
      if (slice.length > 1) {
        return `Merge #${slice[0].id}–#${pr.id}`;
      }
      return `Merge #${pr.id}`;
    }
  }
}

function MergePullRequestRow(props: {
  pr: MergePR;
  state: MergeSimState;
  onMerge: (event: MouseEvent<HTMLButtonElement>, prId: number) => void;
  onSync: (event: MouseEvent<HTMLButtonElement>, prId: number) => void;
  onDeleteBranch: (event: MouseEvent<HTMLButtonElement>, prId: number) => void;
}) {
  const { prs, strategy } = props.state;
  const isMerged = props.pr.status === "merged";
  const mergedOutsideMain = isMerged && props.pr.base !== "main";
  const needsRebase = getNeedsRebase(props.state, props.pr);
  // A merged PR keeps showing its own size; only open PRs have a diff that still changes.
  const lines = isMerged ? props.pr.ownLines : getPrLines(props.state, props.pr);
  const isBloated = lines > props.pr.ownLines;
  const hasStaleBase =
    !isMerged && prs.some((item) => item.status === "merged" && item.head === props.pr.base);
  const isReadyToMerge = strategy === "native" || (props.pr.base === "main" && !needsRebase);

  const rowClassName = mergedOutsideMain
    ? "bg-gh-red/5"
    : isMerged
      ? "bg-gh-purple/5"
      : needsRebase || isBloated
        ? "bg-gh-yellow/5"
        : "bg-gh-bg hover:bg-gh-card/50";

  return (
    <div className={`${rowClassName} px-4 py-3.5 flex items-center justify-between gap-3 transition-colors`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
          {isMerged ? (
            <span className="gh-state-merged">
              <PrMergedIcon /> Merged
            </span>
          ) : needsRebase ? (
            <span className="gh-pill bg-gh-yellow/15 text-gh-yellow border border-gh-yellow/50">
              {strategy === "squash" ? "Requer rebase --onto" : "Requer rebase"}
            </span>
          ) : props.pr.autoRebased ? (
            <span className="gh-pill bg-gh-blue/15 text-gh-blue border border-gh-blue/40">
              <CheckIcon /> Auto-rebased
            </span>
          ) : (
            <span className="gh-pill bg-gh-green/15 text-gh-green border border-gh-green/40">
              <CheckIcon /> Approved
            </span>
          )}

          <span className="text-sm font-semibold text-gh-text">{props.pr.title}</span>

          {isBloated ? (
            <span className="gh-pill bg-gh-yellow/15 text-gh-yellow border border-gh-yellow/50 font-mono">
              +{lines} linhas (+{lines - props.pr.ownLines})
            </span>
          ) : (
            <span className="text-xs font-mono text-gh-green">+{lines}</span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-xs font-mono text-gh-muted">
          <GitBranchIcon size={12} />
          <span className={`gh-branch-ref ${props.pr.branchDeleted ? "line-through opacity-60" : ""}`}>
            {props.pr.head}
          </span>
          <span>→</span>
          <span className={`gh-branch-ref ${hasStaleBase ? "gh-branch-ref-danger" : ""}`}>
            {props.pr.base}
          </span>
          {hasStaleBase ? <span className="text-gh-red">já mergeada</span> : null}
        </div>
      </div>

      <div className="shrink-0">
        {isMerged ? (
          <div className="flex items-center gap-3">
            <span
              className={`text-xs font-mono font-semibold ${mergedOutsideMain ? "text-gh-yellow" : "text-gh-purple"}`}
            >
              Merged into {props.pr.base}
            </span>
            {props.pr.branchDeleted ? (
              <span className="text-xs font-mono text-gh-muted">Branch apagada</span>
            ) : (
              <button
                id={`sim4-delete-${props.pr.id}`}
                type="button"
                onClick={(event) => props.onDeleteBranch(event, props.pr.id)}
                className="gh-btn whitespace-nowrap"
              >
                Delete branch
              </button>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            {needsRebase ? (
              <button
                id={`sim4-sync-${props.pr.id}`}
                type="button"
                onClick={(event) => props.onSync(event, props.pr.id)}
                className="gh-btn gh-btn-attention font-mono whitespace-nowrap"
              >
                {strategy === "squash" ? "↻ rebase --onto" : "↻ rebase --update-refs"}
              </button>
            ) : null}
            <button
              id={`sim4-merge-${props.pr.id}`}
              type="button"
              onClick={(event) => props.onMerge(event, props.pr.id)}
              className={
                isReadyToMerge
                  ? "gh-btn gh-btn-primary whitespace-nowrap"
                  : "gh-btn whitespace-nowrap"
              }
            >
              {getMergeButtonLabel(props.pr, strategy, prs)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function SlideMergeSim() {
  const [state, dispatch] = useReducer(mergeSimReducer, "merge", createInitialMergeState);
  const logRef = useRef<HTMLDivElement>(null);
  const orderedPrs = state.prs.slice().reverse();

  useEffect(() => {
    const log = logRef.current;
    if (!log) {
      return;
    }

    log.scrollTop = log.scrollHeight;
  }, [state.logs]);

  function handleSetStrategy(event: MouseEvent<HTMLButtonElement>, strategy: MergeStrategy) {
    event.currentTarget.blur();
    dispatch({ type: "SET_STRATEGY", strategy });
  }

  function handleReset(event: MouseEvent<HTMLButtonElement>) {
    event.currentTarget.blur();
    dispatch({ type: "RESET" });
  }

  function handleTryMerge(event: MouseEvent<HTMLButtonElement>, prId: number) {
    event.currentTarget.blur();
    dispatch({ type: "TRY_MERGE", prId });
  }

  function handleSyncStack(event: MouseEvent<HTMLButtonElement>, prId: number) {
    event.currentTarget.blur();
    dispatch({ type: "SYNC_STACK", prId });
  }

  function handleDeleteBranch(event: MouseEvent<HTMLButtonElement>, prId: number) {
    event.currentTarget.blur();
    dispatch({ type: "DELETE_BRANCH", prId });
  }

  return (
    <Slide data-prevent-swipe="">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-gh-purple">
            Simulador interativo 4
          </span>
          <h2 className="text-2xl font-bold text-gh-text">Fluxo de merge: estratégia e ordem</h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="gh-segmented">
            {STRATEGY_OPTIONS.map((option) => (
              <button
                key={option.id}
                id={`sim4-strat-${option.id}`}
                type="button"
                onClick={(event) => handleSetStrategy(event, option.id)}
                className={
                  state.strategy === option.id
                    ? "gh-segmented-btn active font-mono whitespace-nowrap"
                    : "gh-segmented-btn font-mono whitespace-nowrap"
                }
              >
                {option.label}
              </button>
            ))}
          </div>
          <button
            id="sim4-btn-reset"
            type="button"
            onClick={handleReset}
            className="gh-btn whitespace-nowrap"
          >
            ↺ Resetar
          </button>
        </div>
      </div>

      <div
        id="sim4-feedback"
        className={`mb-3 px-4 py-2.5 rounded-md border text-sm flex items-center gap-2.5 transition-all ${FEEDBACK_CLASS[state.feedback.type]}`}
      >
        <span
          className={`gh-pill border font-mono shrink-0 ${FEEDBACK_BADGE_CLASS[state.feedback.type]}`}
        >
          {FEEDBACK_LABEL[state.feedback.type]}
        </span>
        <span className="leading-snug">{state.feedback.text}</span>
      </div>

      <div className="grid grid-cols-12 gap-4 h-[425px]">
        <div className="col-span-8 flex flex-col justify-between gap-3">
          <div id="sim4-prs-container" className="gh-box divide-y divide-gh-border overflow-hidden">
            {orderedPrs.map((pr) => (
              <MergePullRequestRow
                key={pr.id}
                pr={pr}
                state={state}
                onMerge={handleTryMerge}
                onSync={handleSyncStack}
                onDeleteBranch={handleDeleteBranch}
              />
            ))}
          </div>

          <div className="gh-box-subtle px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 shrink-0">
              <span className="gh-branch-ref">main</span>
              <span className="text-xs text-gh-muted">Histórico integrado:</span>
            </div>
            <div
              id="sim4-main-commits"
              className="flex items-center gap-1.5 font-mono text-xs flex-wrap justify-end"
            >
              {state.mainHistory.map((commit, index) => (
                <Fragment key={`${index}-${commit}`}>
                  {index > 0 ? <span className="text-gh-muted">→</span> : null}
                  <span className="px-2 py-0.5 rounded-md bg-gh-bg border border-gh-purple/40 text-gh-purple anim-pop">
                    {commit}
                  </span>
                </Fragment>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-4 gh-box flex flex-col overflow-hidden">
          <div className="gh-box-header flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-gh-text">Registro de eventos</span>
            <span id="sim4-strat-badge" className="text-xs font-mono text-gh-blue truncate">
              {STRATEGY_BADGE[state.strategy]}
            </span>
          </div>
          <div
            id="sim4-log"
            ref={logRef}
            className="flex-1 overflow-y-auto gh-scroll font-mono text-xs space-y-2 p-3"
          >
            {state.logs.map((entry, index) => (
              <div
                key={`${index}-${entry}`}
                className="text-gh-muted leading-relaxed border-b border-gh-borderMuted pb-1.5"
              >
                {entry}
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="notes">
        <p>
          Demonstração sugerida neste simulador:
          1) Em "Merge commit", clique em PR #3 primeiro para mostrar o que acontece na prática: o
          GitHub não bloqueia, o PR #3 entra em feat/api, a main continua parada em m0 e o PR #2 salta
          de +300 para +680 linhas. Depois clique em Resetar e integre #1 → "Delete branch" → #2 →
          "Delete branch" → #3. É o "Delete branch" que muda a base do PR seguinte para main. Se
          esquecer e mergear o PR #2 direto, ele entra em feat/db e não chega em main. Com
          "Automatically delete head branches" ligado no repositório, o GitHub apaga sozinho.
          2) Troque para "Rebase": ao integrar o PR #1 e apagar a branch, aparece c1' (novo SHA) e o PR #2 exige
          "git fetch origin &amp;&amp; git rebase --update-refs origin/main" — destaque que o Git
          descarta duplicados por patch-id.
          3) Troque para "Squash": ao integrar o PR #1 e apagar a branch, aparece S1 e o PR #2 exige "git rebase --onto
          origin/main feat/db feat/ui".
          4) Por fim, troque para "gh stack (nativo)" e clique diretamente no PR #2: #1 e #2 entram
          juntos em main e o PR #3 é rebaseado e retargetado automaticamente para main.
        </p>
      </aside>
    </Slide>
  );
}
