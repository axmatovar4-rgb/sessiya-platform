import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    // Get all completed attempts grouped by user
    const attempts = await prisma.testAttempt.findMany({
      where: { status: 'COMPLETED' },
      include: {
        user: true,
        slide: true,
      },
      orderBy: [
        { percentage: 'desc' },
        { timeSpent: 'asc' },
      ],
    });

    // Group by user and calculate best performance
    const userBestPerformances = new Map<string, any>();

    for (const attempt of attempts) {
      const existing = userBestPerformances.get(attempt.userId);
      
      if (!existing) {
        userBestPerformances.set(attempt.userId, {
          userId: attempt.userId,
          user: attempt.user,
          percentage: attempt.percentage,
          timeSpent: attempt.timeSpent,
          correctAnswers: attempt.correctAnswers,
          totalQuestions: attempt.totalQuestions,
          slideName: attempt.slide.displayName,
          completedAt: attempt.completedAt,
        });
      } else {
        // Update if this attempt is better
        if (
          attempt.percentage > existing.percentage ||
          (attempt.percentage === existing.percentage && attempt.timeSpent < existing.timeSpent)
        ) {
          userBestPerformances.set(attempt.userId, {
            userId: attempt.userId,
            user: attempt.user,
            percentage: attempt.percentage,
            timeSpent: attempt.timeSpent,
            correctAnswers: attempt.correctAnswers,
            totalQuestions: attempt.totalQuestions,
            slideName: attempt.slide.displayName,
            completedAt: attempt.completedAt,
          });
        }
      }
    }

    // Convert to array and get top 3
    const leaderboard = Array.from(userBestPerformances.values())
      .sort((a, b) => {
        if (b.percentage !== a.percentage) {
          return b.percentage - a.percentage;
        }
        return a.timeSpent - b.timeSpent;
      })
      .slice(0, 3)
      .map((entry, index) => ({
        rank: index + 1,
        userId: entry.userId,
        name: `${entry.user.firstName} ${entry.user.lastName || ''}`.trim(),
        username: entry.user.username,
        photoUrl: entry.user.photoUrl,
        percentage: entry.percentage,
        correctAnswers: entry.correctAnswers,
        totalQuestions: entry.totalQuestions,
        timeSpent: entry.timeSpent,
        slideName: entry.slideName,
      }));

    return NextResponse.json(leaderboard);
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leaderboard' },
      { status: 500 }
    );
  }
}
