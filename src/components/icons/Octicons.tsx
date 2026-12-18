//* Libraries imports
import type { SVGProps } from "react";

type OcticonProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

type OcticonRenderProps = {
  iconProps: OcticonProps;
  defaultSize: number;
  defaultFill: string;
  path: string;
};

function Octicon(props: OcticonRenderProps) {
  const { size = props.defaultSize, ...svgProps } = props.iconProps;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill={props.defaultFill}
      aria-hidden="true"
      {...svgProps}
    >
      <path d={props.path} />
    </svg>
  );
}

export function OctocatIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={24}
      defaultFill="#e6edf3"
      path="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
    />
  );
}

export function CodeIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="m11.28 3.22 4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L13.94 8l-3.72-3.72a.749.749 0 0 1 .326-1.275.749.749 0 0 1 .734.215Zm-6.56 0a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042L2.06 8l3.72 3.72a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L.47 8.53a.75.75 0 0 1 0-1.06Z"
    />
  );
}

export function PrOpenIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={13}
      defaultFill="currentColor"
      path="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z"
    />
  );
}

export function PrMergedIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={13}
      defaultFill="currentColor"
      path="M5.45 5.154A4.25 4.25 0 0 0 9.25 7.5h1.378a2.251 2.251 0 1 1 0 1.5H9.25A5.734 5.734 0 0 1 5 7.123v3.505a2.25 2.25 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.95-.218ZM4.25 13.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm8.5-4.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z"
    />
  );
}

export function PlayCircleIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm4.879-2.773 4.264 2.559a.25.25 0 0 1 0 .428l-4.264 2.559A.25.25 0 0 1 6 10.559V5.442a.25.25 0 0 1 .379-.215Z"
    />
  );
}

export function BookIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.743 3.743 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Zm7.251 10.324.004-5.073-.002-2.253A2.25 2.25 0 0 0 5.003 2.5H1.5v9h3.757a3.75 3.75 0 0 1 1.994.574ZM8.755 4.75l-.004 7.322a3.752 3.752 0 0 1 1.992-.572H14.5v-9h-3.495a2.25 2.25 0 0 0-2.25 2.25Z"
    />
  );
}

export function GitBranchIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="#848d97"
      path="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Z"
    />
  );
}

export function CheckIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={12}
      defaultFill="currentColor"
      path="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"
    />
  );
}

export function AlertIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z"
    />
  );
}

export function InfoIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
    />
  );
}

export function ZapIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M9.504.43a1.516 1.516 0 0 1 2.437 1.713L10.415 5.5h2.123c1.57 0 2.346 1.909 1.22 3.004l-7.34 7.142a1.249 1.249 0 0 1-.871.354h-.302a1.25 1.25 0 0 1-1.157-1.723L5.633 10.5H3.462c-1.57 0-2.346-1.909-1.22-3.004L9.503.429Zm1.07 1.074L3.286 8.57a.25.25 0 0 0 .176.43h3.668a.75.75 0 0 1 .694 1.034L6.06 14.34l7.654-7.448a.25.25 0 0 0-.176-.43H9.25a.75.75 0 0 1-.683-1.06Z"
    />
  );
}

export function SearchIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z"
    />
  );
}

export function StackIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M6.762 1.324a2.75 2.75 0 0 1 2.476 0l5.483 2.742a.75.75 0 0 1 0 1.342L9.238 8.15a2.75 2.75 0 0 1-2.476 0L1.279 5.408a.75.75 0 0 1 0-1.342Zm1.806 1.342a1.25 1.25 0 0 0-1.136 0L3.427 4.737l4.005 2.002a1.25 1.25 0 0 0 1.136 0l4.005-2.002ZM1.279 8.408a.75.75 0 0 1 .671-1.342l5.482 2.741a1.25 1.25 0 0 0 1.136 0l5.482-2.741a.75.75 0 1 1 .671 1.342L9.238 11.15a2.75 2.75 0 0 1-2.476 0Zm0 3a.75.75 0 0 1 .671-1.342l5.482 2.741a1.25 1.25 0 0 0 1.136 0l5.482-2.741a.75.75 0 1 1 .671 1.342L9.238 14.15a2.75 2.75 0 0 1-2.476 0Z"
    />
  );
}

export function ShieldCheckIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M8.533.133a1.75 1.75 0 0 0-1.066 0l-5.25 1.68A1.75 1.75 0 0 0 1 3.48V7c0 1.566.32 3.182 1.303 4.682.983 1.498 2.585 2.813 5.032 3.855a1.697 1.697 0 0 0 1.33 0c2.447-1.042 4.049-2.357 5.032-3.855C14.68 10.182 15 8.566 15 7V3.48a1.75 1.75 0 0 0-1.217-1.667Zm-.61 1.429a.25.25 0 0 1 .153 0l5.25 1.68a.25.25 0 0 1 .174.238V7c0 1.358-.275 2.666-1.057 3.86-.784 1.194-2.121 2.34-4.366 3.297a.196.196 0 0 1-.154 0c-2.245-.956-3.582-2.104-4.366-3.298C2.775 9.666 2.5 8.36 2.5 7V3.48a.251.251 0 0 1 .174-.237l5.25-1.68ZM11.28 6.28a.749.749 0 0 0-.326-1.275.749.749 0 0 0-.734.215L7 8.44 5.78 7.22a.749.749 0 0 0-1.275.326.749.749 0 0 0 .215.734l1.75 1.75a.75.75 0 0 0 1.06 0Z"
    />
  );
}

