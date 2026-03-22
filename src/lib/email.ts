import { Resend } from 'resend';
import { ReservationInput } from './validation';
import { clinicInfo } from '@/data/clinic';

function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY environment variable is not set');
  }
  return new Resend(apiKey);
}

const serviceTypeLabels: Record<string, string> = {
  general: '一般歯科',
  pediatric: '小児歯科',
  orthodontics: '矯正歯科',
  whitening: 'ホワイトニング',
  checkup: '検診・クリーニング',
  other: 'その他',
};

const timeSlotLabels: Record<string, string> = {
  morning: '午前（9:00-12:30）',
  afternoon: '午後（14:00-18:30）',
};

const visitTypeLabels: Record<string, string> = {
  first: '初診',
  return: '再診',
};

export async function sendClinicNotification(data: ReservationInput) {
  const fromEmail = process.env.FROM_EMAIL || 'onboarding@resend.dev';
  const clinicEmail = process.env.CLINIC_EMAIL || 'info@nakamura-dental.example.com';

  const secondPreference =
    data.preferredDate2 && data.preferredTimeSlot2
      ? `${data.preferredDate2} ${timeSlotLabels[data.preferredTimeSlot2] || data.preferredTimeSlot2}`
      : 'なし';

  await getResend().emails.send({
    from: fromEmail,
    to: clinicEmail,
    subject: `【WEB予約】新しい予約が入りました - ${data.name}様`,
    text: `------------------------------
WEB予約通知
------------------------------

■ 患者情報
お名前: ${data.name}
フリガナ: ${data.nameKana}
電話番号: ${data.telephone}
メールアドレス: ${data.email || '未入力'}

■ 予約情報
初診/再診: ${visitTypeLabels[data.visitType]}
診療内容: ${serviceTypeLabels[data.serviceType]}
第1希望: ${data.preferredDate1} ${timeSlotLabels[data.preferredTimeSlot1]}
第2希望: ${secondPreference}

■ 症状・ご要望
${data.symptoms || 'なし'}

------------------------------
※ このメールはWEB予約フォームから自動送信されています。
※ 患者様への確認連絡をお願いいたします。`,
  });
}

export async function sendPatientConfirmation(data: ReservationInput) {
  if (!data.email) return;

  const fromEmail = process.env.FROM_EMAIL || 'onboarding@resend.dev';

  const secondPreference =
    data.preferredDate2 && data.preferredTimeSlot2
      ? `${data.preferredDate2} ${timeSlotLabels[data.preferredTimeSlot2] || data.preferredTimeSlot2}`
      : 'なし';

  await getResend().emails.send({
    from: fromEmail,
    to: data.email,
    subject: `【${clinicInfo.name}】ご予約を受け付けました`,
    text: `${data.name} 様

この度はWEB予約をいただきありがとうございます。
以下の内容で仮予約を受け付けました。

■ ご予約内容
診療内容: ${serviceTypeLabels[data.serviceType]}
第1希望: ${data.preferredDate1} ${timeSlotLabels[data.preferredTimeSlot1]}
第2希望: ${secondPreference}

※ WEB予約は仮予約です。医院からの確認連絡をもって予約確定となります。
※ 2営業日以内にお電話またはメールにてご連絡いたします。

------------------------------
${clinicInfo.name}
電話: ${clinicInfo.telephone}
住所: ${clinicInfo.address}
------------------------------`,
  });
}
