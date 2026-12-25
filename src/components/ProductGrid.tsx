import type { Product } from "@/data/products";
import ProductCard from "./ProductCard";

// Three-column grid. A lone last card spans the row so the grid never ends on a gap.
export default function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
      {items.map((p, i) => {
        const last = i === items.length - 1;
        const span = `${last && items.length % 2 === 1 ? "md:col-span-2" : ""} ${
          last && items.length % 3 === 1 ? "lg:col-span-3" : "lg:col-span-1"
        }`;
        return <ProductCard key={p.slug} p={p} className={span} />;
      })}
    </div>
  );
}
