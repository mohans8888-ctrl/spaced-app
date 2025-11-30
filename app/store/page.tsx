import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { Filter, Star } from "lucide-react";

// Mock Data
const PRODUCTS = [
  { id: 1, name: "Vintage Batik Shirt", price: "RM 85.00", type: "Physical", image: "bg-orange-100", rating: 4.8 },
  { id: 2, name: "Procreate Brushes: Myy Style", price: "RM 25.00", type: "Digital", image: "bg-blue-100", rating: 5.0 },
  { id: 3, name: "Handmade Clay Earrings", price: "RM 35.00", type: "Physical", image: "bg-pink-100", rating: 4.9 },
  { id: 4, name: "Resume Template Clean", price: "RM 15.00", type: "Digital", image: "bg-gray-100", rating: 4.5 },
  { id: 5, name: "Sambal Nyet Berapi", price: "RM 18.00", type: "Physical", image: "bg-red-100", rating: 5.0 },
  { id: 6, name: "KL City Photography Pack", price: "RM 45.00", type: "Digital", image: "bg-indigo-100", rating: 4.7 },
];

export default function StorePage() {
  return (
    <div className="min-h-screen bg-neutral-light/30">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold font-heading text-neutral-dark">Marketplace</h1>
            <p className="text-muted-foreground">Discover unique items from Malaysian sellers.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" /> Filter
            </Button>
            <Button variant="default">All Items</Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((product) => (
            <Card key={product.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all group">
              <Link href={`/product/${product.id}`}>
                <div className={`aspect-square ${product.image} relative`}>
                    <Badge variant={product.type === "Digital" ? "secondary" : "default"} className="absolute top-2 left-2 shadow-sm">
                        {product.type}
                    </Badge>
                </div>
                <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-neutral-dark line-clamp-1 group-hover:text-primary transition-colors">{product.name}</h3>
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                        <Star className="w-3 h-3 fill-accent text-accent" />
                        <span className="text-xs text-muted-foreground">{product.rating}</span>
                    </div>
                    <p className="font-bold text-lg text-primary">{product.price}</p>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
