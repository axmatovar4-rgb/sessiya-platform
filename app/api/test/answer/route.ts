import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { attemptId, questionId, selectedAnswer, timeSpent } = await request.json();

    if (!attemptId || !questionId) {
      return NextResponse.json(
        { error: 'Attempt ID and Question ID are required' },
        { status: 400 }
      );
    }

    // Verify attempt is still in progress
    const attempt = await prisma.testAttempt.findUnique({
      where: { id: attemptId },
    });

    if (!attempt || attempt.status !== 'IN_PROGRESS') {
      return NextResponse.json(
        { error: 'Invalid or completed test attempt' },
        { status: 400 }
      );
    }

    // Get the question with correct answer
    const question = await prisma.question.findUnique({
      where: { id: questionId },
      include: { options: true },
    });

    if (!question) {
      return NextResponse.json(
        { error: 'Question not found' },
        { status: 404 }
      );
    }

    // Determine if answer is correct
    const isCorrect = selectedAnswer === question.correctAnswer;

    // Update or create user answer
    await prisma.userAnswer.updateMany({
      where: {
        attemptId,
        questionId,
      },
      data: {
        selectedAnswer: selectedAnswer || null,
        isCorrect,
        timeSpent: timeSpent || 0,
      },
    });

    return NextResponse.json({
      isCorrect,
      correctAnswer: question.correctAnswer,
      explanation: `Правильный ответ: ${question.correctAnswer}`,
    });
  } catch (error) {
    console.error('Error submitting answer:', error);
    return NextResponse.json(
      { error: 'Failed to submit answer' },
      { status: 500 }
    );
  }
}
