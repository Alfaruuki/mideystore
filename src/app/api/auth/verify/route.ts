import { NextResponse } from 'next/server';
import { getPool } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const pool = getPool();
    const { searchParams } = new URL(request.url);
    const token = searchParams.get('token');

    if (!token) {
      return NextResponse.redirect(new URL('/verify?error=missing-token', request.url));
    }

    // Find the verification token
    const tokenResult = await pool.query(
      'SELECT email, expires_at FROM verification_tokens WHERE token = $1',
      [token]
    );

    if (tokenResult.rows.length === 0) {
      return NextResponse.redirect(new URL('/verify?error=invalid-token', request.url));
    }

    const { email, expires_at } = tokenResult.rows[0];

    // Check if token has expired
    if (new Date(expires_at) < new Date()) {
      await pool.query('DELETE FROM verification_tokens WHERE token = $1', [token]);
      return NextResponse.redirect(new URL('/verify?error=expired-token', request.url));
    }

    // Mark user as verified
    await pool.query('UPDATE users SET verified = true WHERE email = $1', [email]);

    // Delete the used token
    await pool.query('DELETE FROM verification_tokens WHERE token = $1', [token]);

    return NextResponse.redirect(new URL('/verify?success=true', request.url));
  } catch (error) {
    console.error('Verification error:', error);
    return NextResponse.redirect(new URL('/verify?error=server-error', request.url));
  }
}