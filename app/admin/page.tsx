import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { Users, ShoppingBag, DollarSign, Activity, Search, Bell, Menu } from "lucide-react";

export default function AdminPanel() {
  return (
    <div className="min-h-screen bg-neutral-100 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-neutral-dark text-white hidden md:flex flex-col">
        <div className="p-6">
            <h1 className="text-2xl font-bold font-heading text-primary">JualJom<span className="text-white text-sm ml-1 font-sans font-normal opacity-50">Admin</span></h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
            <a href="#" className="flex items-center gap-3 px-4 py-3 bg-primary/20 text-primary rounded-md font-medium">
                <Activity className="w-5 h-5" /> Dashboard
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-neutral-400 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                <Users className="w-5 h-5" /> Users
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-neutral-400 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                <ShoppingBag className="w-5 h-5" /> Products
            </a>
             <a href="#" className="flex items-center gap-3 px-4 py-3 text-neutral-400 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                <DollarSign className="w-5 h-5" /> Transactions
            </a>
        </nav>
        <div className="p-6 border-t border-white/10">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-bold">A</div>
                <div>
                    <div className="font-medium">Admin User</div>
                    <div className="text-xs text-neutral-400">admin@jualjom.my</div>
                </div>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="w-6 h-6" />
                </Button>
                <div className="relative w-96 hidden md:block">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input type="text" placeholder="Search..." className="w-full pl-10 h-9 rounded-md border border-input bg-neutral-50 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                </Button>
                <Link href="/">
                    <Button variant="outline" size="sm">View Site</Button>
                </Link>
            </div>
        </header>

        <div className="p-6 md:p-8 overflow-auto">
            <h2 className="text-2xl font-bold font-heading text-neutral-dark mb-6">Platform Overview</h2>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                 <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-muted-foreground">Total Users</span>
                            <Users className="w-4 h-4 text-primary" />
                        </div>
                        <div className="text-2xl font-bold font-heading">12,345</div>
                        <div className="text-xs text-green-600 flex items-center mt-1">
                            +120 today
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-muted-foreground">Total Sales</span>
                            <DollarSign className="w-4 h-4 text-secondary" />
                        </div>
                        <div className="text-2xl font-bold font-heading">RM 450k</div>
                        <div className="text-xs text-green-600 flex items-center mt-1">
                            +15% this month
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-muted-foreground">Active Products</span>
                            <ShoppingBag className="w-4 h-4 text-accent" />
                        </div>
                        <div className="text-2xl font-bold font-heading">8,900</div>
                    </CardContent>
                </Card>
                <Card>
                     <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-muted-foreground">Pending Reports</span>
                            <Activity className="w-4 h-4 text-red-500" />
                        </div>
                        <div className="text-2xl font-bold font-heading text-red-500">5</div>
                        <div className="text-xs text-muted-foreground mt-1">
                            Needs attention
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Users Table Mockup */}
            <Card className="mb-8">
                <CardHeader>
                    <CardTitle>Recent Registrations</CardTitle>
                </CardHeader>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-neutral-50 border-b border-border text-muted-foreground">
                            <tr>
                                <th className="px-6 py-3 font-medium">User</th>
                                <th className="px-6 py-3 font-medium">Role</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 font-medium">Date</th>
                                <th className="px-6 py-3 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <tr key={i} className="hover:bg-neutral-50/50">
                                    <td className="px-6 py-4 font-medium text-neutral-dark">User {i}</td>
                                    <td className="px-6 py-4">Seller</td>
                                    <td className="px-6 py-4">
                                        <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-200">Active</Badge>
                                    </td>
                                    <td className="px-6 py-4 text-muted-foreground">Oct 24, 2024</td>
                                    <td className="px-6 py-4 text-right">
                                        <Button variant="ghost" size="sm">Edit</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>

        </div>
      </main>
    </div>
  );
}
