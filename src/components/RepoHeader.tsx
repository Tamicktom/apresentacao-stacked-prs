//* Components imports
import { BookIcon, CodeIcon, OctocatIcon, PlayCircleIcon, PrOpenIcon } from "./icons/Octicons";

export function RepoHeader() {
  return (
    <header className="w-full bg-gh-canvasInset border-b border-gh-border px-4 pt-2 flex items-center justify-between shrink-0 z-20 select-none">
      <div className="flex items-center gap-3 pb-2">
        <OctocatIcon />
        <div className="flex items-center gap-1.5 text-sm">
          <span className="text-gh-text hover:underline cursor-default">eng-team</span>
          <span className="text-gh-muted">/</span>
          <span className="font-semibold text-gh-text hover:underline cursor-default">
            stacked-prs-guide
          </span>
          <span className="ml-1.5 px-2 py-0.5 text-[11px] font-medium text-gh-muted border border-gh-border rounded-full">
            Public
          </span>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-1 text-xs">
        <div className="flex items-center gap-1.5 px-3 pb-2 text-gh-muted border-b-2 border-transparent">
          <CodeIcon />
          Code
        </div>
        <div className="flex items-center gap-1.5 px-3 pb-2 text-gh-text font-semibold border-b-2 border-gh-orange">
          <PrOpenIcon size={14} />
          Pull requests
          <span className="gh-counter">3</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 pb-2 text-gh-muted border-b-2 border-transparent">
          <PlayCircleIcon />
          Actions
        </div>
        <div className="flex items-center gap-1.5 px-3 pb-2 text-gh-muted border-b-2 border-transparent">
          <BookIcon />
          Wiki
        </div>
      </nav>

      <div className="flex items-center gap-2 pb-2 text-[11px] font-mono text-gh-muted">
        <span className="px-2 py-0.5 rounded-md bg-gh-card border border-gh-border">← → ↑ ↓ slides</span>
        <span className="px-2 py-0.5 rounded-md bg-gh-card border border-gh-border">O overview</span>
      </div>
    </header>
  );
}
