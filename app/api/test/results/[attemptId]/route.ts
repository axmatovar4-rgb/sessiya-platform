import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: { attemptId: string } }
) {
  try {
    const attempt = await prisma.testAttempt.findUnique({
      where: { id: params.attemptId },
      include: {
        user: true,
        slide: true,
        userAnswers: {
          include: {
            question: {
              include: {
                options: true,
              },
            },
          },
          orderBy: {
            createdAt: 'asc',
          },
        },
        certificate: true,
      },
    });

    if (!attempt) {
      return NextResponse.json(
        { error: 'Test attempt not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      attemptId: attempt.id,
      status: attempt.status,
      correctAnswers: attempt.correctAnswers,
      incorrectAnswers: attempt.incorrectAnswers,
      unanswered: attempt.unanswered,
      totalQuestions: attempt.totalQuestions,
      percentage: attempt.percentage,
      timeSpent: attempt.timeSpent,
      slideName: attempt.slide.displayName,
      completedAt: attempt.completedAt,
      certificateId: attempt.certificate?.certificateId,
      certificateType: attempt.certificate?.certificateType,
      userAnswers: attempt.userAnswers.map(answer => ({
        questionText: answer.question.questionText,
        selectedAnswer: answer.selectedAnswer,
        correctAnswer: answer.question.correctAnswer,
        isCorrect: answer.isCorrect,
        timeSpent: answer.timeSpent,
        options: answer.question.options.map(opt => ({
          optionLetter: opt.optionLetter,
          optionText: opt.optionText,
        })),
      })),
    });
  } catch (error) {
    console.error('Error fetching test results:', error);
    return NextResponse.json(
      { error: 'Failed to fetch test results' },
      { status: 500 }
    );
  }
}
