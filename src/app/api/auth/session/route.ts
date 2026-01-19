import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  const session = (await cookies()).get('session');
  
  if (!session?.value) {
    return NextResponse.json(
      { error: 'Not authenticated' },
      { status: 401 }
    );
  }

  try {
    // In a real app, you would verify the session token here
    // and fetch user data from your database
    return NextResponse.json({
      id: 'user-id',
      name: 'User Name',
      email: 'user@example.com',
      // Add other user data as needed
    });
  } catch (error) {
    console.error('Session error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
