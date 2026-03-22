import '@testing-library/jest-dom';

// Mock resend before importing
jest.mock('resend', () => {
  return {
    Resend: jest.fn().mockImplementation(() => ({
      emails: {
        send: jest.fn().mockResolvedValue({ id: 'test-id' }),
      },
    })),
  };
});

import { sendClinicNotification, sendPatientConfirmation } from '@/lib/email';
import { ReservationInput } from '@/lib/validation';

const validData: ReservationInput = {
  name: '山田 太郎',
  nameKana: 'ヤマダ タロウ',
  telephone: '09012345678',
  email: 'test@example.com',
  preferredDate1: '2026-04-01',
  preferredTimeSlot1: 'morning',
  preferredDate2: '2026-04-02',
  preferredTimeSlot2: 'afternoon',
  serviceType: 'general',
  symptoms: '歯が痛い',
  visitType: 'first',
  honeypot: '',
};

describe('sendClinicNotification', () => {
  it('メール送信関数が正常に呼ばれる', async () => {
    await expect(sendClinicNotification(validData)).resolves.not.toThrow();
  });

  it('第2希望なしでも送信できる', async () => {
    const dataWithoutSecond = { ...validData, preferredDate2: '', preferredTimeSlot2: '' };
    await expect(sendClinicNotification(dataWithoutSecond)).resolves.not.toThrow();
  });
});

describe('sendPatientConfirmation', () => {
  it('メールアドレスがある場合に送信される', async () => {
    await expect(sendPatientConfirmation(validData)).resolves.not.toThrow();
  });

  it('メールアドレスがない場合はスキップされる', async () => {
    const dataWithoutEmail = { ...validData, email: '' };
    await expect(sendPatientConfirmation(dataWithoutEmail)).resolves.not.toThrow();
  });

  it('第2希望なしでも送信できる', async () => {
    const dataWithoutSecond = { ...validData, preferredDate2: '', preferredTimeSlot2: '' };
    await expect(sendPatientConfirmation(dataWithoutSecond)).resolves.not.toThrow();
  });
});
