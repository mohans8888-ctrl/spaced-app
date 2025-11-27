"use client";
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DonatePage() {
    const params = useParams();
    const router = useRouter();
    const id = params.id;
    
    const [amount, setAmount] = useState('');
    const [donorName, setDonorName] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [campaign, setCampaign] = useState<any>(null);

    useEffect(() => {
        if (!id) return;
        fetch(`/api/campaigns?id=${id}`)
            .then(res => res.json())
            .then(data => setCampaign(data));
    }, [id]);

    const handleDonate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            const res = await fetch('/api/donations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    amount: parseFloat(amount),
                    donorName: donorName || 'Anonymous',
                    message,
                    campaignId: id
                })
            });
            
            if (!res.ok) throw new Error('Donation failed');
            
            // Trigger confetti
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#33C7A5', '#FF8364', '#FFC947']
            });
            
            // Delay redirect slightly
            setTimeout(() => {
                 router.push(`/donate/${id}/success?amount=${amount}&name=${encodeURIComponent(donorName || 'Friend')}`);
            }, 1000);
            
        } catch (error) {
            console.error(error);
            setLoading(false);
            alert('Failed to process donation');
        }
    };

    if (!campaign) return <div className="p-10 text-center">Loading...</div>;

    const presets = [10, 50, 100, 200];

    return (
        <div className="min-h-screen bg-neutral-50 p-6 flex items-center justify-center">
             <Card className="w-full max-w-lg shadow-lg">
                <CardHeader className="text-center space-y-2">
                    <div className="mx-auto w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                        <Heart className="w-6 h-6 fill-current" />
                    </div>
                    <CardTitle className="text-2xl">Support {campaign.title}</CardTitle>
                    <p className="text-muted-foreground">Your contribution makes a difference.</p>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleDonate} className="space-y-6">
                        <div className="space-y-3">
                            <label className="text-sm font-medium">Select Amount (RM)</label>
                            <div className="grid grid-cols-4 gap-2">
                                {presets.map(val => (
                                    <Button 
                                        key={val} 
                                        type="button" 
                                        variant={amount === val.toString() ? "default" : "outline"}
                                        onClick={() => setAmount(val.toString())}
                                        className={amount === val.toString() ? "bg-primary text-white" : ""}
                                    >
                                        {val}
                                    </Button>
                                ))}
                            </div>
                            <Input 
                                type="number" 
                                placeholder="Enter custom amount" 
                                value={amount}
                                onChange={e => setAmount(e.target.value)}
                                className="text-lg"
                                required
                                min="1"
                            />
                        </div>
                        
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Your Name (Optional)</label>
                            <Input 
                                placeholder="John Doe" 
                                value={donorName}
                                onChange={e => setDonorName(e.target.value)}
                            />
                        </div>
                        
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Message (Optional)</label>
                            <Input 
                                placeholder="Keep up the good work!" 
                                value={message}
                                onChange={e => setMessage(e.target.value)}
                            />
                        </div>
                        
                        <Button type="submit" size="lg" className="w-full text-lg h-12" disabled={loading}>
                            {loading ? 'Processing...' : `Donate RM ${amount || '0'}`}
                        </Button>
                    </form>
                </CardContent>
             </Card>
        </div>
    );
}
