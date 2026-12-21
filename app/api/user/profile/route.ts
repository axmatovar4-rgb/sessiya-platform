import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const userId = request.nextUrl.searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        testAttempts: {
          where: { status: 'COMPLETED' },
          orderBy: { completedAt: 'desc' },
          include: {
            slide: true,
            certificate: true,
          },
        },
        certificates: {
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Calculate statistics
    const completedTests = user.testAttempts.length;
    const averagePercentage =
      completedTests > 0
        ? user.testAttempts.reduce((sum, a) => sum + a.percentage, 0) / completedTests
        : 0;
    const bestResult = Math.max(...user.testAttempts.map(a => a.percentage), 0);

    return NextResponse.json({
      user: {
        id: user.id,
        telegramId: user.telegramId,
        firstName: user.firstName,
        lastName: user.lastName,
        username: user.username,
        photoUrl: user.photoUrl,
        createdAt: user.createdAt,
      },
      statistics: {
        totalTests: completedTests,
        averagePercentage: parseFloat(averagePercentage.toFixed(1)),
        bestResult: parseFloat(bestResult.toFixed(1)),
        totalCertificates: user.certificates.length,
      },
      recentTests: user.testAttempts.slice(0, 10).map(attempt => ({
        id: attempt.id,
        slideName: attempt.slide.displayName,
        percentage: attempt.percentage,
        correctAnswers: attempt.correctAnswers,
        totalQuestions: attempt.totalQuestions,
        timeSpent: attempt.timeSpent,
        completedAt: attempt.completedAt,
        certificateId: attempt.certificate?.certificateId,
        certificateType: attempt.certificate?.certificateType,
      })),
      certificates: user.certificates.map(cert => ({
        id: cert.id,
        certificateId: cert.certificateId,
        type: cert.certificateType,
        percentage: cert.percentage,
        slideName: cert.slideName,
        createdAt: cert.createdAt,
      })),
    });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user profile' },
      { status: 500 }
    );
  }
}
