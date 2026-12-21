import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { attemptId } = await request.json();

    if (!attemptId) {
      return NextResponse.json(
        { error: 'Attempt ID is required' },
        { status: 400 }
      );
    }

    // Update attempt status to cancelled
    const attempt = await prisma.testAttempt.update({
      where: { id: attemptId },
      data: {
        status: 'CANCELLED',
        completedAt: new Date(),
      },
    });

    return NextResponse.json({
      message: 'Test cancelled successfully',
      attemptId: attempt.id,
    });
  } catch (error) {
    console.error('Error cancelling test:', error);
    return NextResponse.json(
      { error: 'Failed to cancel test' },
      { status: 500 }
    );
  }
}