export function PencilIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M11.013 1.427a1.75 1.75 0 0 1 2.474 0l1.086 1.086a1.75 1.75 0 0 1 0 2.474l-8.61 8.61c-.21.21-.47.364-.756.445l-3.251.93a.75.75 0 0 1-.927-.928l.929-3.25c.081-.286.235-.547.445-.758l8.61-8.61Zm.176 4.823L9.75 4.81l-6.286 6.287a.253.253 0 0 0-.064.108l-.558 1.953 1.953-.558a.253.253 0 0 0 .108-.064Zm1.238-3.763a.25.25 0 0 0-.354 0L10.811 3.75l1.439 1.44 1.263-1.263a.25.25 0 0 0 0-.354Z"
    />
  );
}

export function EyeIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M8 2c1.981 0 3.671.992 4.933 2.078 1.27 1.091 2.187 2.345 2.637 3.023a1.62 1.62 0 0 1 0 1.798c-.45.678-1.367 1.932-2.637 3.023C11.67 13.008 9.981 14 8 14c-1.981 0-3.671-.992-4.933-2.078C1.797 10.83.88 9.576.43 8.898a1.62 1.62 0 0 1 0-1.798c.45-.677 1.367-1.931 2.637-3.022C4.33 2.992 6.019 2 8 2ZM1.679 7.932a.12.12 0 0 0 0 .136c.411.622 1.241 1.75 2.366 2.717C5.176 11.758 6.527 12.5 8 12.5c1.473 0 2.825-.742 3.955-1.715 1.124-.967 1.954-2.096 2.366-2.717a.12.12 0 0 0 0-.136c-.412-.621-1.242-1.75-2.366-2.717C10.824 4.242 9.473 3.5 8 3.5c-1.473 0-2.825.742-3.955 1.715-1.124.967-1.954 2.096-2.366 2.717ZM8 10a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 10Z"
    />
  );
}

export function ClockIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm7-3.25v2.992l2.028.812a.75.75 0 0 1-.557 1.392l-2.5-1A.751.751 0 0 1 7 8.25v-3.5a.75.75 0 0 1 1.5 0Z"
    />
  );
}

export function GitCommitIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M11.93 8.5a4.002 4.002 0 0 1-7.86 0H.75a.75.75 0 0 1 0-1.5h3.32a4.002 4.002 0 0 1 7.86 0h3.32a.75.75 0 0 1 0 1.5Zm-1.43-.75a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z"
    />
  );
}

export function SlidersIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M15 2.75a.75.75 0 0 1-.75.75h-4a.75.75 0 0 1 0-1.5h4a.75.75 0 0 1 .75.75Zm-8.5.75v1.25a.75.75 0 0 0 1.5 0v-4a.75.75 0 0 0-1.5 0V2H1.75a.75.75 0 0 0 0 1.5H6.5Zm1.25 5.25a.75.75 0 0 0 0-1.5h-6a.75.75 0 0 0 0 1.5h6ZM15 8a.75.75 0 0 1-.75.75H11.5V10a.75.75 0 1 1-1.5 0V6a.75.75 0 0 1 1.5 0v1.25h2.75A.75.75 0 0 1 15 8Zm-9 5.25v-2a.75.75 0 0 0-1.5 0v1.25H1.75a.75.75 0 0 0 0 1.5H4.5v1.25a.75.75 0 0 0 1.5 0v-2Zm9 0a.75.75 0 0 1-.75.75h-6a.75.75 0 0 1 0-1.5h6a.75.75 0 0 1 .75.75Z"
    />
  );
}

export function LockIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M4 4a4 4 0 0 1 8 0v2h.25c.966 0 1.75.784 1.75 1.75v5.5A1.75 1.75 0 0 1 12.25 15h-8.5A1.75 1.75 0 0 1 2 13.25v-5.5C2 6.784 2.784 6 3.75 6H4Zm8.25 3.5h-8.5a.25.25 0 0 0-.25.25v5.5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25v-5.5a.25.25 0 0 0-.25-.25ZM10.5 6V4a2.5 2.5 0 1 0-5 0v2Z"
    />
  );
}

export function CommentIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M1 2.75C1 1.784 1.784 1 2.75 1h10.5c.966 0 1.75.784 1.75 1.75v7.5A1.75 1.75 0 0 1 13.25 12H9.06l-2.573 2.573A1.458 1.458 0 0 1 4 13.543V12H2.75A1.75 1.75 0 0 1 1 10.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h4.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"
    />
  );
}

export function StopIcon(props: OcticonProps) {
  return (
    <Octicon
      iconProps={props}
      defaultSize={14}
      defaultFill="currentColor"
      path="M4.47.22A.749.749 0 0 1 5 0h6c.199 0 .389.079.53.22l4.25 4.25c.141.14.22.331.22.53v6a.749.749 0 0 1-.22.53l-4.25 4.25A.749.749 0 0 1 11 16H5a.749.749 0 0 1-.53-.22L.22 11.53A.749.749 0 0 1 0 11V5c0-.199.079-.389.22-.53Zm.84 1.28L1.5 5.31v5.38l3.81 3.81h5.38l3.81-3.81V5.31L10.69 1.5ZM8 4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
    />
  );
}
