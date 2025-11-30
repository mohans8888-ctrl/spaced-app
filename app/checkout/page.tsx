import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import Link from "next/link";
import { Trash2, CreditCard } from "lucide-react";

export default function Checkout() {
  return (
    <div className="min-h-screen bg-neutral-light/30">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold font-heading text-neutral-dark mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">

                {/* Cart Items */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-xl">Your Cart (2 items)</CardTitle>
                    </CardHeader>
                    <div className="divide-y divide-border">
                        <div className="p-6 flex gap-4">
                            <div className="w-20 h-20 bg-neutral-200 rounded-md"></div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-neutral-dark">Vintage Batik Shirt</h3>
                                    <span className="font-bold text-primary">RM 85.00</span>
                                </div>
                                <p className="text-sm text-muted-foreground">Size: M</p>
                                <div className="flex items-center justify-between mt-4">
                                     <div className="flex items-center gap-2">
                                        <button className="w-6 h-6 rounded border flex items-center justify-center">-</button>
                                        <span className="text-sm font-medium">1</span>
                                        <button className="w-6 h-6 rounded border flex items-center justify-center">+</button>
                                     </div>
                                     <button className="text-red-500 hover:text-red-600">
                                        <Trash2 className="w-4 h-4" />
                                     </button>
                                </div>
                            </div>
                        </div>
                        <div className="p-6 flex gap-4">
                            <div className="w-20 h-20 bg-blue-100 rounded-md"></div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-neutral-dark">Procreate Brushes</h3>
                                    <span className="font-bold text-primary">RM 25.00</span>
                                </div>
                                <p className="text-sm text-muted-foreground">Digital Download</p>
                                <div className="flex items-center justify-between mt-4">
                                     <span className="text-sm text-muted-foreground">Qty: 1</span>
                                     <button className="text-red-500 hover:text-red-600">
                                        <Trash2 className="w-4 h-4" />
                                     </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Shipping Info */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-xl">Shipping Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">First Name</label>
                                <Input placeholder="John" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Last Name</label>
                                <Input placeholder="Doe" />
                            </div>
                        </div>
                         <div className="space-y-2">
                            <label className="text-sm font-medium">Address</label>
                            <Input placeholder="123 Jalan Ampang" />
                        </div>
                         <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">City</label>
                                <Input placeholder="Kuala Lumpur" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Postcode</label>
                                <Input placeholder="50450" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
                <Card className="sticky top-24">
                    <CardHeader>
                        <CardTitle className="text-xl">Order Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span>RM 110.00</span>
                        </div>
                         <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Shipping</span>
                            <span>RM 5.00</span>
                        </div>
                         <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Tax</span>
                            <span>RM 0.00</span>
                        </div>
                        <div className="border-t border-border pt-4 flex justify-between font-bold text-lg">
                             <span>Total</span>
                            <span className="text-primary">RM 115.00</span>
                        </div>

                        <div className="space-y-3 pt-4">
                            <h4 className="font-medium text-sm">Payment Method</h4>
                             <div className="grid grid-cols-3 gap-2">
                                <div className="border rounded p-2 flex items-center justify-center cursor-pointer hover:border-primary transition-colors bg-white">
                                    <span className="text-xs font-bold">FPX</span>
                                </div>
                                <div className="border rounded p-2 flex items-center justify-center cursor-pointer border-primary bg-primary/5">
                                    <span className="text-xs font-bold text-primary">Cards</span>
                                </div>
                                <div className="border rounded p-2 flex items-center justify-center cursor-pointer hover:border-primary transition-colors bg-white">
                                    <span className="text-xs font-bold">E-Wallet</span>
                                </div>
                             </div>
                        </div>

                        <Link href="/success" className="block w-full pt-4">
                            <Button className="w-full h-12 text-lg font-bold">
                                Pay RM 115.00
                            </Button>
                        </Link>

                        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                            <CreditCard className="w-3 h-3" /> Secure SSL Encryption
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </div>
  );
}
