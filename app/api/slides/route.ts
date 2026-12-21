import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const slides = await prisma.slide.findMany({
      orderBy: { order: 'asc' },
      include: {
        _count: {
          select: { questions: true },
        },
      },
    });

    return NextResponse.json(
      slides.map(slide => ({
        id: slide.id,
        name: slide.name,
        displayName: slide.displayName,
        description: slide.description,
        questionCount: slide._count.questions,
      }))
    );
  } catch (error) {
    console.error('Error fetching slides:', error);
    return NextResponse.json(
      { error: 'Failed to fetch slides' },
      { status: 500 }
    );
  }
}
