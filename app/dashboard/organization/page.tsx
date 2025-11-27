"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Plus, TrendingUp, Users, Download } from 'lucide-react';

export default function OrgDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [org, setOrg] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
      return;
    }
    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);
    
    // Fetch fresh org data
    if (parsedUser.ownedOrganization) {
        fetch(`/api/organizations?ownerId=${parsedUser.id}`)
            .then(res => res.json())
            .then(data => {
                setOrg(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    } else {
        router.push('/dashboard/create-org');
    }
  }, [router]);

  if (loading) return <div className="p-10 text-center">Loading dashboard...</div>;
  if (!org) return <div className="p-10 text-center">No organization found.</div>;

  const totalRaised = org.campaigns?.reduce((acc: number, c: any) => acc + c.currentAmount, 0) || 0;
  
  return (
    <div className="min-h-screen bg-neutral-50">
        <header className="bg-white border-b px-6 py-4 flex justify-between items-center sticky top-0 z-10">
            <div className="flex items-center gap-2">
                 <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">S</div>
                 <span className="font-bold text-lg text-teal-800">{org.name}</span>
            </div>
            <div className="flex gap-4">
                 <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" /> Export Report
                 </Button>
                 <Link href="/dashboard/create-campaign">
                    <Button size="sm">
                        <Plus className="w-4 h-4 mr-2" /> New Campaign
                    </Button>
                 </Link>
            </div>
        </header>
        
        <main className="p-6 max-w-7xl mx-auto space-y-6">
            {/* Stats Overview */}
            <div className="grid md:grid-cols-3 gap-6">
                <Card className="bg-gradient-to-br from-teal-500 to-teal-600 text-white border-0">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-medium opacity-90">Total Raised</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold">RM {totalRaised.toLocaleString()}</div>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-medium text-muted-foreground">Active Campaigns</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold text-slate-800">{org.campaigns?.filter((c:any) => c.status === 'APPROVED' || c.status === 'ACTIVE').length || 0}</div>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-lg font-medium text-muted-foreground">Total Contributors</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold text-slate-800">--</div> 
                        {/* Need to fetch distinct donors count, skipped for MVP */}
                    </CardContent>
                </Card>
            </div>
            
            {/* Campaigns List */}
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-slate-800">Campaigns</h2>
                
                {org.campaigns && org.campaigns.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {org.campaigns.map((campaign: any) => (
                            <Link href={`/dashboard/campaign/${campaign.id}`} key={campaign.id}>
                                <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                                    <div className={`h-2 w-full rounded-t-lg ${
                                        campaign.status === 'APPROVED' ? 'bg-green-500' : 'bg-yellow-500'
                                    }`} />
                                    <CardHeader>
                                        <div className="flex justify-between items-start">
                                            <CardTitle className="text-lg">{campaign.title}</CardTitle>
                                            <span className="text-xs px-2 py-1 rounded bg-slate-100 text-slate-600 uppercase font-bold tracking-wider">
                                                {campaign.status}
                                            </span>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-muted-foreground">Raised</span>
                                                <span className="font-bold">RM {campaign.currentAmount.toLocaleString()}</span>
                                            </div>
                                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full bg-primary" 
                                                    style={{ width: `${Math.min((campaign.currentAmount / campaign.goalAmount) * 100, 100)}%` }}
                                                />
                                            </div>
                                            <div className="text-xs text-right text-muted-foreground">
                                                Goal: RM {campaign.goalAmount.toLocaleString()}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12 bg-white rounded-lg border border-dashed">
                        <p className="text-muted-foreground">No campaigns yet. Create your first one!</p>
                        <Link href="/dashboard/create-campaign">
                            <Button className="mt-4">Create Campaign</Button>
                        </Link>
                    </div>
                )}
            </div>
        </main>
    </div>
  );
}
