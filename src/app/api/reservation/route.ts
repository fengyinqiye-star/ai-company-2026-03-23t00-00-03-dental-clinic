import { NextRequest, NextResponse } from 'next/server';
import { reservationSchema } from '@/lib/validation';
import { checkRateLimit } from '@/lib/rateLimit';
import { sendClinicNotification, sendPatientConfirmation } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    // Rate limit check
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          success: false,
          message: '送信回数の上限に達しました。しばらく経ってから再度お試しください。',
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Honeypot check
    if (body.honeypot) {
      // Silently accept but don't send email (bot detected)
      return NextResponse.json({
        success: true,
        message: '予約を受け付けました。医院からの確認連絡をお待ちください。',
      });
    }

    // Validate with Zod
    const result = reservationSchema.safeParse(body);
    if (!result.success) {
      const fieldErrors: Record<string, string[]> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0]?.toString() || 'unknown';
        if (!fieldErrors[field]) fieldErrors[field] = [];
        fieldErrors[field].push(issue.message);
      }
      return NextResponse.json(
        {
          success: false,
          message: '入力内容に不備があります。',
          errors: fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = result.data;

    // Send emails
    try {
      await sendClinicNotification(data);

      if (data.email) {
        await sendPatientConfirmation(data);
      }
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      return NextResponse.json(
        {
          success: false,
          message: '送信に失敗しました。お手数ですがお電話にてご予約ください。',
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: '予約を受け付けました。医院からの確認連絡をお待ちください。',
    });
  } catch (error) {
    console.error('Reservation API error:', error);
    return NextResponse.json(
      {
        success: false,
        message: '送信に失敗しました。お手数ですがお電話にてご予約ください。',
      },
      { status: 500 }
    );
  }
}
