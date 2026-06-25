import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RefreshCw, Shield, ShoppingCart, Star, Truck } from "lucide-react";
import { useState } from "react";
const product = {
  id: 1,
  title: "Essence Mascara Lash Princess",
  description:
    "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
  category: "beauty",
  price: 9.99,
  discountPercentage: 10.48,
  rating: 2.56,
  stock: 99,
  tags: ["beauty", "mascara"],
  brand: "Essence",
  sku: "BEA-ESS-ESS-001",
  weight: 4,
  dimensions: {
    width: 15.14,
    height: 13.08,
    depth: 22.99,
  },
  warrantyInformation: "1 week warranty",
  shippingInformation: "Ships in 3-5 business days",
  availabilityStatus: "In Stock",
  reviews: [
    {
      rating: 3,
      comment: "Would not recommend!",
      date: "2025-04-30T09:41:02.053Z",
      reviewerName: "Eleanor Collins",
      reviewerEmail: "eleanor.collins@x.dummyjson.com",
    },
    {
      rating: 4,
      comment: "Very satisfied!",
      date: "2025-04-30T09:41:02.053Z",
      reviewerName: "Lucas Gordon",
      reviewerEmail: "lucas.gordon@x.dummyjson.com",
    },
    {
      rating: 5,
      comment: "Highly impressed!",
      date: "2025-04-30T09:41:02.053Z",
      reviewerName: "Eleanor Collins",
      reviewerEmail: "eleanor.collins@x.dummyjson.com",
    },
  ],
  returnPolicy: "No return policy",
  minimumOrderQuantity: 48,
  meta: {
    createdAt: "2025-04-30T09:41:02.053Z",
    updatedAt: "2025-04-30T09:41:02.053Z",
    barcode: "5784719087687",
    qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
  },
  images: [
    "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
  ],
  thumbnail:
    "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
};

