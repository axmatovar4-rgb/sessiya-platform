import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCertificateType, generateCertificateId } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const { attemptId } = await request.json();

    if (!attemptId) {
      return NextResponse.json(
        { error: 'Attempt ID is required' },
        { status: 400 }
      );
    }

    // Get attempt with answers
    const attempt = await prisma.testAttempt.findUnique({
      where: { id: attemptId },
      include: {
        userAnswers: true,
        user: true,
        slide: true,
      },
    });

    if (!attempt) {
      return NextResponse.json(
        { error: 'Test attempt not found' },
        { status: 404 }
      );
    }

    if (attempt.status !== 'IN_PROGRESS') {
      return NextResponse.json(
        { error: 'Test already completed or cancelled' },
        { status: 400 }
      );
    }

    // Calculate results
    const correctAnswers = attempt.userAnswers.filter(a => a.isCorrect).length;
    const incorrectAnswers = attempt.userAnswers.filter(
      a => a.selectedAnswer && !a.isCorrect
    ).length;
    const unanswered = attempt.userAnswers.filter(a => !a.selectedAnswer).length;
    const percentage = (correctAnswers / attempt.totalQuestions) * 100;
    const totalTimeSpent = attempt.userAnswers.reduce(
      (sum, a) => sum + a.timeSpent,
      0
    );

    // Update attempt
    await prisma.testAttempt.update({
      where: { id: attemptId },
      data: {
        status: 'COMPLETED',
        correctAnswers,
        incorrectAnswers,
        unanswered,
        percentage,
        timeSpent: totalTimeSpent,
        completedAt: new Date(),
      },
    });

    // Generate certificate
    const certificateType = getCertificateType(percentage);
    const certificateId = generateCertificateId();

    const certificate = await prisma.certificate.create({
      data: {
        userId: attempt.userId,
        attemptId: attempt.id,
        certificateType,
        certificateId,
        percentage,
        correctAnswers,
        totalQuestions: attempt.totalQuestions,
        slideName: attempt.slide.displayName,
        userName: `${attempt.user.firstName} ${attempt.user.lastName || ''}`.trim(),
      },
    });

    return NextResponse.json({
      attemptId: attempt.id,
      correctAnswers,
      incorrectAnswers,
      unanswered,
      totalQuestions: attempt.totalQuestions,
      percentage,
      timeSpent: totalTimeSpent,
      certificateId: certificate.certificateId,
      certificateType,
    });
  } catch (error) {
    console.error('Error completing test:', error);
    return NextResponse.json(
      { error: 'Failed to complete test' },
      { status: 500 }
    );
  }
}
