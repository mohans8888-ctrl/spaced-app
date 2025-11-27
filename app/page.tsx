"use client";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Heart, Users, School, Gift } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="px-6 h-16 flex items-center justify-between border-b border-border bg-white sticky top-0 z-10">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">S</div>
           <span className="font-bold text-xl tracking-tight text-primary-foreground text-teal-700">Spaced</span>
        </div>
        <nav className="hidden md:flex gap-6 text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#how-it-works" className="hover:text-primary transition-colors">How it works</Link>
          <Link href="#testimonials" className="hover:text-primary transition-colors">Community</Link>
        </nav>
        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="ghost">Log in</Button>
          </Link>
          <Link href="/signup">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="py-20 px-6 md:px-12 lg:px-24 bg-gradient-to-br from-teal-50 to-orange-50">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900">
              Micro-funding for <span className="text-primary">Schools</span> & <span className="text-secondary">Life Events</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Empower your community with warm, trusted campaigns. From school trips to wedding gifts, Spaced makes giving simple and meaningful.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
               <Link href="/signup">
                  <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-12 rounded-full">Start a Campaign</Button>
               </Link>
               <Link href="#explore">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8 h-12 rounded-full bg-white/50 backdrop-blur-sm">Explore Campaigns</Button>
               </Link>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-20 px-6 md:px-12 lg:px-24">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Designed for Your Community</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="bg-white border-0 shadow-lg shadow-teal-100/50">
                <CardContent className="pt-8 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                    <School className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold">For Schools</h3>
                  <p className="text-muted-foreground">
                    Empower PTAs, clubs, and sports teams with verified sub-campaigns and transparent reporting.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-white border-0 shadow-lg shadow-orange-100/50">
                <CardContent className="pt-8 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                    <Gift className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold">Life Events</h3>
                  <p className="text-muted-foreground">
                    Celebrate weddings, birthdays, and new arrivals with QR-code gifting and digital guestbooks.
                  </p>
                </CardContent>
              </Card>
              <Card className="bg-white border-0 shadow-lg shadow-yellow-100/50">
                <CardContent className="pt-8 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                    <Users className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold">Community</h3>
                  <p className="text-muted-foreground">
                    Rally support for flood relief, neighborhood cleanups, and local volunteer drives instantly.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
             <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">S</div>
             <span className="font-bold text-lg text-slate-800">Spaced</span>
          </div>
          <div className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Spaced. Built with warmth in SEA.
          </div>
        </div>
      </footer>
    </div>
  );
}
