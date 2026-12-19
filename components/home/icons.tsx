import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

function LineIcon({ children, ...props }: Props) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      {children}
    </svg>
  );
}

export function NorthEast(props: Props) {
  return <LineIcon {...props}><path d="M5 19 19 5M5 5h14v14" /></LineIcon>;
}

export function Scan() {
  return <LineIcon><path d="M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5m0 6v5a1 1 0 0 1-1 1h-5m-6 0H4a1 1 0 0 1-1-1v-5" /></LineIcon>;
}

export function Search() {
  return <LineIcon><circle cx="10.5" cy="10.5" r="8.5" /><path d="m17 17 5 5" /></LineIcon>;
}

export function Team() {
  return (
    <LineIcon>
      <circle cx="12" cy="7" r="3.3" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0M18 5a3 3 0 0 1 0 6m1 3a5 5 0 0 1 4 5M6 5a3 3 0 0 0 0 6m-1 3a5 5 0 0 0-4 5" />
    </LineIcon>
  );
}

export function Refresh() {
  return <LineIcon><path d="M2.5 11a9.5 9.5 0 0 1 16-6L21 8M21 3v5h-5m5.5 5a9.5 9.5 0 0 1-16 6L3 16m0 5v-5h5" /></LineIcon>;
}
