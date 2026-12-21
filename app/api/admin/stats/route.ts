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

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // Total users
    const totalUsers = await prisma.user.count();

    // New users today
    const newUsersToday = await prisma.user.count({
      where: {
        createdAt: {
          gte: todayStart,
        },
      },
    });

    // Total completed tests
    const totalTests = await prisma.testAttempt.count({
      where: { status: 'COMPLETED' },
    });

    // Tests today
    const testsToday = await prisma.testAttempt.count({
      where: {
        status: 'COMPLETED',
        completedAt: {
          gte: todayStart,
        },
      },
    });

    // Average score
    const completedAttempts = await prisma.testAttempt.findMany({
      where: { status: 'COMPLETED' },
      select: { percentage: true },
    });

    const averageScore =
      completedAttempts.length > 0
        ? completedAttempts.reduce((sum, a) => sum + a.percentage, 0) /
          completedAttempts.length
        : 0;

    // Most popular slide
    const slideStats = await prisma.testAttempt.groupBy({
      by: ['slideId'],
      where: { status: 'COMPLETED' },
      _count: true,
    });

    let mostPopularSlide = null;
    if (slideStats.length > 0) {
      const topSlideId = slideStats.reduce((max, curr) =>
        curr._count > max._count ? curr : max
      ).slideId;

      const slide = await prisma.slide.findUnique({
        where: { id: topSlideId },
      });

      mostPopularSlide = slide?.displayName || null;
    }

    // Most active users (top 5)
    const userTestCounts = await prisma.testAttempt.groupBy({
      by: ['userId'],
      where: { status: 'COMPLETED' },
      _count: true,
      orderBy: {
        _count: {
          userId: 'desc',
        },
      },
      take: 5,
    });

    const mostActiveUsers = await Promise.all(
      userTestCounts.map(async (item) => {
        const user = await prisma.user.findUnique({
          where: { id: item.userId },
        });
        return {
          name: user ? `${user.firstName} ${user.lastName || ''}`.trim() : 'Unknown',
          testCount: item._count,
        };
      })
    );

    return NextResponse.json({
      totalUsers,
      newUsersToday,
      totalTests,
      testsToday,
      averageScore: parseFloat(averageScore.toFixed(1)),
      mostPopularSlide,
      mostActiveUsers,
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch statistics' },
      { status: 500 }
    );
  }
}
