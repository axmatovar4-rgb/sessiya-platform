import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAdmin, sendTelegramMessage } from '@/lib/telegram';

export async function POST(request: NextRequest) {
  try {
    const telegramId = request.headers.get('x-telegram-id');

    if (!telegramId || !isAdmin(telegramId)) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    const { message } = await request.json();

    if (!message || message.trim().length === 0) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    if (!botToken) {
      return NextResponse.json(
        { error: 'Bot token not configured' },
        { status: 500 }
      );
    }

    // Get all users
    const users = await prisma.user.findMany({
      select: { telegramId: true },
    });

    let successCount = 0;
    let failedCount = 0;

    // Send message to all users
    for (const user of users) {
      const sent = await sendTelegramMessage(botToken, user.telegramId, message);
      if (sent) {
        successCount++;
      } else {
        failedCount++;
      }
      // Add small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 50));
    }

    // Save announcement
    await prisma.announcement.create({
      data: {
        message,
        sentBy: telegramId,
        recipientCount: successCount,
      },
    });

    return NextResponse.json({
      success: true,
      sent: successCount,
      failed: failedCount,
      total: users.length,
    });
  } catch (error) {
    console.error('Error sending announcement:', error);
    return NextResponse.json(
      { error: 'Failed to send announcement' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const telegramId = request.headers.get('x-telegram-id');

    if (!telegramId || !isAdmin(telegramId)) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      );
    }

    const announcements = await prisma.announcement.findMany({
      orderBy: { sentAt: 'desc' },
      take: 20,
    });

    return NextResponse.json(announcements);
  } catch (error) {
    console.error('Error fetching announcements:', error);
    return NextResponse.json(
      { error: 'Failed to fetch announcements' },
      { status: 500 }
    );
  }
}
