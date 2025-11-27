"use client";
import { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

function SuccessContent() {
    const params = useParams();
    const searchParams = useSearchParams();
    const amount = searchParams.get('amount');
    const name = searchParams.get('name');
    const id = params.id;

    return (
        <Card className="max-w-md w-full text-center shadow-xl border-t-4 border-t-primary">
            <CardContent className="pt-12 pb-12 space-y-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 mb-6">
                    <CheckCircle className="w-10 h-10" />
                </div>
                
                <h1 className="text-3xl font-extrabold text-slate-800">Thank You, {name}!</h1>
                <p className="text-muted-foreground text-lg">
                    Your donation of <span className="font-bold text-slate-900">RM {amount}</span> has been received.
                </p>
                
                <div className="bg-neutral-50 p-4 rounded-lg text-sm text-muted-foreground">
                    Transaction ID: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
                </div>
                
                <div className="flex flex-col gap-3 pt-4">
                    <Link href={`/campaign/${id}`}>
                        <Button className="w-full">Return to Campaign</Button>
                    </Link>
                    <Link href="/">
                        <Button variant="ghost" className="w-full">Go to Homepage</Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}

export default function SuccessPage() {
    return (
        <div className="min-h-screen bg-teal-50 flex items-center justify-center p-6">
            <Suspense fallback={<div>Loading...</div>}>
                <SuccessContent />
            </Suspense>
        </div>
    );
}
