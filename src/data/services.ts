import { ServiceCategory } from '@/types';

export const services: ServiceCategory[] = [
  {
    slug: 'general',
    title: '一般歯科',
    shortDescription: 'むし歯治療から歯周病治療まで、お口の健康を総合的にサポートします。',
    icon: 'Stethoscope',
    imageSrc: '/images/services/general.jpg',
    imageAlt: '一般歯科の治療イメージ',
    overview:
      '一般歯科では、むし歯治療、歯周病治療、根管治療、入れ歯など、お口に関するさまざまなお悩みに対応しています。痛みの少ない治療を心がけ、患者さまの負担を最小限にしています。',
    treatments: [
      {
        title: 'むし歯治療',
        description:
          '初期のむし歯から重度のむし歯まで、進行度に応じた適切な治療を行います。できるだけ歯を残す治療方針で進めます。',
      },
      {
        title: '歯周病治療',
        description:
          '歯周病は歯を失う原因第1位の病気です。歯石除去やクリーニングで歯周病の進行を抑え、健康な歯ぐきを取り戻します。',
      },
      {
        title: '根管治療',
        description:
          '歯の神経まで進行したむし歯には根管治療を行います。丁寧な処置で歯を保存し、被せ物で機能を回復します。',
      },
      {
        title: '入れ歯・義歯',
        description:
          '失った歯を補う入れ歯を作製します。患者さまのお口に合った、違和感の少ない入れ歯をご提供します。',
      },
    ],
    flow: [
      { step: 1, title: '検査・診断', description: 'レントゲン撮影や口腔内検査で状態を確認します。' },
      {
        step: 2,
        title: 'カウンセリング',
        description: '検査結果をもとに治療計画をご説明し、ご納得いただいてから治療を開始します。',
      },
      { step: 3, title: '治療', description: '痛みに配慮しながら、丁寧に治療を進めます。' },
      {
        step: 4,
        title: 'メンテナンス',
        description: '治療完了後も定期的な検診で、健康な状態を維持します。',
      },
    ],
    symptoms: [
      '歯が痛い、しみる',
      '歯ぐきから血が出る',
      '歯がグラグラする',
      '詰め物や被せ物が取れた',
      '入れ歯が合わない',
    ],
    ctaText: 'この症状でお悩みの方はWEB予約へ',
  },
  {
    slug: 'pediatric',
    title: '小児歯科',
    shortDescription: 'お子さまが歯医者を好きになるような、やさしい診療を心がけています。',
    icon: 'Baby',
    imageSrc: '/images/services/pediatric.jpg',
    imageAlt: '小児歯科の治療イメージ',
    overview:
      '小児歯科では、お子さまの成長に合わせた歯科治療を行っています。むし歯の治療だけでなく、フッ素塗布やシーラントなどの予防処置にも力を入れています。お子さまが歯医者を怖がらないよう、優しく丁寧に対応します。',
    treatments: [
      {
        title: 'むし歯治療',
        description:
          'お子さまの歯は大人の歯に比べてむし歯になりやすいため、早期発見・早期治療が大切です。',
      },
      {
        title: 'フッ素塗布',
        description:
          '歯の表面にフッ素を塗布することで、むし歯に対する抵抗力を高めます。定期的な塗布をおすすめしています。',
      },
      {
        title: 'シーラント',
        description:
          '奥歯の溝をプラスチックの薄い膜で覆い、むし歯を予防します。痛みのない処置です。',
      },
      {
        title: '歯並び相談',
        description:
          'お子さまの歯並びが気になる場合はお気軽にご相談ください。適切な時期に適切な対応をご提案します。',
      },
    ],
    symptoms: [
      'お子さまの歯が痛い',
      '歯の生え変わりが気になる',
      '歯並びが心配',
      'むし歯予防をしたい',
      '仕上げ磨きの方法を知りたい',
    ],
    ctaText: 'お子様の歯のことでご相談はWEB予約へ',
  },
  {
    slug: 'orthodontics',
    title: '矯正歯科',
    shortDescription: '美しい歯並びで、自信のある笑顔を。矯正治療のご相談を承ります。',
    icon: 'Smile',
    imageSrc: '/images/services/orthodontics.jpg',
    imageAlt: '矯正歯科の治療イメージ',
    overview:
      '矯正歯科では、歯並びやかみ合わせの改善を行います。見た目の美しさだけでなく、正しいかみ合わせは全身の健康にもつながります。お一人おひとりに最適な矯正方法をご提案します。',
    treatments: [
      {
        title: 'ワイヤー矯正',
        description:
          'ブラケットとワイヤーを使った従来の矯正方法です。幅広い症例に対応できます。',
      },
      {
        title: 'マウスピース矯正',
        description:
          '透明なマウスピースを使った目立ちにくい矯正方法です。取り外し可能で衛生的です。',
      },
      {
        title: '部分矯正',
        description:
          '前歯だけなど、気になる部分のみを矯正する方法です。期間・費用を抑えられます。',
      },
    ],
    flow: [
      {
        step: 1,
        title: '無料相談',
        description: 'まずはお口の状態を確認し、矯正の必要性や方法についてご説明します。',
      },
      {
        step: 2,
        title: '精密検査',
        description: 'レントゲンや歯型の採取など、詳細な検査を行います。',
      },
      {
        step: 3,
        title: '治療計画の説明',
        description: '検査結果をもとに最適な治療計画と費用をご説明します。',
      },
      {
        step: 4,
        title: '矯正治療開始',
        description: '装置を装着し、定期的な調整を行いながら治療を進めます。',
      },
      {
        step: 5,
        title: '保定期間',
        description: '矯正完了後、後戻りを防ぐための保定装置を使用します。',
      },
    ],
    prices: [
      { name: 'ワイヤー矯正（上下）', price: '700,000円〜', note: '税込' },
      { name: 'マウスピース矯正', price: '400,000円〜', note: '税込・症例による' },
      { name: '部分矯正', price: '150,000円〜', note: '税込' },
      { name: '精密検査料', price: '30,000円', note: '税込' },
    ],
    ctaText: '矯正のご相談はWEB予約へ',
  },
  {
    slug: 'whitening',
    title: 'ホワイトニング',
    shortDescription: '歯の黄ばみが気になる方に。白く輝く歯で印象アップ。',
    icon: 'Sparkles',
    imageSrc: '/images/services/whitening.jpg',
    imageAlt: 'ホワイトニングの施術イメージ',
    overview:
      'ホワイトニングは、歯の表面に付着した着色汚れや、加齢による歯の黄ばみを改善する施術です。当院では、オフィスホワイトニングとホームホワイトニングの2種類をご用意しています。',
    treatments: [
      {
        title: 'オフィスホワイトニング',
        description:
          '医院で行うホワイトニングです。専用の薬剤と光を使い、1回の施術で効果を実感できます。',
      },
      {
        title: 'ホームホワイトニング',
        description:
          '専用のマウスピースと薬剤を使い、ご自宅で行うホワイトニングです。じっくりと白くしていきます。',
      },
    ],
    flow: [
      {
        step: 1,
        title: 'カウンセリング',
        description: 'ご希望の白さや施術方法についてご相談します。',
      },
      {
        step: 2,
        title: '口腔内チェック',
        description: 'むし歯や歯周病がないか確認します。必要に応じて事前治療を行います。',
      },
      {
        step: 3,
        title: 'クリーニング',
        description: '歯の表面をきれいにし、ホワイトニングの効果を高めます。',
      },
      {
        step: 4,
        title: 'ホワイトニング施術',
        description: '薬剤を塗布し、施術を行います。',
      },
    ],
    prices: [
      { name: 'オフィスホワイトニング（1回）', price: '25,000円', note: '税込' },
      { name: 'オフィスホワイトニング（3回セット）', price: '60,000円', note: '税込' },
      { name: 'ホームホワイトニング', price: '30,000円', note: '税込・マウスピース+薬剤込' },
    ],
    ctaText: 'ホワイトニングのご予約はこちら',
  },
];
