# AGENTS.md

Interactive slide deck about **Stacked PRs on GitHub**, built with **Vite + React 19 + TypeScript + `@revealjs/react` + Tailwind CSS v4** and styled after the GitHub Primer dark theme.

## Commands

Use **Bun** for all package management and scripts (never `npm`, `yarn`, or `pnpm`):

```bash
bun install         # install dependencies
bun run dev         # start Vite dev server
bun run typecheck   # run TypeScript check (tsc --noEmit)
bun run build       # typecheck + production Vite build
bun run preview     # serve production build locally
```

Always run `bun run typecheck` and `bun run build` after code changes.

## Project Structure

```text
├── index.html                           # HTML shell + Google Fonts (Inter, JetBrains Mono)
├── stacked_prs_no_github_apresenta_o_interativa.html  # Original standalone HTML reference
├── src/
│   ├── main.tsx                         # React root + strict CSS import order
│   ├── App.tsx                          # <RepoHeader /> + <Deck config={REVEAL_CONFIG}> (19 horizontal slides; SlideAlternatives and SlideCardsToStacks are vertical stacks)
│   ├── hooks/
│   │   └── useFragmentSteps.ts          # Reveal fragment index for keyboard-driven simulators
│   ├── styles/
│   │   ├── theme.css                    # @import "tailwindcss" + @theme (gh-* palette & fonts)
│   │   └── primer.css                   # Reveal.js v6 overrides + @layer components (.gh-*) + animations
│   ├── data/
│   │   ├── slides.ts                    # Static typed data for conceptual slides (benefits, alternatives, ecosystem)
│   │   ├── cards.ts                     # Task cards (parent/child/grandchild) mapped to the 6 example PRs
│   │   ├── exampleStack.ts              # Real stack of this repository (PRs #1, #2, #4)
│   │   └── simulators.ts                # Typed data & state types for interactive simulators
│   └── components/
│       ├── RepoHeader.tsx               # Fixed GitHub-style repository header (#010409)
│       ├── icons/Octicons.tsx           # Typed SVG icons (viewBox="0 0 16 16")
│       ├── ui/SlideHeader.tsx           # Shared conceptual slide header (eyebrow, title, subtitle)
│       └── slides/
│           ├── SlideCover.tsx
│           ├── SlideMonolithicProblem.tsx
│           ├── SlideAlternatives.tsx            # Vertical <Stack>: overview + 4 concepts + 4 simulators
│           ├── SlideWhatAreStackedPRs.tsx
│           ├── SlideHowToSlice.tsx
│           ├── SlideBuildStackSim.tsx
│           ├── SlideCascadeRebase.tsx
│           ├── SlideCascadeRebaseSim.tsx
│           ├── SlideCodeReview.tsx
│           ├── SlideReviewerSim.tsx
│           ├── SlideMergeStrategy.tsx
│           ├── SlideMergeSim.tsx
│           ├── SlideNativeStacks.tsx
│           ├── SlideManualVsNative.tsx
│           ├── SlideEcosystem.tsx
│           ├── SlideCardsToStacks.tsx           # Vertical <Stack>: concept + 3 simulators
│           ├── SlideWhenNotToStack.tsx
│           ├── SlideClosing.tsx                 # Closing takeaways, static team checklist, links
│           ├── SlideExampleStack.tsx            # Appendix: the real stack (PRs #1, #2, #4) that added this slide
│           ├── alternatives/                    # Simulators rendered by SlideAlternatives
│           └── cards/                           # Simulators rendered by SlideCardsToStacks
```

## Architecture & Invariants

### 1. CSS Cascade & Reveal.js v6
- Keep the exact CSS import order in `src/main.tsx`:
  1. `reveal.js/reveal.css`
  2. `./styles/theme.css`
  3. `./styles/primer.css`
- **Do not import a built-in Reveal theme** (`reveal.js/theme/*.css`); styling is controlled exclusively by Primer dark tokens and `primer.css`.
- `reveal.js@6.0.2` adds `html.reveal-full-page`, `body.reveal-viewport`, and `.reveal.has-dark-background .controls`. The overrides in `src/styles/primer.css` preserve the `#0d1117` background, `#e6edf3` foreground, `#root` flex column layout, muted `#848d97` controls, and `.reveal .slides section:not(.stack)` so vertical `<Stack className="stack">` slides avoid double padding. Do not remove them without testing normal navigation, vertical slides (`↑ ↓`), and Overview (`O`).
- `REVEAL_CONFIG` in `src/App.tsx` intentionally keeps `hash: false` and `history: false` alongside `width: 1280`, `height: 720`, `slideNumber: "c/t"`, and `transition: "slide"`.

### 2. Tailwind CSS v4 Tokens & Layering
- Color tokens in `src/styles/theme.css` use **camelCase** (`--color-gh-canvasInset`, `--color-gh-borderMuted`, etc.) so utilities match `bg-gh-canvasInset`, `border-gh-borderMuted`, and opacity modifiers like `bg-gh-green/15`. Keep camelCase naming consistent if adding tokens.
- Custom Primer classes (`.gh-box`, `.gh-btn*`, `.gh-segmented*`, `.gh-branch-ref*`, `.gh-state-*`, `.gh-pill`, `.gh-counter`) must stay inside `@layer components` in `src/styles/primer.css` so Tailwind utilities (`py-0`, `px-2`, `text-[11px]`) continue overriding component defaults.

### 3. Slide & Simulator Conventions
- Each file in `src/components/slides/` exports a named component returning `<Slide>` (or `<Stack className="stack">` wrapping vertical `<Slide>`s, as in `SlideAlternatives` and `SlideCardsToStacks`) from `@revealjs/react`.
- Name slide files `Slide<Topic>.tsx`, matching the exported component, and end interactive ones with `Sim`. Never put position numbers in the name or in the slide's eyebrow: the order lives only in `src/App.tsx`, where imports follow the deck order.
- **Interactive slides** (every `Slide*Sim`, including the ones in `slides/alternatives/` and `slides/cards/`) must:
  - Pass `data-prevent-swipe=""` to `<Slide>` so touch interactions do not flip slides.
  - Call `event.currentTarget.blur()` on button `onClick` and input `onChange` handlers so `Space` and arrow keys stay bound to Reveal.js navigation.
  - Use declarative React (`useState`, `useReducer`, `useRef`) — never `innerHTML`, `dangerouslySetInnerHTML`, or `document.getElementById`.
- Linear step-based simulators drive their steps through Reveal fragments with `useFragmentSteps` (`src/hooks/useFragmentSteps.ts`), so `→`/`←` and presentation clickers advance them; buttons must navigate fragments through that hook instead of keeping separate state.
- Reuse `SlideHeader` for conceptual slides and SVG components from `src/components/icons/Octicons.tsx` instead of duplicating inline SVG paths.
- The example feature has the same size everywhere. Whole feature (giant PR, epic branch, patch series): `+1.980 -84` in 28 files, split into 6 PRs of at most 400 lines (`STACKS` in `SlideMonolithicProblem.tsx`, mirrored by `src/data/cards.ts`). The simulators use its first stack: PR #1 `+140 -0`, PR #2 `+300 -12`, PR #3 `+380 -8`, total `+820 -20` in 6 files.

### 4. Language & Reference File
- Slide copy and UI text are in **Portuguese (`pt-BR`)**; code symbols, types, and filenames are in **English**.
- `stacked_prs_no_github_apresenta_o_interativa.html` is kept intentionally as a visual comparison baseline. **Do not modify or delete it** unless explicitly requested.
