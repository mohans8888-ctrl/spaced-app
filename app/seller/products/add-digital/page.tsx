import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import Link from "next/link";
import { ArrowLeft, Upload, FileText, Image as ImageIcon, Eye } from "lucide-react";

export default function AddDigitalProduct() {
  return (
    <div className="min-h-screen bg-neutral-light/30">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <Link href="/seller/dashboard" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Dashboard
        </Link>

        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold font-heading text-neutral-dark mb-2">Add Digital Product</h1>
            <p className="text-muted-foreground mb-8">Sell ebooks, art, presets, templates, etc.</p>

            <form className="space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Product Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="space-y-2">
                            <label className="text-sm font-medium" htmlFor="title">Product Title</label>
                            <Input id="title" placeholder="e.g. Lightroom Presets 2024" />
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
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Digital File</CardTitle>
                        <CardDescription>Upload the file customers will download after purchase.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 flex flex-col items-center justify-center text-center hover:bg-neutral-50 transition-colors cursor-pointer">
                            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                                <FileText className="w-6 h-6" />
                            </div>
                            <h3 className="font-medium text-neutral-dark">Click to upload file</h3>
                            <p className="text-xs text-muted-foreground mt-1">PDF, ZIP, PNG, JPG (Max 500MB)</p>
                        </div>
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Preview Images</CardTitle>
                        <CardDescription>
                            Showcase your product.
                            <span className="text-primary font-medium ml-1">Watermark is automatically applied.</span>
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="aspect-square rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors flex flex-col items-center justify-center cursor-pointer bg-neutral-50 hover:bg-neutral-100">
                                <Upload className="w-6 h-6 text-muted-foreground mb-2" />
                                <span className="text-xs text-muted-foreground">Upload</span>
                            </div>
                             {/* Mock Preview */}
                             <div className="aspect-square rounded-lg bg-neutral-200 relative overflow-hidden group">
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Link href="/seller/products/123/preview">
                                        <Button size="sm" variant="secondary" className="h-8">
                                            <Eye className="w-3 h-3 mr-1" /> Preview
                                        </Button>
                                    </Link>
                                </div>
                                <ImageIcon className="w-8 h-8 text-neutral-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                             </div>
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
