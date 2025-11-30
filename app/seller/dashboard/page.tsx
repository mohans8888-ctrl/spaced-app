import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { Package, DollarSign, TrendingUp, Settings } from "lucide-react";

export default function SellerDashboard() {
  return (
    <div className="min-h-screen bg-neutral-light/30">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
                <h1 className="text-3xl font-bold font-heading text-neutral-dark">Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, Kedai Runcit Digital.</p>
            </div>
            <div className="flex gap-2">
                 <Link href="/seller/products/add-physical">
                    <Button variant="outline" className="gap-2">
                         Physical Product
                    </Button>
                </Link>
                <Link href="/seller/products/add-digital">
                    <Button className="gap-2 bg-primary text-white hover:bg-primary/90">
                         Digital Product
                    </Button>
                </Link>
            </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card>
                <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Total Revenue</span>
                        <DollarSign className="w-4 h-4 text-primary" />
                    </div>
                    <div className="text-2xl font-bold font-heading">RM 1,240.50</div>
                    <div className="text-xs text-green-600 flex items-center mt-1">
                        <TrendingUp className="w-3 h-3 mr-1" /> +12.5% from last month
                    </div>
                </CardContent>
            </Card>
             <Card>
                <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Orders</span>
                        <Package className="w-4 h-4 text-secondary" />
                    </div>
                    <div className="text-2xl font-bold font-heading">45</div>
                    <div className="text-xs text-muted-foreground mt-1">
                        12 pending shipment
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-muted-foreground">Active Products</span>
                        <Package className="w-4 h-4 text-accent" />
                    </div>
                    <div className="text-2xl font-bold font-heading">8</div>
                    <div className="text-xs text-muted-foreground mt-1">
                        2 out of stock
                    </div>
                </CardContent>
            </Card>
             <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium opacity-80">Store Views</span>
                        <Settings className="w-4 h-4 opacity-80" />
                    </div>
                    <div className="text-2xl font-bold font-heading">3.2k</div>
                    <div className="text-xs opacity-80 mt-1">
                       All time views
                    </div>
                </CardContent>
            </Card>
        </div>

        {/* Recent Orders / Products */}
        <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold font-heading">Recent Orders</h2>
                    <Link href="#" className="text-primary text-sm font-medium hover:underline">View All</Link>
                </div>
                <Card>
                    <div className="divide-y divide-border">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="p-4 flex items-center justify-between hover:bg-neutral-light/20 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded bg-neutral-200 flex items-center justify-center font-bold text-muted-foreground">#{1000 + i}</div>
                                    <div>
                                        <div className="font-medium text-sm">Vintage Batik Shirt</div>
                                        <div className="text-xs text-muted-foreground">Buyer: Ali Ahmad • 2 mins ago</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-sm">RM 85.00</div>
                                    <Badge variant="outline" className="text-xs border-orange-200 bg-orange-50 text-orange-700">Pending</Badge>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>

            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold font-heading">Your Products</h2>
                    <Link href="#" className="text-primary text-sm font-medium hover:underline">View All</Link>
                </div>
                 <Card>
                    <div className="divide-y divide-border">
                        <div className="p-4 flex gap-3">
                            <div className="w-12 h-12 bg-neutral-200 rounded-md"></div>
                            <div>
                                <div className="font-medium text-sm">Vintage Batik Shirt</div>
                                <div className="text-xs text-muted-foreground">RM 85.00 • Physical</div>
                            </div>
                        </div>
                        <div className="p-4 flex gap-3">
                            <div className="w-12 h-12 bg-blue-100 rounded-md"></div>
                            <div>
                                <div className="font-medium text-sm">Procreate Brushes</div>
                                <div className="text-xs text-muted-foreground">RM 25.00 • Digital</div>
                            </div>
                        </div>
                         <div className="p-4 flex gap-3">
                            <div className="w-12 h-12 bg-pink-100 rounded-md"></div>
                            <div>
                                <div className="font-medium text-sm">Clay Earrings</div>
                                <div className="text-xs text-muted-foreground">RM 35.00 • Physical</div>
                            </div>
                        </div>
                    </div>
                    <div className="p-3 border-t border-border">
                        <Link href="/seller/products/add-physical">
                            <Button variant="ghost" className="w-full text-sm h-8">Add New Product</Button>
                        </Link>
                    </div>
                </Card>
            </div>
        </div>

      </div>
    </div>
  );
}
