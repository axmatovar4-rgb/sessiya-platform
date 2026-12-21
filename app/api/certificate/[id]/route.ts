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

    // Return certificate data as JSON for now
    // Frontend will render it as HTML
    return NextResponse.json({
      certificate: {
        userName: certificate.userName,
        slideName: certificate.slideName,
        correctAnswers: certificate.correctAnswers,
        totalQuestions: certificate.totalQuestions,
        percentage: certificate.percentage,
        certificateId: certificate.certificateId,
        date: certificate.createdAt,
        type: certificate.certificateType,
      }
    });
  } catch (error) {
    console.error('Error fetching certificate:', error);
    return NextResponse.json(
      { error: 'Failed to fetch certificate' },
      { status: 500 }
    );
  }
}
