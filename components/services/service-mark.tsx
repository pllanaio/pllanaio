import { Cloud, CodeXml, Globe, Monitor } from "lucide-react";
import type { ServicePackageId } from "@/lib/services/types";

const marks = { web: Globe, workplace: Monitor, cloud: Cloud, individual: CodeXml };

export function ServiceMark({ packageId }: { packageId: ServicePackageId }) {
  const Icon = marks[packageId];
  return (
    <span className="service-mark" aria-hidden="true">
      <Icon strokeWidth="1.5" />
    </span>
  );
}
