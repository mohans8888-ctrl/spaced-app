"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { School, Gift, Users } from 'lucide-react';

export default function CreateOrgPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [formData, setFormData] = useState({ name: '', description: '', type: 'SCHOOL' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
      return;
    }
    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);
    
    // If already has org, redirect
    if (parsedUser.ownedOrganization) {
        router.push('/dashboard/organization');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);

    try {
      const res = await fetch('/api/organizations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            ...formData,
            ownerId: user.id
        }),
      });

      if (!res.ok) throw new Error('Failed to create organization');
      
      const org = await res.json();
      
      // Update local user
      const updatedUser = { ...user, ownedOrganization: org };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      router.push('/dashboard/organization');
    } catch (error) {
      console.error(error);
      alert('Error creating organization');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-neutral-50 p-6 flex flex-col items-center">
        <div className="max-w-2xl w-full space-y-8">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold text-teal-900">Create your Space</h1>
                <p className="text-muted-foreground">First, tell us what kind of community you are building.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4">
                <div 
                    onClick={() => setFormData({...formData, type: 'SCHOOL'})}
                    className={`cursor-pointer border-2 rounded-xl p-6 text-center space-y-3 transition-all ${formData.type === 'SCHOOL' ? 'border-primary bg-teal-50' : 'border-transparent bg-white hover:border-gray-200'}`}
                >
                    <div className="w-12 h-12 mx-auto bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                        <School className="w-6 h-6" />
                    </div>
                    <div className="font-semibold">School</div>
                </div>
                
                <div 
                    onClick={() => setFormData({...formData, type: 'LIFE_EVENT'})}
                    className={`cursor-pointer border-2 rounded-xl p-6 text-center space-y-3 transition-all ${formData.type === 'LIFE_EVENT' ? 'border-secondary bg-orange-50' : 'border-transparent bg-white hover:border-gray-200'}`}
                >
                    <div className="w-12 h-12 mx-auto bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                        <Gift className="w-6 h-6" />
                    </div>
                    <div className="font-semibold">Life Event</div>
                </div>
                
                <div 
                    onClick={() => setFormData({...formData, type: 'COMMUNITY'})}
                    className={`cursor-pointer border-2 rounded-xl p-6 text-center space-y-3 transition-all ${formData.type === 'COMMUNITY' ? 'border-accent bg-yellow-50' : 'border-transparent bg-white hover:border-gray-200'}`}
                >
                    <div className="w-12 h-12 mx-auto bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                        <Users className="w-6 h-6" />
                    </div>
                    <div className="font-semibold">Community</div>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Organization Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">
                                {formData.type === 'LIFE_EVENT' ? 'Event Name (e.g., Alice & Bob Wedding)' : 'Organization Name'}
                            </label>
                            <Input 
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                placeholder={formData.type === 'LIFE_EVENT' ? "Alice's Graduation" : "Greenwood High School"}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Description</label>
                            <Input 
                                value={formData.description}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                                placeholder="Tell us a bit about your mission..."
                            />
                        </div>
                        
                         <div className="space-y-2">
                            <label className="text-sm font-medium">Verification Document</label>
                            <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center text-muted-foreground">
                                <p>Drag & drop proof (Letter/Certificate) here</p>
                                <p className="text-xs mt-2">(Mock upload for MVP)</p>
                            </div>
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? 'Creating...' : 'Create Space'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
