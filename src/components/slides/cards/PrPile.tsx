//* Components imports
import { PrMergedIcon, PrOpenIcon } from "../../icons/Octicons";

//* Types imports
import type { TaskCard } from "../../../data/cards";

type PrPileProps = {
  /** Bottom of the stack first: the first task targets `main`. */
  tasks: readonly TaskCard[];
  merged?: boolean;
};

/** PRs piled from bottom to top, meant to sit right above a <MainBar />. */
export function PrPile(props: PrPileProps) {
  const Icon = props.merged ? PrMergedIcon : PrOpenIcon;
  const accentClassName = props.merged
    ? "border-gh-purple/50 bg-gh-purple/10"
    : "border-gh-green/50 bg-gh-card";

  return (
    <div className="flex flex-col-reverse gap-2">
      {props.tasks.map((task, index) => (
        <div
          key={task.id}
          className={`anim-pop border rounded-md px-3 py-2 ${accentClassName}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-gh-text whitespace-nowrap">
              <Icon
                size={14}
                className={`shrink-0 ${props.merged ? "text-gh-purple" : "text-gh-green"}`}
              />
              PR #{task.pr.number}
            </span>
            <span className="text-xs font-mono text-gh-muted">{task.id}</span>
          </div>
          <div className="text-sm text-gh-text mt-0.5 truncate">{task.title}</div>
          <div className="text-xs font-mono text-gh-muted mt-0.5 truncate">
            {props.merged ? (
              "já está na main"
            ) : (
              <>
                base: <span className="text-gh-blue">{props.tasks[index - 1]?.pr.branch ?? "main"}</span>
              </>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export function MainBar(props: { label?: string }) {
  return (
    <div className="bg-gh-btnBg border border-gh-border rounded-md px-3 py-1.5 flex items-center justify-between font-mono text-sm">
      <span className="font-semibold text-gh-text">main</span>
      {props.label ? <span className="text-xs text-gh-muted">{props.label}</span> : null}
    </div>
  );
}
