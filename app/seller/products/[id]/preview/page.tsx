import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function DigitalPreview() {
  return (
    <div className="min-h-screen bg-neutral-900 flex flex-col items-center justify-center p-4">

      <div className="absolute top-4 left-4 z-10">
        <Link href="/seller/products/add-digital">
             <Button variant="outline" className="text-white border-white/20 hover:bg-white/10">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back
             </Button>
        </Link>
      </div>

      <div className="relative max-w-4xl w-full aspect-video bg-neutral-800 rounded-lg overflow-hidden shadow-2xl">
          {/* Mock Content */}
          <div className="absolute inset-0 flex items-center justify-center text-neutral-600">
              <span className="text-4xl font-bold opacity-20">Original Content</span>
          </div>

          {/* Watermark Overlay */}
          <div className="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3 opacity-30 select-none">
                {[...Array(9)].map((_, i) => (
                    <div key={i} className="flex items-center justify-center transform -rotate-12">
                        <span className="text-2xl font-bold text-white/50">JualJom Preview</span>
                    </div>
                ))}
          </div>

          <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
              <h2 className="text-2xl font-bold font-heading mb-2">Digital Art Print #001</h2>
              <p className="text-neutral-300 max-w-lg">
                  This is how your customers will see the preview. The actual download file will not have watermarks.
              </p>
          </div>
      </div>

       <div className="mt-8 flex gap-4">
          <Button className="bg-white text-neutral-900 hover:bg-white/90 font-bold">
              Adjust Watermark
          </Button>
          <Button variant="outline" className="text-white border-white/20 hover:bg-white/10">
              Change Image
          </Button>
      </div>

    </div>
  );
}
