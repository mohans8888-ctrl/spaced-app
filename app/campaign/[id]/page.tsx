"use client";
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { QRCodeSVG } from 'qrcode.react';
import { Share2, ArrowLeft, Heart } from 'lucide-react';

export default function CampaignPublicPage() {
    const params = useParams();
    const id = params.id;
    
    const [campaign, setCampaign] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [donations, setDonations] = useState<any[]>([]);

    useEffect(() => {
        if (!id) return;
        
        fetch(`/api/campaigns?id=${id}`)
            .then(res => res.json())
            .then(data => {
                setCampaign(data);
                setDonations(data.donations || []);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
            
        // Setup simple polling for live feed
        const interval = setInterval(() => {
            fetch(`/api/campaigns?id=${id}`)
                .then(res => res.json())
                .then(data => {
                    setDonations(data.donations || []);
                    setCampaign((prev: any) => ({...prev, currentAmount: data.currentAmount}));
                });
        }, 5000);
        
        return () => clearInterval(interval);
    }, [id]);

    if (loading) return <div className="p-10 text-center">Loading campaign...</div>;
    if (!campaign) return <div className="p-10 text-center">Campaign not found.</div>;

    const progress = Math.min((campaign.currentAmount / campaign.goalAmount) * 100, 100);

    return (
        <div className="min-h-screen bg-neutral-50 flex flex-col">
            <header className="bg-white border-b px-6 h-16 flex items-center justify-between sticky top-0 z-10">
                <Link href="/" className="flex items-center gap-2">
                     <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">S</div>
                     <span className="font-bold text-lg text-teal-800">Spaced</span>
                </Link>
                {/* For MVP, if logged in show Dashboard link? */}
            </header>
            
            <main className="flex-1 p-4 md:p-8 max-w-5xl mx-auto w-full grid md:grid-cols-3 gap-8">
                {/* Left Column: Campaign Details */}
                <div className="md:col-span-2 space-y-6">
                    <div className="space-y-4">
                        <h1 className="text-3xl font-extrabold text-slate-900">{campaign.title}</h1>
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <span>Organized by <span className="font-semibold text-slate-800">{campaign.organization.name}</span></span>
                        </div>
                    </div>
                    
                    <div className="aspect-video bg-gray-200 rounded-xl overflow-hidden relative">
                         {campaign.imageUrl ? (
                             <img src={campaign.imageUrl} alt="Campaign" className="w-full h-full object-cover" />
                         ) : (
                             <div className="w-full h-full flex items-center justify-center bg-teal-50 text-teal-300">
                                 <Heart className="w-24 h-24 opacity-50" />
                             </div>
                         )}
                    </div>
                    
                    <Card>
                        <CardHeader>
                            <CardTitle>About this campaign</CardTitle>
                        </CardHeader>
                        <CardContent className="text-muted-foreground whitespace-pre-wrap">
                            {campaign.description}
                        </CardContent>
                    </Card>
                    
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold">Latest Contributions</h3>
                        <div className="space-y-3">
                            {donations.length > 0 ? donations.map((d: any) => (
                                <div key={d.id} className="flex gap-4 p-4 bg-white rounded-lg border shadow-sm">
                                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold shrink-0">
                                        {d.donorName.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="font-semibold">{d.donorName} <span className="text-muted-foreground font-normal">donated</span> RM {d.amount}</div>
                                        {d.message && <p className="text-muted-foreground text-sm mt-1">"{d.message}"</p>}
                                        <div className="text-xs text-gray-400 mt-1">{new Date(d.createdAt).toLocaleDateString()}</div>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-muted-foreground italic">Be the first to contribute!</p>
                            )}
                        </div>
                    </div>
                </div>
                
                {/* Right Column: Donation Card & QR */}
                <div className="space-y-6">
                    <Card className="sticky top-24 border-t-4 border-t-primary shadow-lg">
                        <CardContent className="p-6 space-y-6">
                            <div className="space-y-2">
                                <div className="text-3xl font-extrabold text-slate-900">
                                    RM {campaign.currentAmount.toLocaleString()}
                                    <span className="text-sm font-normal text-muted-foreground ml-2">raised of RM {campaign.goalAmount.toLocaleString()}</span>
                                </div>
                                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary transition-all duration-500" style={{ width: `${progress}%` }} />
                                </div>
                            </div>
                            
                            <Link href={`/donate/${id}`}>
                                <Button size="lg" className="w-full text-lg h-12 shadow-md shadow-teal-200">
                                    Donate Now
                                </Button>
                            </Link>
                            
                            <div className="pt-4 border-t flex flex-col items-center gap-4">
                                <p className="text-sm font-medium text-center text-muted-foreground">Scan to Donate</p>
                                <div className="p-2 bg-white rounded-lg shadow-sm border">
                                    <QRCodeSVG value={`http://localhost:3000/donate/${id}`} size={150} />
                                </div>
                                <Button variant="outline" className="w-full">
                                    <Share2 className="w-4 h-4 mr-2" /> Share Campaign
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </div>
    );
}
