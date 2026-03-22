import { reservationSchema, ReservationInput } from '@/lib/validation';

describe('reservationSchema', () => {
  const validData: ReservationInput = {
    name: '山田太郎',
    nameKana: 'ヤマダ タロウ',
    telephone: '09012345678',
    email: 'test@example.com',
    preferredDate1: '2026-04-01',
    preferredTimeSlot1: 'morning',
    preferredDate2: '',
    preferredTimeSlot2: '',
    serviceType: 'general',
    symptoms: '歯が痛い',
    visitType: 'first',
    honeypot: '',
  };

  describe('正常系', () => {
    it('有効なデータでバリデーション通過', () => {
      const result = reservationSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('メール未入力でもバリデーション通過', () => {
      const result = reservationSchema.safeParse({ ...validData, email: '' });
      expect(result.success).toBe(true);
    });

    it('メール省略でもバリデーション通過', () => {
      const result = reservationSchema.safeParse({ ...validData, email: undefined });
      expect(result.success).toBe(true);
    });

    it('症状未入力でもバリデーション通過', () => {
      const result = reservationSchema.safeParse({ ...validData, symptoms: '' });
      expect(result.success).toBe(true);
    });

    it('第2希望未入力でもバリデーション通過', () => {
      const result = reservationSchema.safeParse({
        ...validData,
        preferredDate2: '',
        preferredTimeSlot2: '',
      });
      expect(result.success).toBe(true);
    });

    it('全診療タイプが有効', () => {
      const serviceTypes = ['general', 'pediatric', 'orthodontics', 'whitening', 'checkup', 'other'] as const;
      serviceTypes.forEach((type) => {
        const result = reservationSchema.safeParse({ ...validData, serviceType: type });
        expect(result.success).toBe(true);
      });
    });

    it('初診・再診の両方が有効', () => {
      expect(reservationSchema.safeParse({ ...validData, visitType: 'first' }).success).toBe(true);
      expect(reservationSchema.safeParse({ ...validData, visitType: 'return' }).success).toBe(true);
    });

    it('午前・午後の時間帯が有効', () => {
      expect(reservationSchema.safeParse({ ...validData, preferredTimeSlot1: 'morning' }).success).toBe(true);
      expect(reservationSchema.safeParse({ ...validData, preferredTimeSlot1: 'afternoon' }).success).toBe(true);
    });
  });

  describe('名前バリデーション', () => {
    it('空文字でエラー', () => {
      const result = reservationSchema.safeParse({ ...validData, name: '' });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('お名前を入力してください');
      }
    });

    it('51文字以上でエラー', () => {
      const result = reservationSchema.safeParse({ ...validData, name: 'あ'.repeat(51) });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('お名前は50文字以内で入力してください');
      }
    });
  });

  describe('フリガナバリデーション', () => {
    it('空文字でエラー', () => {
      const result = reservationSchema.safeParse({ ...validData, nameKana: '' });
      expect(result.success).toBe(false);
    });

    it('カタカナ以外でエラー', () => {
      const result = reservationSchema.safeParse({ ...validData, nameKana: 'やまだたろう' });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toBe('フリガナはカタカナで入力してください');
      }
    });

    it('半角英字でエラー', () => {
      const result = reservationSchema.safeParse({ ...validData, nameKana: 'Yamada' });
      expect(result.success).toBe(false);
    });

    it('全角スペース含むカタカナで通過', () => {
      const result = reservationSchema.safeParse({ ...validData, nameKana: 'ヤマダ\u3000タロウ' });
      expect(result.success).toBe(true);
    });
  });

  describe('電話番号バリデーション', () => {
    it('空文字でエラー', () => {
      const result = reservationSchema.safeParse({ ...validData, telephone: '' });
      expect(result.success).toBe(false);
    });

    it('ハイフン付き電話番号で通過', () => {
      const result = reservationSchema.safeParse({ ...validData, telephone: '090-1234-5678' });
      expect(result.success).toBe(true);
    });

    it('ハイフンなし電話番号で通過', () => {
      const result = reservationSchema.safeParse({ ...validData, telephone: '09012345678' });
      expect(result.success).toBe(true);
    });

    it('短すぎる電話番号でエラー', () => {
      const result = reservationSchema.safeParse({ ...validData, telephone: '0901234' });
      expect(result.success).toBe(false);
    });

    it('アルファベット混在でエラー', () => {
      const result = reservationSchema.safeParse({ ...validData, telephone: '090abcd5678' });
      expect(result.success).toBe(false);
    });
  });

  describe('メールバリデーション', () => {
    it('不正なメール形式でエラー', () => {
      const result = reservationSchema.safeParse({ ...validData, email: 'invalid-email' });
      expect(result.success).toBe(false);
    });

    it('正しいメールで通過', () => {
      const result = reservationSchema.safeParse({ ...validData, email: 'user@example.co.jp' });
      expect(result.success).toBe(true);
    });
  });

  describe('希望日バリデーション', () => {
    it('第1希望日未入力でエラー', () => {
      const result = reservationSchema.safeParse({ ...validData, preferredDate1: '' });
      expect(result.success).toBe(false);
    });
  });

  describe('診療タイプバリデーション', () => {
    it('無効な診療タイプでエラー', () => {
      const result = reservationSchema.safeParse({ ...validData, serviceType: 'invalid' });
      expect(result.success).toBe(false);
    });
  });

  describe('症状バリデーション', () => {
    it('1001文字以上でエラー', () => {
      const result = reservationSchema.safeParse({ ...validData, symptoms: 'あ'.repeat(1001) });
      expect(result.success).toBe(false);
    });

    it('1000文字ちょうどで通過', () => {
      const result = reservationSchema.safeParse({ ...validData, symptoms: 'あ'.repeat(1000) });
      expect(result.success).toBe(true);
    });
  });

  describe('ハニーポットバリデーション', () => {
    it('空文字で通過', () => {
      const result = reservationSchema.safeParse({ ...validData, honeypot: '' });
      expect(result.success).toBe(true);
    });

    it('値が入っているとエラー（ボット検出）', () => {
      const result = reservationSchema.safeParse({ ...validData, honeypot: 'spam' });
      expect(result.success).toBe(false);
    });
  });

  describe('XSS対策テスト', () => {
    it('HTMLタグ入りの名前でもZodは文字列として通過（サーバー側でエスケープ前提）', () => {
      const result = reservationSchema.safeParse({ ...validData, name: '<script>alert("xss")</script>' });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.name).toBe('<script>alert("xss")</script>');
      }
    });

    it('SQLインジェクション的な入力もZodは文字列として通過', () => {
      const result = reservationSchema.safeParse({ ...validData, symptoms: "'; DROP TABLE users;--" });
      expect(result.success).toBe(true);
    });
  });
});
