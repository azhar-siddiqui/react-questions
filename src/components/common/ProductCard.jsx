import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { ShoppingCart } from "lucide-react";

export function ProductCard({ product }) {
  return (
    <Card
      key={product.id}
      className="group flex flex-col h-full overflow-hidden border border-zinc-200/80 hover:border-zinc-300 hover:shadow-md transition-all duration-200 bg-white [--card-spacing:--spacing(0)]"
    >
      {/* Media Container Box */}
      <div className="relative aspect-square w-full bg-zinc-50/50 flex items-center justify-center p-4 overflow-hidden border-b border-zinc-100/60">
        <img
          src={product.thumbnail || (product.images && product.images[0])}
          alt={product.title}
          className="object-contain w-full h-full max-h-45 p-2 mix-blend-multiply group-hover:scale-105 transition-transform duration-200"
        />

        {/* Right Absolute Layout: Dynamic Stock Pill */}
        {product.stock <= 5 && product.stock > 0 && (
          <Badge className="absolute top-2.5 right-2.5 text-[10px] bg-amber-500 text-white font-semibold px-2 py-0.5 hover:bg-amber-500">
            Low Stock
          </Badge>
        )}
        {product.stock === 0 && (
          <Badge className="absolute top-2.5 right-2.5 text-[10px] bg-rose-600 text-white font-semibold px-2 py-0.5 hover:bg-rose-600">
            Out of stock
          </Badge>
        )}
      </div>

      {/* Core Context Typography */}
      <CardHeader className="px-4 py-0 space-y-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
          {product.brand || "Generic"}
        </span>
        <h3
          className="font-semibold text-zinc-900 line-clamp-1 group-hover:text-primary transition-colors cursor-pointer text-sm md:text-base"
          title={product.title}
        >
          {product.title}
        </h3>
      </CardHeader>

      {/* Footer Panel: Pricing & Primary Checkout Event CTA */}
      <CardFooter className="p-4 pt-0 flex items-center justify-between border-t border-zinc-50 mt-auto bg-zinc-50/30">
        <div className="flex flex-col">
          <span className="text-lg font-extrabold text-zinc-900">
            ${product.price}
          </span>
        </div>

        <Button
          size="sm"
          className="h-8 px-3 text-xs gap-1"
          disabled={product.stock === 0}
        >
          <ShoppingCart className="w-3 h-3" />
          Add
        </Button>
      </CardFooter>
    </Card>
  );
}
