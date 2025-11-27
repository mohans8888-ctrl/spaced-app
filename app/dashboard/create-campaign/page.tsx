"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { School, Heart, Users, GraduationCap, Baby, PartyPopper } from 'lucide-react';

const TEMPLATES = [
    { id: 'RED_CRESCENT', label: 'Red Crescent Fundraiser', icon: Heart, defaultGoal: 5000 },
    { id: 'CLASS_TRIP', label: 'Class Trip', icon: School, defaultGoal: 2000 },
    { id: 'SPORTS_EQUIPMENT', label: 'Sports Equipment', icon: Users, defaultGoal: 3000 },
    { id: 'WEDDING', label: 'Wedding Gift Fund', icon: GiftIcon, defaultGoal: 10000 },
    { id: 'BABY', label: 'Baby Arrival Pool', icon: Baby, defaultGoal: 1000 },
    { id: 'BIRTHDAY', label: 'Birthday Fund', icon: PartyPopper, defaultGoal: 500 },
];

// Helper for icon
function GiftIcon(props: any) { return <PartyPopper {...props} /> } // Reuse party popper or import Gift

export default function CreateCampaignPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
      title: '',
      description: '',
      goalAmount: '',
      endDate: '',
      organizationId: null
  });

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
      return;
    }
    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);
    if (parsedUser.ownedOrganization) {
        setFormData(prev => ({ ...prev, organizationId: parsedUser.ownedOrganization.id }));
    } else {
        // If user is not an org owner, they need to be invited or select an org?
        // For MVP, assume they are creating for their own org OR we need a way to select org.
        // Let's assume ONLY Org Owners create campaigns for MVP for simplicity, OR
        // If they don't have an org, they should create one first (handled by login flow).
        router.push('/dashboard/create-org');
    }
  }, [router]);

  const handleTemplateSelect = (templateId: string) => {
      const template = TEMPLATES.find(t => t.id === templateId);
      setSelectedTemplate(templateId);
      setFormData(prev => ({
          ...prev,
          title: template?.label || '',
          goalAmount: template?.defaultGoal.toString() || '',
          description: `Raising funds for ${template?.label}. Every contribution helps!`
      }));
      setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);
      
      try {
          const res = await fetch('/api/campaigns', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                  ...formData,
                  creatorId: user.id,
                  template: selectedTemplate,
                  type: 'COMMUNITY' // Default for now
              })
          });
          
          if (!res.ok) throw new Error('Failed to create campaign');
          
          router.push('/dashboard/organization');
      } catch (error) {
          console.error(error);
          alert('Error creating campaign');
      } finally {
          setLoading(false);
      }
  };

  if (step === 1) {
      return (
          <div className="min-h-screen bg-neutral-50 p-6 flex flex-col items-center">
              <div className="max-w-4xl w-full space-y-8">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-teal-900">Choose a Template</h1>
                    <p className="text-muted-foreground">Start with a preset to save time.</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6">
                    {TEMPLATES.map(t => (
                        <Card 
                            key={t.id} 
                            onClick={() => handleTemplateSelect(t.id)}
                            className="cursor-pointer hover:border-primary hover:shadow-lg transition-all"
                        >
                            <CardContent className="pt-6 text-center space-y-4">
                                <div className="w-12 h-12 mx-auto bg-teal-50 rounded-full flex items-center justify-center text-teal-600">
                                    <t.icon className="w-6 h-6" />
                                </div>
                                <h3 className="font-semibold">{t.label}</h3>
                            </CardContent>
                        </Card>
                    ))}
                    <Card 
                            onClick={() => { setSelectedTemplate(null); setStep(2); }}
                            className="cursor-pointer hover:border-primary hover:shadow-lg transition-all border-dashed"
                        >
                            <CardContent className="pt-6 text-center space-y-4 flex flex-col items-center justify-center h-full">
                                <h3 className="font-semibold text-muted-foreground">Start from Scratch</h3>
                            </CardContent>
                        </Card>
                </div>
              </div>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-neutral-50 p-6 flex flex-col items-center">
        <Card className="w-full max-w-2xl">
            <CardHeader>
                <CardTitle>Campaign Details</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Campaign Title</label>
                        <Input 
                            value={formData.title}
                            onChange={(e) => setFormData({...formData, title: e.target.value})}
                            required
                        />
                    </div>
                    
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Goal Amount (RM)</label>
                        <Input 
                            type="number"
                            value={formData.goalAmount}
                            onChange={(e) => setFormData({...formData, goalAmount: e.target.value})}
                            required
                        />
                    </div>
                    
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Description</label>
                        <Input 
                            value={formData.description}
                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">End Date (Optional)</label>
                        <Input 
                            type="date"
                            value={formData.endDate}
                            onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                        />
                    </div>

                    <div className="flex gap-4 pt-4">
                        <Button type="button" variant="ghost" onClick={() => setStep(1)}>Back</Button>
                        <Button type="submit" className="flex-1" disabled={loading}>
                            {loading ? 'Creating...' : 'Launch Campaign'}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    </div>
  );
}
