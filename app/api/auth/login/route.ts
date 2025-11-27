import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        ownedOrganization: true,
      }
    });

    if (!user || user.password !== password) { // Simple check for MVP
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    // In a real app, set a session cookie here.
    // For MVP, we'll return the user object and store it in localStorage/Context.

    return NextResponse.json(user);
  } catch (error) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
