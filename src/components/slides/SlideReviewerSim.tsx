//* Libraries imports
import { useState } from "react";
import type { MouseEvent } from "react";
import { Slide } from "@revealjs/react";

//* Components imports
import { AlertIcon, PrOpenIcon } from "../icons/Octicons";

//* Data imports
import {
  SIM3_FILES_API,
  SIM3_FILES_DB,
  SIM3_FILES_UI,
  SIM3_META,
  type Sim3BaseMode,
  type Sim3File,
  type Sim3PrId,
} from "../../data/simulators";

const SIM3_TABS: readonly { id: Sim3PrId; label: string }[] = [
  { id: 1, label: "[1/3] Schema (DB)" },
  { id: 2, label: "[2/3] Endpoint (API)" },
  { id: 3, label: "[3/3] Tela de checkout" },
];

function getReviewFiles(selectedPr: Sim3PrId, isWrong: boolean): readonly Sim3File[] {
  if (selectedPr === 1) {
    return SIM3_FILES_DB;
  }

  if (selectedPr === 2) {
    return isWrong ? [...SIM3_FILES_DB, ...SIM3_FILES_API] : SIM3_FILES_API;
  }

  return isWrong ? [...SIM3_FILES_DB, ...SIM3_FILES_API, ...SIM3_FILES_UI] : SIM3_FILES_UI;
}

function isLeakedFile(selectedPr: Sim3PrId, isWrong: boolean, layer: string) {
  if (!isWrong) {
    return false;
  }

  if (selectedPr === 2) {
    return layer.includes("#1");
  }

  if (selectedPr === 3) {
    return !layer.includes("#3");
  }

  return false;
}

