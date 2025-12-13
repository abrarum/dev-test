import { NextResponse } from 'next/server';

export async function GET() {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return NextResponse.json({
    theme: 'dark',
    notifications: true,
    emailUpdates: false,
    language: 'en',
    autoRefresh: true,
    itemsPerPage: 10
  });
}

export async function POST(request) {
  const body = await request.json();
  
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return NextResponse.json(body);
}
