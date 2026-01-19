import { NextResponse } from 'next/server';
import { OAuth2Client } from 'google-auth-library';
import { cookies } from 'next/headers';

const client = new OAuth2Client('620134045748-nmma6dputmh7tk3h4opdilpn4eh8i4hh.apps.googleusercontent.com');

export async function POST(request: Request) {
  try {
    const { credential } = await request.json();

    if (!credential) {
      return NextResponse.json(
        { error: 'No credential provided' },
        { status: 400 }
      );
    }

    // Verify the Google ID token
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: '620134045748-nmma6dputmh7tk3h4opdilpn4eh8i4hh.apps.googleusercontent.com',
    });

    const payload = ticket.getPayload();

    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    // Extract user information
    const { email, name, picture, sub: googleId } = payload;

    // In a real app, you would:
    // 1. Check if the user exists in your database
    // 2. If not, create a new user
    // 3. Create a session
    // 4. Set an HTTP-only cookie with the session token
    // For now, we'll just set a simple session cookie
    const cookieStore = await cookies();
    cookieStore.set('session', 'authenticated', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });

    return NextResponse.json({
      success: true,
      user: {
        id: googleId,
        email,
        name,
        picture,
      },
    });

  } catch (error) {
    console.error('Google auth error:', error);
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 500 }
    );
  }
}