export function SlideReviewerSim() {
  const [selectedPR, setSelectedPR] = useState<Sim3PrId>(2);
  const [baseMode, setBaseMode] = useState<Sim3BaseMode>("correct");

  const meta = SIM3_META[selectedPR];
  const isPr1 = selectedPR === 1;
  const isWrong = !isPr1 && baseMode === "wrong";
  const files = getReviewFiles(selectedPR, isWrong);
  const totalAdded = files.reduce((total, file) => total + file.add, 0);
  const totalDeleted = files.reduce((total, file) => total + file.del, 0);
  const commitsCount = isWrong ? meta.commitsWrong : meta.commitsCorrect;
  const commitLabel = `${commitsCount} commit${commitsCount > 1 ? "s" : ""}`;
  const activeBase = isWrong ? "main" : meta.correctBase;

  function handleSelectPr(event: MouseEvent<HTMLButtonElement>, prId: Sim3PrId) {
    event.currentTarget.blur();
    setSelectedPR(prId);
    if (prId === 1) {
      setBaseMode("correct");
    }
  }

  function handleSetBaseMode(event: MouseEvent<HTMLButtonElement>, mode: Sim3BaseMode) {
    event.currentTarget.blur();
    if (selectedPR === 1) {
      return;
    }
    setBaseMode(mode);
  }

  return (
    <Slide data-prevent-swipe="">
      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-gh-purple">
            Simulador interativo 3
          </span>
          <h2 className="text-2xl font-bold text-gh-text">
            Visão do revisor no GitHub: o erro da base branch
          </h2>
        </div>

        <div className="gh-segmented">
          {SIM3_TABS.map((tab) => (
            <button
              key={tab.id}
              id={`sim3-tab-${tab.id}`}
              type="button"
              onClick={(event) => handleSelectPr(event, tab.id)}
              className={
                tab.id === selectedPR
                  ? "gh-segmented-btn active font-mono"
                  : "gh-segmented-btn font-mono"
              }
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="gh-box overflow-hidden shadow-xl h-[495px] flex flex-col">
        <div className="p-4 border-b border-gh-border bg-gh-bg">
          <div className="flex items-center justify-between gap-4 mb-2.5">
            <div className="flex items-center gap-2.5">
              <h3 id="sim3-pr-title" className="text-xl font-semibold text-gh-text">
                {meta.title}
              </h3>
              <span id="sim3-pr-num" className="text-xl font-normal text-gh-muted">
                {meta.num}
              </span>
            </div>

            <div
              id="sim3-base-toggle-wrap"
              className={
                isPr1
                  ? "flex items-center gap-2 opacity-40 pointer-events-none"
                  : "flex items-center gap-2"
              }
            >
              <span className="text-xs text-gh-muted">Simular base:</span>
              <div className="gh-segmented">
                <button
                  id="sim3-mode-correct"
                  type="button"
                  onClick={(event) => handleSetBaseMode(event, "correct")}
                  className={
                    isWrong
                      ? "gh-segmented-btn font-mono"
                      : "gh-segmented-btn active-green font-mono"
                  }
                >
                  Correta ({meta.correctBase})
                </button>
                <button
                  id="sim3-mode-wrong"
                  type="button"
                  onClick={(event) => handleSetBaseMode(event, "wrong")}
                  className={
                    isWrong
                      ? "gh-segmented-btn active-danger font-mono"
                      : "gh-segmented-btn font-mono"
                  }
                >
                  Erro: main
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-2 text-xs text-gh-muted">
            <div className="flex items-center gap-2">
              <span className="gh-state-open">
                <PrOpenIcon />
                Open
              </span>
              <span>
                <strong className="text-gh-text">dev</strong> wants to merge{" "}
                <strong id="sim3-commit-count" className="text-gh-text">
                  {commitLabel}
                </strong>{" "}
                into
              </span>
              <span
                id="sim3-base-badge"
                className={isWrong ? "gh-branch-ref gh-branch-ref-danger" : "gh-branch-ref"}
              >
                {activeBase}
              </span>
              <span>from</span>
              <span id="sim3-head-badge" className="gh-branch-ref">
                {meta.head}
              </span>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <span
                id="sim3-files-count"
                className="px-2 py-0.5 rounded-md bg-gh-card border border-gh-border text-gh-text"
              >
                {files.length} files changed
              </span>
              <span id="sim3-add-count" className="text-gh-green font-semibold">
                +{totalAdded}
              </span>
              <span id="sim3-del-count" className="text-gh-red font-semibold">
                -{totalDeleted}
              </span>
            </div>
          </div>
        </div>

        {isWrong ? (
          <div
            id="sim3-alert-banner"
            className="px-4 py-2.5 bg-gh-red/15 border-b border-gh-red/40 text-sm text-gh-text flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5">
              <AlertIcon size={16} className="text-gh-red shrink-0" />
              <span id="sim3-alert-text">
                <strong>Base branch incorreta:</strong> apontando para{" "}
                <span className="gh-branch-ref gh-branch-ref-danger">main</span> em vez de{" "}
                <span className="gh-branch-ref">{meta.correctBase}</span>, o diff mostra{" "}
                <strong>{files.length} arquivos</strong> e mistura PRs anteriores.
              </span>
            </div>
            <button
              id="sim3-btn-fix-base"
              type="button"
              onClick={(event) => handleSetBaseMode(event, "correct")}
              className="gh-btn gh-btn-primary shrink-0"
            >
              Corrigir base →
            </button>
          </div>
        ) : null}

        <div id="sim3-files-list" className="flex-1 overflow-y-auto gh-scroll p-4 space-y-3 bg-gh-bg">
          {files.map((file) => {
            const isLeaked = isLeakedFile(selectedPR, isWrong, file.layer);

            return (
              <div
                key={`${file.path}-${isWrong ? "wrong" : "correct"}`}
                className={`rounded-md border ${isLeaked ? "border-gh-red/50" : "border-gh-border"} overflow-hidden anim-pop`}
              >
                <div
                  className={`px-3 py-2 bg-gh-card border-b ${isLeaked ? "border-gh-red/40" : "border-gh-border"} flex items-center justify-between text-xs font-mono`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-gh-text font-medium">{file.path}</span>
                    <span
                      className="gh-pill border"
                      style={{
                        background: `${file.color}18`,
                        color: file.color,
                        borderColor: `${file.color}55`,
                      }}
                    >
                      {file.layer}
                    </span>
                    {isLeaked ? (
                      <span className="gh-pill bg-gh-red/15 text-gh-red border border-gh-red/40">
                        Vazado de outro PR
                      </span>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <span className="text-gh-green font-semibold">+{file.add}</span>
                    <span className="text-gh-red font-semibold">-{file.del}</span>
                  </div>
                </div>
                <div className="flex font-mono text-xs bg-[#2ea04326] text-[#e6edf3]">
                  <span className="px-2.5 py-1.5 text-gh-muted bg-[#2ea04333] select-none">1</span>
                  <span className="px-3 py-1.5 truncate">{file.snippet}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <aside className="notes">
        <p>
          Demonstração sugerida: comece no PR #2 com a base correta (feat/db), mostrando apenas os 2
          arquivos da API. Em seguida, clique em &ldquo;Erro: main&rdquo; para mostrar os arquivos
          do PR #1 vazando no diff.
        </p>
        <p>
          Depois selecione a aba [3/3] com &ldquo;Erro: main&rdquo; ainda ativo: aparecem os 6
          arquivos da feature inteira misturados. Clique em &ldquo;Corrigir base&rdquo; para voltar
          à base feat/api e isolar novamente apenas os 2 arquivos de UI.
        </p>
      </aside>
    </Slide>
  );
}
