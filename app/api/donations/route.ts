import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { amount, donorName, message, campaignId } = await request.json();

    if (!amount || !campaignId) {
      return NextResponse.json({ error: 'Amount and campaignId are required' }, { status: 400 });
    }

    const donation = await prisma.donation.create({
      data: {
        amount: Number(amount),
        donorName: donorName || 'Anonymous',
        message,
        campaignId: Number(campaignId),
      },
    });

    // Update campaign current amount
    await prisma.campaign.update({
        where: { id: Number(campaignId) },
        data: {
            currentAmount: {
                increment: Number(amount)
            }
        }
    });

    return NextResponse.json(donation);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
