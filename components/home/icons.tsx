import { Minus, Plus } from "lucide-react";

export { ArrowUpRight as NorthEast, RefreshCw as Refresh, Scan, Search, Users as Team } from "lucide-react";

export function DisclosureIcon({ className = "" }: { className?: string }) {
  return (
    <span className={`icon-swap ${className}`} aria-hidden="true">
      <Plus />
      <Minus />
    </span>
  );
}
