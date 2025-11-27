import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { title, description, goalAmount, organizationId, creatorId, type, template, endDate, imageUrl } = await request.json();

    if (!title || !goalAmount || !organizationId || !creatorId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Determine status: if creator is owner, APPROVED. Else PENDING.
    const org = await prisma.organization.findUnique({
        where: { id: Number(organizationId) }
    });

    let status = 'PENDING';
    if (org && org.ownerId === Number(creatorId)) {
        status = 'APPROVED'; // or ACTIVE
    }

    const campaign = await prisma.campaign.create({
      data: {
        title,
        description,
        goalAmount: Number(goalAmount),
        organizationId: Number(organizationId),
        creatorId: Number(creatorId),
        type: type || 'COMMUNITY',
        template,
        status,
        endDate: endDate ? new Date(endDate) : null,
        imageUrl,
      },
    });

    return NextResponse.json(campaign);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const orgId = searchParams.get('organizationId');
    const campaignId = searchParams.get('id');

    if (campaignId) {
         const campaign = await prisma.campaign.findUnique({
            where: { id: Number(campaignId) },
            include: { organization: true, donations: { orderBy: { createdAt: 'desc' } } }
        });
        return NextResponse.json(campaign);
    }
    
    if (orgId) {
        const campaigns = await prisma.campaign.findMany({
            where: { organizationId: Number(orgId) },
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(campaigns);
    }
    
    // Return all public approved campaigns?
    const campaigns = await prisma.campaign.findMany({
        where: { status: { in: ['APPROVED', 'ACTIVE'] } },
        take: 10,
        orderBy: { createdAt: 'desc' }
    });
    
    return NextResponse.json(campaigns);
}
