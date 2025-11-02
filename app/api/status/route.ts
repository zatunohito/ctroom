import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Do not cache this fetch so the admin updates are visible immediately
    const response = await fetch('https://eh1p73qnhc.execute-api.ap-northeast-1.amazonaws.com/prod/public', {
      cache: 'no-store',
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch status');
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching status:', error);
    return NextResponse.json('LOADING', { status: 500 });
  }
}