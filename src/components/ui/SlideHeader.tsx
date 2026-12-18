//* Libraries imports
import type { ReactNode } from "react";

type SlideHeaderProps = {
  eyebrow: string;
  eyebrowColorClass?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  className?: string;
};

export function SlideHeader(props: SlideHeaderProps) {
  const className = props.className ?? "mb-5";
  const eyebrowColorClass = props.eyebrowColorClass ?? "text-gh-blue";

  return (
    <div className={`${className} border-b border-gh-border pb-3`}>
      <span className={`text-xs font-mono uppercase tracking-wider ${eyebrowColorClass}`}>
        {props.eyebrow}
      </span>
      <h2 className="text-3xl font-bold text-gh-text mt-1">{props.title}</h2>
      {props.subtitle ? <p className="text-sm text-gh-muted mt-1">{props.subtitle}</p> : null}
    </div>
  );
}
