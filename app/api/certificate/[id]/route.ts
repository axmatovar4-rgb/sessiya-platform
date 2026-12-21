import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { generateCertificate } from '@/lib/certificate';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const certificate = await prisma.certificate.findUnique({
      where: { certificateId: params.id },
    });

    if (!certificate) {
      return NextResponse.json(
        { error: 'Certificate not found' },
        { status: 404 }
      );
    }

    // Generate certificate image
    const buffer = await generateCertificate({
      userName: certificate.userName,
      slideName: certificate.slideName,
      correctAnswers: certificate.correctAnswers,
      totalQuestions: certificate.totalQuestions,
      percentage: certificate.percentage,
      certificateId: certificate.certificateId,
      date: certificate.createdAt,
      type: certificate.certificateType,
    });

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': `attachment; filename="certificate-${params.id}.png"`,
      },
    });
  } catch (error) {
    console.error('Error generating certificate:', error);
    return NextResponse.json(
      { error: 'Failed to generate certificate' },
      { status: 500 }
    );
  }
}
