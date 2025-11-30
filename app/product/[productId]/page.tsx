import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { ShieldCheck, Star, Download, Truck } from "lucide-react";

export default function ProductPage({ params }: { params: { productId: string } }) {
  // Mock product detail (In real app, fetch based on params.productId)
  // Using params to silence the warning, in real app it would be used
  const { productId } = params;
  console.log("Product ID:", productId);

  const product = {
    id: 1,
    name: "Vintage Batik Shirt",
    price: "RM 85.00",
    type: "Physical",
    description: "Authentic vintage batik shirt sourced from Kelantan. Made from high-quality cotton with traditional hand-printed motifs. Perfect for casual wear or formal events.",
    seller: "KampungStyle",
    rating: 4.8,
    reviews: 124
  };

  return (
    <div className="min-h-screen bg-neutral-light/30">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Gallery */}
            <div className="space-y-4">
                <div className="aspect-square bg-neutral-200 rounded-2xl w-full"></div>
                <div className="grid grid-cols-4 gap-4">
                    <div className="aspect-square bg-neutral-200 rounded-lg cursor-pointer ring-2 ring-primary ring-offset-2"></div>
                    <div className="aspect-square bg-neutral-200 rounded-lg cursor-pointer hover:opacity-80"></div>
                    <div className="aspect-square bg-neutral-200 rounded-lg cursor-pointer hover:opacity-80"></div>
                    <div className="aspect-square bg-neutral-200 rounded-lg cursor-pointer hover:opacity-80"></div>
                </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                         <Badge variant={product.type === "Digital" ? "secondary" : "default"}>
                            {product.type === "Digital" ? "Digital Download" : "Physical Item"}
                        </Badge>
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Star className="w-3 h-3 fill-accent text-accent" /> {product.rating} ({product.reviews} reviews)
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold font-heading text-neutral-dark mb-2">{product.name}</h1>
                    <p className="text-2xl font-bold text-primary">{product.price}</p>
                </div>

                <div className="h-px bg-border"></div>

                <div>
                    <h3 className="font-bold mb-2">Description</h3>
                    <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </div>

                <Card className="p-4 bg-white border-border/60">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-brand flex items-center justify-center text-white font-bold">
                            {product.seller[0]}
                        </div>
                        <div>
                            <p className="text-sm font-medium">Sold by</p>
                            <Link href="#" className="font-bold text-primary hover:underline">{product.seller}</Link>
                        </div>
                    </div>
                </Card>

                <div className="space-y-3 pt-4">
                    <Link href="/checkout" className="block w-full">
                        <Button size="lg" className="w-full text-lg font-bold">Buy Now</Button>
                    </Link>
                    <Button size="lg" variant="outline" className="w-full">Add to Cart</Button>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground pt-4">
                    <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-green-600" /> Secure Payment
                    </div>
                     <div className="flex items-center gap-2">
                        {product.type === "Digital" ? (
                            <><Download className="w-4 h-4 text-blue-600" /> Instant Download</>
                        ) : (
                            <><Truck className="w-4 h-4 text-blue-600" /> Fast Shipping</>
                        )}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
