import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { ArrowRight, Zap, Shield, Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-neutral-light/50 py-16 md:py-24">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="px-3 py-1 text-sm rounded-full text-primary font-bold">
                🇲🇾 #1 Platform for Malaysian Creators
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-heading text-neutral-dark leading-tight">
                Sell <span className="text-primary">Anything</span>,<br />
                Anywhere in Malaysia.
              </h1>
              <p className="text-lg text-muted-foreground font-sans max-w-lg">
                From digital downloads to physical goods. JualJom makes it simple, fast, and secure for everyone.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link href="/seller/register">
                  <Button size="lg" className="bg-primary text-white hover:bg-primary/90 font-bold px-8">
                    Start Selling Now
                  </Button>
                </Link>
                <Link href="/store">
                  <Button variant="outline" size="lg" className="font-medium">
                    Browse Marketplace
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-brand rounded-2xl opacity-20 blur-xl"></div>
              <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden p-6 border border-border/50">
                 {/* Mock UI for Hero Image */}
                 <div className="flex items-center justify-between mb-6">
                    <div className="h-3 w-20 bg-neutral-200 rounded-full"></div>
                    <div className="flex gap-2">
                        <div className="h-8 w-8 rounded-full bg-secondary/20"></div>
                        <div className="h-8 w-8 rounded-full bg-accent/20"></div>
                    </div>
                 </div>
                 <div className="space-y-4">
                    <div className="h-40 bg-neutral-100 rounded-xl w-full flex items-center justify-center text-neutral-400">
                        Product Preview
                    </div>
                    <div className="space-y-2">
                        <div className="h-4 w-3/4 bg-neutral-200 rounded"></div>
                        <div className="h-4 w-1/2 bg-neutral-200 rounded"></div>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                        <div className="h-6 w-24 bg-primary/20 rounded"></div>
                        <div className="h-10 w-32 bg-secondary rounded-lg"></div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-3xl font-bold font-heading text-neutral-dark">Why choose JualJom?</h2>
              <p className="text-muted-foreground">We combine the simplicity of social selling with the power of an e-commerce platform.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="pt-8 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center text-primary mb-4">
                    <Zap className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-neutral-dark">Instant Setup</h3>
                  <p className="text-muted-foreground">Create your store in less than 2 minutes. No coding required, just upload and sell.</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="pt-8 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-accent mb-4">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-neutral-dark">Secure Payments</h3>
                  <p className="text-muted-foreground">Integrated with all major Malaysian banks and e-wallets. Safe for you and your customers.</p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="pt-8 space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <Heart className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-heading text-neutral-dark">Community First</h3>
                  <p className="text-muted-foreground">Join thousands of Malaysian creators and sellers growing their business together.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Categories CTA */}
        <section className="py-16 bg-gradient-brand text-white">
           <div className="container mx-auto px-4 text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold font-heading">Ready to start your journey?</h2>
              <p className="text-white/80 max-w-xl mx-auto text-lg">Whether you are selling digital art, handmade crafts, or vintage clothes, JualJom is the place for you.</p>
              <div className="flex justify-center gap-4">
                  <Button size="lg" variant="secondary" className="font-bold text-primary">
                      Open Your Shop
                      <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
              </div>
           </div>
        </section>
      </main>

      <footer className="bg-neutral-dark text-white py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
                <h3 className="text-2xl font-bold font-heading text-primary">JualJom</h3>
                <p className="text-neutral-400 text-sm">The best place for Malaysians to buy and sell.</p>
            </div>
            <div>
                <h4 className="font-bold mb-4">Platform</h4>
                <ul className="space-y-2 text-neutral-400 text-sm">
                    <li><Link href="/store" className="hover:text-white">Marketplace</Link></li>
                    <li><Link href="/seller/register" className="hover:text-white">Sell</Link></li>
                    <li><Link href="#" className="hover:text-white">Pricing</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold mb-4">Support</h4>
                <ul className="space-y-2 text-neutral-400 text-sm">
                    <li><Link href="#" className="hover:text-white">Help Center</Link></li>
                    <li><Link href="#" className="hover:text-white">Terms of Service</Link></li>
                    <li><Link href="#" className="hover:text-white">Privacy Policy</Link></li>
                </ul>
            </div>
             <div>
                <h4 className="font-bold mb-4">Contact</h4>
                <p className="text-neutral-400 text-sm">hello@jualjom.my</p>
                <p className="text-neutral-400 text-sm">Kuala Lumpur, Malaysia</p>
            </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-white/10 text-center text-neutral-500 text-sm">
            © 2024 JualJom. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
