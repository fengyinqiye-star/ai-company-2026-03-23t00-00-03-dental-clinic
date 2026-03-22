import { z } from 'zod';

export const reservationSchema = z.object({
  name: z
    .string()
    .min(1, 'お名前を入力してください')
    .max(50, 'お名前は50文字以内で入力してください'),

  nameKana: z
    .string()
    .min(1, 'フリガナを入力してください')
    .max(50, 'フリガナは50文字以内で入力してください')
    .regex(/^[ァ-ヶー\s\u3000]+$/, 'フリガナはカタカナで入力してください'),

  telephone: z
    .string()
    .min(1, '電話番号を入力してください')
    .regex(/^[\d-]{10,13}$/, '電話番号の形式が正しくありません'),

  email: z
    .string()
    .email('メールアドレスの形式が正しくありません')
    .optional()
    .or(z.literal('')),

  preferredDate1: z
    .string()
    .min(1, '希望日を選択してください')
    .regex(/^\d{4}-\d{2}-\d{2}$/, '日付の形式が正しくありません')
    .refine(
      (val) => {
        const date = new Date(val);
        return !isNaN(date.getTime());
      },
      { message: '有効な日付を入力してください' }
    ),

  preferredTimeSlot1: z.enum(['morning', 'afternoon'], {
    errorMap: () => ({ message: '希望時間帯を選択してください' }),
  }),

  preferredDate2: z.string().optional().or(z.literal('')),
  preferredTimeSlot2: z
    .string()
    .optional()
    .or(z.literal('')),

  serviceType: z.enum(
    ['general', 'pediatric', 'orthodontics', 'whitening', 'checkup', 'other'],
    { errorMap: () => ({ message: '診療内容を選択してください' }) }
  ),

  symptoms: z
    .string()
    .max(1000, '症状・ご要望は1000文字以内で入力してください')
    .optional()
    .or(z.literal('')),

  visitType: z.enum(['first', 'return'], {
    errorMap: () => ({ message: '初診・再診を選択してください' }),
  }),

  honeypot: z.string().max(0).optional(),
});

export type ReservationInput = z.infer<typeof reservationSchema>;
