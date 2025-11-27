import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { name, description, ownerId, type, logoUrl } = await request.json();

    if (!name || !ownerId || !type) {
      return NextResponse.json({ error: 'Name, ownerId and type are required' }, { status: 400 });
    }

    const org = await prisma.organization.create({
      data: {
        name,
        description,
        type,
        ownerId: Number(ownerId),
        logoUrl,
        isVerified: false, // Default to pending verification
      },
    });

    return NextResponse.json(org);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const ownerId = searchParams.get('ownerId');
    
    if (ownerId) {
        const org = await prisma.organization.findUnique({
            where: { ownerId: Number(ownerId) },
            include: { campaigns: true }
        });
        return NextResponse.json(org);
    }
    
    return NextResponse.json({ error: "Missing ownerId" }, { status: 400 });
}
