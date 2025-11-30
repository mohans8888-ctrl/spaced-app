import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { Card, CardTitle, CardHeader } from "@/components/ui/Card";
import Link from "next/link";
import { CheckCircle, Download, ArrowRight, Package } from "lucide-react";

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-neutral-light/30">
      <Navbar />

      <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center">

        <div className="text-center space-y-4 mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 mb-6">
                <CheckCircle className="w-10 h-10" />
            </div>
            <h1 className="text-4xl font-bold font-heading text-neutral-dark">Order Confirmed!</h1>
            <p className="text-lg text-muted-foreground">Thank you for your purchase. Your order #12345 has been processed.</p>
        </div>

        <Card className="max-w-2xl w-full">
            <CardHeader className="border-b border-border">
                <CardTitle>Your Downloads & Items</CardTitle>
            </CardHeader>
            <div className="divide-y divide-border">
                 {/* Physical Item */}
                <div className="p-6 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-neutral-200 rounded-md flex items-center justify-center">
                             <Package className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div>
                            <h3 className="font-bold text-neutral-dark">Vintage Batik Shirt</h3>
                            <p className="text-xs text-muted-foreground">Physical Item • Pending Shipment</p>
                        </div>
                    </div>
                    <Button variant="outline" size="sm" disabled>
                        Track Order
                    </Button>
                </div>

                {/* Digital Item */}
                <div className="p-6 flex items-center justify-between bg-secondary/5">
                     <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-md flex items-center justify-center">
                             <Download className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <h3 className="font-bold text-neutral-dark">Procreate Brushes</h3>
                            <p className="text-xs text-muted-foreground">Digital Download • 25MB</p>
                        </div>
                    </div>
                    <Button size="sm" className="gap-2">
                        <Download className="w-4 h-4" /> Download
                    </Button>
                </div>
            </div>
        </Card>

        <div className="mt-8 flex gap-4">
            <Link href="/store">
                <Button variant="outline">Continue Shopping</Button>
            </Link>
             <Link href="/">
                <Button>Go to Home <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </Link>
        </div>

      </div>
    </div>
  );
}
