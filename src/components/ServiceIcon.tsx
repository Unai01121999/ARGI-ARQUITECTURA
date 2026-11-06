import { Factory, House, Landmark, Users, type LucideProps } from "lucide-react";
import type { ServiceIcon as IconKey } from "@/data/services";

const map = { home: House, users: Users, factory: Factory, landmark: Landmark } as const;

export function ServiceIcon({ icon, ...props }: { icon: IconKey } & LucideProps) {
  const Icon = map[icon];
  return <Icon strokeWidth={1.5} aria-hidden {...props} />;
}
