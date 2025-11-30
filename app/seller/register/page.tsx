import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/Card";
import Link from "next/link";
import { Store, Mail, Lock, Phone } from "lucide-react";

export default function SellerRegister() {
  return (
    <div className="min-h-screen bg-neutral-light/30">
      <Navbar />
      <div className="container mx-auto px-4 py-12 flex justify-center">
        <Card className="max-w-md w-full shadow-lg border-none">
            <CardHeader className="space-y-1 text-center">
                <div className="mx-auto w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center mb-2">
                    <Store className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-2xl">Create your store</CardTitle>
                <CardDescription>Start selling to thousands of Malaysians today.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="storeName">Store Name</label>
                    <div className="relative">
                        <Store className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input id="storeName" placeholder="e.g. Kedai Runcit Digital" className="pl-10" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium leading-none" htmlFor="email">Email</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input id="email" type="email" placeholder="hello@example.com" className="pl-10" />
                    </div>
                </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium leading-none" htmlFor="phone">Phone Number</label>
                    <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input id="phone" type="tel" placeholder="+60 12 345 6789" className="pl-10" />
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium leading-none" htmlFor="password">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Input id="password" type="password" placeholder="••••••••" className="pl-10" />
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
                <Link href="/seller/dashboard" className="w-full">
                    <Button className="w-full font-bold" size="lg">Create Store</Button>
                </Link>
                <p className="text-xs text-center text-muted-foreground">
                    By clicking continue, you agree to our <Link href="#" className="underline hover:text-primary">Terms of Service</Link> and <Link href="#" className="underline hover:text-primary">Privacy Policy</Link>.
                </p>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}
