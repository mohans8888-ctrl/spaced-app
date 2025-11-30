import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import Link from "next/link";
import { ArrowLeft, Upload, Image as ImageIcon } from "lucide-react";

export default function AddPhysicalProduct() {
  return (
    <div className="min-h-screen bg-neutral-light/30">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <Link href="/seller/dashboard" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Dashboard
        </Link>

        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold font-heading text-neutral-dark mb-2">Add Physical Product</h1>
            <p className="text-muted-foreground mb-8">List items for shipping or local pickup.</p>

            <form className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Product Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="space-y-2">
                            <label className="text-sm font-medium" htmlFor="title">Product Title</label>
                            <Input id="title" placeholder="e.g. Handmade Leather Wallet" />
                        </div>
                         <div className="space-y-2">
                            <label className="text-sm font-medium" htmlFor="price">Price (RM)</label>
                            <Input id="price" type="number" placeholder="0.00" />
                        </div>
                         <div className="space-y-2">
                            <label className="text-sm font-medium" htmlFor="description">Description</label>
                            <textarea
                                id="description"
                                className="flex min-h-[120px] w-full rounded-md border border-input bg-white px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-sans"
                                placeholder="Describe your product..."
                            />
                        </div>
                         <div className="space-y-2">
                            <label className="text-sm font-medium" htmlFor="stock">Stock Quantity</label>
                            <Input id="stock" type="number" placeholder="1" />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Images</CardTitle>
                        <CardDescription>Add up to 5 images. First image is the cover.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="aspect-square rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors flex flex-col items-center justify-center cursor-pointer bg-neutral-50 hover:bg-neutral-100">
                                <Upload className="w-6 h-6 text-muted-foreground mb-2" />
                                <span className="text-xs text-muted-foreground">Upload</span>
                            </div>
                            <div className="aspect-square rounded-lg bg-neutral-100 flex items-center justify-center text-muted-foreground">
                                <ImageIcon className="w-6 h-6 opacity-20" />
                            </div>
                            <div className="aspect-square rounded-lg bg-neutral-100 flex items-center justify-center text-muted-foreground">
                                <ImageIcon className="w-6 h-6 opacity-20" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Shipping</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="space-y-2">
                            <label className="text-sm font-medium" htmlFor="weight">Weight (kg)</label>
                            <Input id="weight" type="number" step="0.1" placeholder="0.5" />
                        </div>
                        <div className="flex items-center gap-2">
                            <input type="checkbox" id="pickup" className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4" />
                            <label htmlFor="pickup" className="text-sm font-medium">Available for meetup/pickup</label>
                        </div>
                    </CardContent>
                </Card>

                <div className="flex justify-end gap-4">
                    <Button variant="ghost">Cancel</Button>
                    <Button type="submit" className="font-bold">Publish Product</Button>
                </div>
            </form>
        </div>
      </div>
    </div>
  );
}
