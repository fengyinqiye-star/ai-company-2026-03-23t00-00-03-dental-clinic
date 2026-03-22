'use client';

import { motion, useReducedMotion } from 'framer-motion';
import CTAButton from '@/components/ui/CTAButton';

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-gradient-to-br from-mint-50 via-white to-mint-100">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-mint-200 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-mint-100 blur-3xl" />
      </div>

      <div className="container-custom relative z-10 py-20 text-center lg:py-32">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-4 text-sm font-medium tracking-wider text-mint-600"
        >
          なかむら歯科クリニック - 地域のかかりつけ歯科医院
        </motion.p>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="mb-6 text-3xl font-bold leading-tight text-text-primary md:text-4xl lg:text-5xl"
        >
          あなたの笑顔を、
          <br className="sm:hidden" />
          もっと輝かせたい
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="mx-auto mb-10 max-w-lg text-text-secondary"
        >
          痛みの少ない治療と丁寧なカウンセリングで、
          <br className="hidden sm:block" />
          お子さまからご高齢の方まで安心して通える歯科医院です。
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <CTAButton href="/reservation" size="lg">
            WEB予約はこちら
          </CTAButton>
          <CTAButton href="/services" variant="secondary" size="lg">
            診療メニューを見る
          </CTAButton>
        </motion.div>
      </div>
    </section>
  );
}
