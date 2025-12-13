import { NextResponse } from 'next/server';

export async function GET() {
  // Simulate some delay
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
  
  // Simulate save delay but don't actually persist
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Just return what was sent
  return NextResponse.json(body);
}