export function ProductDetailPageDesign() {
  // Gracefully handle missing product payload to avoid app crashes
  if (!product)
    return (
      <div className="p-8 text-center text-muted-foreground">
        No product data available.
      </div>
    );

  // Track currently selected layout image
  const [activeImage, setActiveImage] = useState(
    product.images && product.images.length > 0
      ? product.images[0]
      : product.thumbnail,
  );

  // Compute original value derived from raw discount properties
  const originalPrice = (
    product.price /
    (1 - product.discountPercentage / 100)
  ).toFixed(2);

  // Extract visual avatar abbreviation labels dynamically
  const getInitials = (name) => {
    if (!name) return "??";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
      {/* LEFT COLUMN: Media Showcase */}
      <div className="space-y-4 md:sticky md:top-6">
        <Card className="overflow-hidden relative border-muted aspect-square flex items-center justify-center bg-zinc-50/50">
          <img
            src={activeImage}
            alt={product.title}
            className="object-contain w-full h-full max-h-125 p-6 mix-blend-multiply transition-all duration-200"
          />
          {product.discountPercentage > 0 && (
            <Badge
              variant="destructive"
              className="absolute top-4 left-4 text-xs font-semibold px-2.5 py-1 tracking-wide"
            >
              {product.discountPercentage}% OFF
            </Badge>
          )}
        </Card>

        {/* Dynamic Image Thumbnails Selection */}
        {product.images && product.images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {product.images.map((img, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(img)}
                className={`w-20 h-20 border-2 rounded-lg overflow-hidden bg-white p-1 shrink-0 transition-all ${
                  activeImage === img
                    ? "border-zinc-900 ring-2 ring-zinc-900/10"
                    : "border-zinc-200 hover:border-zinc-400"
                }`}
              >
                <img
                  src={img}
                  alt={`Preview ${index}`}
                  className="w-full h-full object-contain"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* RIGHT COLUMN: Product Core Logic */}
      <div className="space-y-6">
        {/* Brand & Heading text */}
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-widest text-muted-foreground font-bold">
            {product.brand}
          </span>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 leading-tight">
            {product.title}
          </h1>

          {/* Tag Badges */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {product.tags?.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="capitalize text-[11px] font-medium px-2 py-0.5"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Rating Metrics & Availability Bar */}
        <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-sm">
          <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-0.5 rounded border border-amber-200 font-semibold">
            <Star className="w-3.5 h-3.5 fill-current" />
            {Number(product.rating).toFixed(2)}
          </div>
          <Separator orientation="vertical" className="hidden sm:block h-4" />
          <span className="text-muted-foreground">
            {product.reviews?.length || 0} Verified Reviews
          </span>
          <Separator orientation="vertical" className="hidden sm:block h-4" />
          <span
            className={`font-semibold ${product.stock > 0 ? "text-emerald-600" : "text-rose-600"}`}
          >
            {product.availabilityStatus} ({product.stock} units remaining)
          </span>
        </div>

        {/* Clean Pricing Dashboard */}
        <div className="space-y-1 bg-zinc-50 p-4 rounded-xl border border-zinc-100">
          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-extrabold tracking-tight text-zinc-900">
              ${product.price}
            </span>
            {product.discountPercentage > 0 && (
              <span className="text-muted-foreground line-through text-lg">
                ${originalPrice}
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            Minimum Order Quantity: {product.minimumOrderQuantity || 1} units
          </p>
        </div>

        {/* Main Body Copy */}
        <p className="text-zinc-600 text-sm leading-relaxed">
          {product.description}
        </p>

        {/* Primary Checkout Button */}
        <Button
          className="w-full h-12 text-md font-semibold gap-2 shadow-sm"
          disabled={product.stock === 0}
        >
          <ShoppingCart className="w-4 h-4" />
          Add to Cart
        </Button>

        {/* Trust Badges Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs text-zinc-600">
          <div className="flex items-center gap-2 p-3 bg-zinc-50/50 rounded-lg border border-zinc-100">
            <Truck className="w-4 h-4 text-zinc-500 shrink-0" />
            <span>{product.shippingInformation}</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-zinc-50/50 rounded-lg border border-zinc-100">
            <Shield className="w-4 h-4 text-zinc-500 shrink-0" />
            <span>{product.warrantyInformation}</span>
          </div>
          <div className="flex items-center gap-2 p-3 bg-zinc-50/50 rounded-lg border border-zinc-100">
            <RefreshCw className="w-4 h-4 text-zinc-500 shrink-0" />
            <span>{product.returnPolicy}</span>
          </div>
        </div>

        <Separator />

        {/* BOTTOM METADATA: Dynamic Tabs Navigation */}
        <Tabs defaultValue="specs" className="w-full pt-2">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="specs">Specifications</TabsTrigger>
            <TabsTrigger value="reviews">
              Reviews ({product.reviews?.length || 0})
            </TabsTrigger>
          </TabsList>

          {/* Technical Specs Layout view */}
          <TabsContent value="specs" className="mt-4">
            <Card>
              <CardContent className="p-4 space-y-3 text-sm">
                <div className="flex justify-between py-1.5 border-b border-zinc-100">
                  <span className="text-muted-foreground">SKU</span>
                  <span className="font-mono font-medium text-zinc-800">
                    {product.sku}
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-zinc-100">
                  <span className="text-muted-foreground">Weight</span>
                  <span className="font-medium text-zinc-800">
                    {product.weight}g
                  </span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-muted-foreground">
                    Dimensions (W × H × D)
                  </span>
                  <span className="font-medium text-zinc-800">
                    {product.dimensions?.width} × {product.dimensions?.height} ×{" "}
                    {product.dimensions?.depth} cm
                  </span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* User Reviews Module */}
          <TabsContent value="reviews" className="mt-4 space-y-3">
            {product.reviews && product.reviews.length > 0 ? (
              product.reviews.map((review, idx) => (
                <Card key={idx} className="bg-white">
                  <CardContent className="p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-zinc-100 text-[10px] text-zinc-700 font-bold">
                            {getInitials(review.reviewerName)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-xs font-semibold text-zinc-800">
                            {review.reviewerName}
                          </p>
                          <p className="text-[10px] text-muted-foreground">
                            {new Date(review.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      {/* Display Individual Stars rating */}
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${i < review.rating ? "fill-amber-400 text-amber-400" : "text-zinc-200"}`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-zinc-600 pl-11 italic">
                      "{review.comment}"
                    </p>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                No reviews yet for this product.
              </p>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
