import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { shuffleArray } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    const { userId, slideId } = await request.json();

    if (!userId || !slideId) {
      return NextResponse.json(
        { error: 'User ID and Slide ID are required' },
        { status: 400 }
      );
    }

    // Verify user exists
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Cancel any existing in-progress attempts
    await prisma.testAttempt.updateMany({
      where: {
        userId,
        status: 'IN_PROGRESS',
      },
      data: {
        status: 'CANCELLED',
      },
    });

    // Get all questions for the slide
    const questions = await prisma.question.findMany({
      where: { slideId },
      include: {
        options: true,
      },
    });

    if (questions.length === 0) {
      return NextResponse.json(
        { error: 'No questions found for this slide' },
        { status: 404 }
      );
    }

    // Shuffle questions
    const shuffledQuestions = shuffleArray(questions);

    // Create new test attempt
    const attempt = await prisma.testAttempt.create({
      data: {
        userId,
        slideId,
        totalQuestions: shuffledQuestions.length,
        status: 'IN_PROGRESS',
      },
    });

    // Create user answer records
    await prisma.userAnswer.createMany({
      data: shuffledQuestions.map(q => ({
        attemptId: attempt.id,
        questionId: q.id,
      })),
    });

    // Return shuffled questions with options
    return NextResponse.json({
      attemptId: attempt.id,
      questions: shuffledQuestions.map(q => ({
        id: q.id,
        questionText: q.questionText,
        options: shuffleArray(q.options).map(opt => ({
          id: opt.id,
          optionLetter: opt.optionLetter,
          optionText: opt.optionText,
        })),
      })),
    });
  } catch (error) {
    console.error('Error starting test:', error);
    return NextResponse.json(
      { error: 'Failed to start test' },
      { status: 500 }
    );
  }
}
