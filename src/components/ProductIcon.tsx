import { Activity, Code2, Container, Factory, MessageSquare, Plug, Store, Users } from "lucide-react";
import type { ProductIconName } from "@/data/products";

const map = {
  factory: Factory,
  code: Code2,
  container: Container,
  activity: Activity,
  message: MessageSquare,
  plug: Plug,
  users: Users,
  store: Store,
} satisfies Record<ProductIconName, unknown>;

export default function ProductIcon({ icon, size = 20 }: { icon: ProductIconName; size?: number }) {
  const Icon = map[icon];
  return (
    <span className="inline-flex w-10 h-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-cyan/15 via-accent-blue/10 to-accent-violet/15 border border-white/10 text-accent-cyan">
      <Icon size={size} />
    </span>
  );
}
