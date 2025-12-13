import { NextResponse } from 'next/server';

export async function GET() {
  // Simulate some delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  return NextResponse.json({
    totalUsers: 156,
    totalPosts: 1243,
    totalCharacters: 826,
    activeUsers: 89,
    newPostsToday: 23,
    popularCharacter: 'Rick Sanchez',
    lastUpdated: new Date().toISOString()
  });
}
