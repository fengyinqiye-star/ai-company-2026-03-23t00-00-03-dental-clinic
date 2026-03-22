'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { reservationSchema, ReservationInput } from '@/lib/validation';
import FormField from './FormField';
import DateTimePicker from './DateTimePicker';
import FormErrorMessage from './FormErrorMessage';

const serviceOptions = [
  { value: 'general', label: '一般歯科' },
  { value: 'pediatric', label: '小児歯科' },
  { value: 'orthodontics', label: '矯正歯科' },
  { value: 'whitening', label: 'ホワイトニング' },
  { value: 'checkup', label: '検診・クリーニング' },
  { value: 'other', label: 'その他' },
];

export default function ReservationForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ReservationInput>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: '',
      nameKana: '',
      telephone: '',
      email: '',
      preferredDate1: '',
      preferredTimeSlot1: undefined,
      preferredDate2: '',
      preferredTimeSlot2: '',
      serviceType: undefined,
      symptoms: '',
      visitType: undefined,
      honeypot: '',
    },
  });

  const onSubmit = async (data: ReservationInput) => {
    setIsSubmitting(true);
    setServerError('');

    try {
      const response = await fetch('/api/reservation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        router.push('/reservation/thanks');
      } else {
        setServerError(result.message || '送信に失敗しました。');
      }
    } catch {
      setServerError('送信に失敗しました。お手数ですがお電話にてご予約ください。');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-button border border-gray-300 px-4 py-3 text-sm transition-colors focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-500/20';
  const errorInputClass =
    'w-full rounded-button border border-red-300 px-4 py-3 text-sm transition-colors focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-500/20';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* Honeypot */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <input type="text" {...register('honeypot')} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="space-y-1">
        <FormField label="お名前" name="name" required error={errors.name?.message}>
          <input
            type="text"
            id="name"
            {...register('name')}
            className={errors.name ? errorInputClass : inputClass}
            placeholder="例: 山田 太郎"
          />
        </FormField>

        <FormField label="フリガナ" name="nameKana" required error={errors.nameKana?.message}>
          <input
            type="text"
            id="nameKana"
            {...register('nameKana')}
            className={errors.nameKana ? errorInputClass : inputClass}
            placeholder="例: ヤマダ タロウ"
          />
        </FormField>

        <FormField label="電話番号" name="telephone" required error={errors.telephone?.message}>
          <input
            type="tel"
            id="telephone"
            {...register('telephone')}
            className={errors.telephone ? errorInputClass : inputClass}
            placeholder="例: 09012345678"
          />
        </FormField>

        <FormField label="メールアドレス" name="email" error={errors.email?.message}>
          <input
            type="email"
            id="email"
            {...register('email')}
            className={errors.email ? errorInputClass : inputClass}
            placeholder="例: yamada@example.com"
          />
        </FormField>

        <FormField
          label="初診・再診"
          name="visitType"
          required
          error={errors.visitType?.message}
        >
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                value="first"
                {...register('visitType')}
                className="h-4 w-4 text-mint-500 focus:ring-mint-500"
              />
              初診
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="radio"
                value="return"
                {...register('visitType')}
                className="h-4 w-4 text-mint-500 focus:ring-mint-500"
              />
              再診
            </label>
          </div>
        </FormField>

        <FormField
          label="診療内容"
          name="serviceType"
          required
          error={errors.serviceType?.message}
        >
          <select
            id="serviceType"
            {...register('serviceType')}
            className={errors.serviceType ? errorInputClass : inputClass}
          >
            <option value="">選択してください</option>
            {serviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          label="希望日時（第1希望）"
          name="preferredDate1"
          required
          error={errors.preferredDate1?.message || errors.preferredTimeSlot1?.message}
        >
          <DateTimePicker
            dateValue={watch('preferredDate1') || ''}
            timeValue={watch('preferredTimeSlot1') || ''}
            onDateChange={(v) => setValue('preferredDate1', v, { shouldValidate: true })}
            onTimeChange={(v) =>
              setValue('preferredTimeSlot1', v as 'morning' | 'afternoon', {
                shouldValidate: true,
              })
            }
            dateId="preferredDate1"
            timeId="preferredTimeSlot1"
            dateError={errors.preferredDate1?.message}
            timeError={errors.preferredTimeSlot1?.message}
            required
          />
        </FormField>

        <FormField label="希望日時（第2希望）" name="preferredDate2">
          <DateTimePicker
            dateValue={watch('preferredDate2') || ''}
            timeValue={watch('preferredTimeSlot2') || ''}
            onDateChange={(v) => setValue('preferredDate2', v)}
            onTimeChange={(v) => setValue('preferredTimeSlot2', v)}
            dateId="preferredDate2"
            timeId="preferredTimeSlot2"
          />
        </FormField>

        <FormField label="症状・ご要望" name="symptoms" error={errors.symptoms?.message}>
          <textarea
            id="symptoms"
            {...register('symptoms')}
            rows={4}
            className={errors.symptoms ? errorInputClass : inputClass}
            placeholder="気になる症状やご要望がありましたらご記入ください"
          />
        </FormField>
      </div>

      <div className="mt-4 rounded-button bg-mint-50 px-4 py-3 text-sm text-text-secondary">
        <p>
          ※ WEB予約は仮予約です。医院からの確認連絡をもって予約確定となります。
        </p>
      </div>

      {serverError && (
        <div className="mt-4">
          <FormErrorMessage message={serverError} />
        </div>
      )}

      <div className="mt-8">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-button bg-mint-500 px-8 py-4 text-lg font-medium text-white transition-all hover:bg-mint-600 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? '送信中...' : '予約を送信する'}
        </button>
      </div>
    </form>
  );
}
