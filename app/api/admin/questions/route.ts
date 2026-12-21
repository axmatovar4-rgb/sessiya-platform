import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAdmin } from '@/lib/telegram';

export async function GET(request: NextRequest) {
  try {
    const telegramId = request.headers.get('x-telegram-id');

    if (!telegramId || !isAdmin(telegramId)) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    const slideId = request.nextUrl.searchParams.get('slideId');
    const search = request.nextUrl.searchParams.get('search') || '';

    const where: any = {};

    if (slideId) {
      where.slideId = slideId;
    }

    if (search) {
      where.questionText = {
        contains: search,
        mode: 'insensitive' as const,
      };
    }

    const questions = await prisma.question.findMany({
      where,
      include: {
        options: {
          orderBy: { optionLetter: 'asc' },
        },
        slide: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(questions);
  } catch (error) {
    console.error('Error fetching questions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch questions' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const telegramId = request.headers.get('x-telegram-id');

    if (!telegramId || !isAdmin(telegramId)) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    const { slideId, questionText, correctAnswer, options } = await request.json();

    if (!slideId || !questionText || !correctAnswer || !options || options.length !== 4) {
      return NextResponse.json(
        { error: 'Invalid question data' },
        { status: 400 }
      );
    }

    const question = await prisma.question.create({
      data: {
        slideId,
        questionText,
        correctAnswer,
        options: {
          create: options.map((opt: any) => ({
            optionLetter: opt.optionLetter,
            optionText: opt.optionText,
          })),
        },
      },
      include: {
        options: true,
      },
    });

    return NextResponse.json(question);
  } catch (error) {
    console.error('Error creating question:', error);
    return NextResponse.json(
      { error: 'Failed to create question' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const telegramId = request.headers.get('x-telegram-id');

    if (!telegramId || !isAdmin(telegramId)) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    const { id, questionText, correctAnswer, options } = await request.json();

    if (!id || !questionText || !correctAnswer || !options || options.length !== 4) {
      return NextResponse.json(
        { error: 'Invalid question data' },
        { status: 400 }
      );
    }

    // Delete existing options
    await prisma.questionOption.deleteMany({
      where: { questionId: id },
    });

    // Update question and create new options
    const question = await prisma.question.update({
      where: { id },
      data: {
        questionText,
        correctAnswer,
        options: {
          create: options.map((opt: any) => ({
            optionLetter: opt.optionLetter,
            optionText: opt.optionText,
          })),
        },
      },
      include: {
        options: true,
      },
    });

    return NextResponse.json(question);
  } catch (error) {
    console.error('Error updating question:', error);
    return NextResponse.json(
      { error: 'Failed to update question' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const telegramId = request.headers.get('x-telegram-id');

    if (!telegramId || !isAdmin(telegramId)) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    const id = request.nextUrl.searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Question ID is required' },
        { status: 400 }
      );
    }

    await prisma.question.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting question:', error);
    return NextResponse.json(
      { error: 'Failed to delete question' },
      { status: 500 }
    );
  }
}
