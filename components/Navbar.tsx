"use client"
import Link from 'next/link';
import { Menu, ShoppingCart, User, Store } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center">
             <span className="text-white font-bold font-heading">J</span>
          </div>
          <span className="text-xl font-bold font-heading text-primary tracking-tight">JualJom</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Home</Link>
          <Link href="/store" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Marketplace</Link>
          <Link href="/seller/dashboard" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Sell on JualJom</Link>
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/checkout">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/seller/register">
             <Button variant="default" size="sm" className="bg-secondary text-primary hover:bg-secondary/90 font-bold">Start Selling</Button>
          </Link>
          <Link href="/admin">
            <Button variant="outline" size="sm">Admin</Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden gap-2">
           <Link href="/checkout">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="w-5 h-5" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-white absolute w-full left-0 animate-in slide-in-from-top-2">
          <div className="flex flex-col p-4 space-y-3">
             <Link href="/" onClick={() => setIsMenuOpen(false)} className="px-4 py-2 hover:bg-neutral-light rounded-md font-medium text-foreground">Home</Link>
             <Link href="/store" onClick={() => setIsMenuOpen(false)} className="px-4 py-2 hover:bg-neutral-light rounded-md font-medium text-foreground">Marketplace</Link>
             <Link href="/seller/dashboard" onClick={() => setIsMenuOpen(false)} className="px-4 py-2 hover:bg-neutral-light rounded-md font-medium text-foreground">My Store</Link>
             <div className="h-px bg-border my-2"></div>
             <Link href="/seller/register" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full justify-start bg-secondary text-primary hover:bg-secondary/90" variant="default">
                    <Store className="w-4 h-4 mr-2"/> Start Selling
                </Button>
             </Link>
             <Link href="/admin" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full justify-start" variant="outline">
                    <User className="w-4 h-4 mr-2"/> Admin Panel
                </Button>
             </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
