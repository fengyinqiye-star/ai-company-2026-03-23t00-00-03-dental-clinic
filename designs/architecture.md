# 技術設計書: なかむら歯科クリニック ホームページ

- 案件ID: 2026-03-23T00-00-03-dental-clinic
- 作成日: 2026-03-23
- 担当: Architect エージェント
- ステータス: 第1版

---

## 1. システムアーキテクチャ概要

### 1.1 アーキテクチャ方針

Next.js 14 App Router による **Static Site Generation (SSG)** を基本とする。歯科クリニックのホームページは情報提供が主目的であり、コンテンツの更新頻度が低いため、ビルド時に全ページを静的生成し CDN 配信することで最大のパフォーマンスと SEO 効果を得る。

唯一の動的処理は WEB 予約フォームの送信で、これは Next.js API Route で処理する。

### 1.2 構成図

```
┌──────────────────────────────────────────────────────┐
│                    Vercel CDN                         │
│  ┌────────────────────────────────────────────────┐  │
│  │          Static Pages (SSG)                     │  │
│  │  /, /services, /services/[slug],                │  │
│  │  /about, /equipment, /access,                   │  │
│  │  /faq, /reservation, /reservation/thanks        │  │
│  └────────────────────────────────────────────────┘  │
│  ┌────────────────────────────────────────────────┐  │
│  │          Serverless Function                    │  │
│  │  POST /api/reservation                          │  │
│  │  └─ Zod Validation                              │  │
│  │  └─ Rate Limiter (In-memory)                    │  │
│  │  └─ Honeypot Check                              │  │
│  │  └─ Resend API → Email                          │  │
│  └────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────┘
                         │
                         ▼
              ┌─────────────────┐
              │   Resend API    │
              │  ┌───────────┐  │
              │  │ 医院通知   │  │
              │  │ 自動返信   │  │
              │  └───────────┘  │
              └─────────────────┘
```

### 1.3 レンダリング戦略

| ページ | パス | レンダリング | 理由 |
|---|---|---|---|
| トップ | `/` | SSG | 静的コンテンツ |
| 診療メニュー一覧 | `/services` | SSG | 静的コンテンツ |
| 診療科詳細（4ページ） | `/services/[slug]` | SSG + `generateStaticParams` | 4スラッグを事前生成 |
| 医院紹介 | `/about` | SSG | 静的コンテンツ |
| 設備紹介 | `/equipment` | SSG | 静的コンテンツ |
| 診療時間・アクセス | `/access` | SSG | 静的コンテンツ |
| よくある質問 | `/faq` | SSG | 静的コンテンツ |
| WEB予約フォーム | `/reservation` | SSG (Client Component) | フォームUI はクライアント、ページ自体は静的 |
| 予約完了 | `/reservation/thanks` | SSG | 静的コンテンツ |
| API | `/api/reservation` | Serverless | POST リクエスト処理 |

### 1.4 技術スタック

| レイヤー | 技術 | バージョン | 用途 |
|---|---|---|---|
| フレームワーク | Next.js (App Router) | 14.x | SSG + API Route |
| 言語 | TypeScript | 5.x | 型安全性 |
| スタイリング | Tailwind CSS | 3.x | ユーティリティファーストCSS |
| アニメーション | Framer Motion | 11.x | スクロールアニメーション・アコーディオン |
| フォーム | React Hook Form | 7.x | フォーム状態管理 |
| バリデーション | Zod | 3.x | スキーマバリデーション（クライアント＋サーバー共用） |
| メール送信 | Resend | 3.x | 予約通知・自動返信 |
| アイコン | Lucide React | latest | 軽量SVGアイコン |
| 画像最適化 | next/image | 内蔵 | WebP変換・遅延読み込み |
| フォント | next/font | 内蔵 | Noto Sans JP |
| リンター | ESLint + Prettier | - | コード品質 |
| ホスティング | Vercel | - | ゼロコンフィグデプロイ |

---

## 2. ディレクトリ構成の詳細設計

```
src/2026-03-23T00-00-03-dental-clinic/
├── public/
│   ├── images/
│   │   ├── hero.jpg                  # ヒーロー画像（仮素材）
│   │   ├── about/
│   │   │   ├── director.jpg          # 院長写真
│   │   │   ├── staff.jpg             # スタッフ集合写真
│   │   │   ├── reception.jpg         # 受付
│   │   │   ├── waiting-room.jpg      # 待合室
│   │   │   └── treatment-room.jpg    # 診療室
│   │   ├── services/
│   │   │   ├── general.jpg           # 一般歯科イメージ
│   │   │   ├── pediatric.jpg         # 小児歯科イメージ
│   │   │   ├── orthodontics.jpg      # 矯正歯科イメージ
│   │   │   └── whitening.jpg         # ホワイトニングイメージ
│   │   └── equipment/
│   │       ├── digital-xray.jpg      # デジタルレントゲン
│   │       ├── intraoral-camera.jpg  # 口腔内カメラ
│   │       ├── sterilizer.jpg        # 滅菌器
│   │       └── ct.jpg                # CT
│   ├── favicon.ico
│   └── og-image.jpg                  # OGP画像
├── src/
│   ├── app/
│   │   ├── layout.tsx                # ルートレイアウト（Header, Footer, MobileBar, フォント, メタデータ）
│   │   ├── page.tsx                  # トップページ
│   │   ├── not-found.tsx             # 404ページ
│   │   ├── globals.css               # Tailwind ディレクティブ + グローバルスタイル
│   │   ├── sitemap.ts                # sitemap.xml 自動生成
│   │   ├── robots.ts                 # robots.txt 自動生成
│   │   ├── services/
│   │   │   ├── page.tsx              # 診療メニュー一覧
│   │   │   └── [slug]/
│   │   │       └── page.tsx          # 診療科詳細（動的ルート + generateStaticParams）
│   │   ├── about/
│   │   │   └── page.tsx              # 医院紹介
│   │   ├── equipment/
│   │   │   └── page.tsx              # 設備紹介
│   │   ├── access/
│   │   │   └── page.tsx              # 診療時間・アクセス
│   │   ├── faq/
│   │   │   └── page.tsx              # よくある質問
│   │   ├── reservation/
│   │   │   ├── page.tsx              # WEB予約フォーム
│   │   │   └── thanks/
│   │   │       └── page.tsx          # 予約完了
│   │   └── api/
│   │       └── reservation/
│   │           └── route.ts          # 予約API（POST）
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx            # ヘッダー（ナビ + CTA）
│   │   │   ├── Footer.tsx            # フッター
│   │   │   ├── MobileBar.tsx         # モバイル固定フッターバー
│   │   │   └── MobileMenu.tsx        # モバイルドロワーメニュー
│   │   ├── ui/
│   │   │   ├── CTAButton.tsx         # WEB予約CTAボタン
│   │   │   ├── SectionTitle.tsx      # セクション見出し共通
│   │   │   ├── ServiceCard.tsx       # 診療科カード
│   │   │   ├── EquipmentCard.tsx     # 設備カード
│   │   │   ├── FeatureCard.tsx       # 3つのこだわりカード
│   │   │   ├── FAQAccordion.tsx      # FAQアコーディオンアイテム
│   │   │   ├── ScheduleTable.tsx     # 診療時間表
│   │   │   ├── GoogleMap.tsx         # Google Maps iframe
│   │   │   ├── GalleryGrid.tsx       # 院内ギャラリー
│   │   │   └── PriceTable.tsx        # 費用目安テーブル
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx       # トップ: ヒーロー
│   │   │   ├── ServicesOverview.tsx   # トップ: 診療案内セクション
│   │   │   ├── FeaturesSection.tsx   # トップ: 3つのこだわり
│   │   │   ├── CTABanner.tsx         # トップ: WEB予約CTAバナー
│   │   │   └── ScheduleSection.tsx   # トップ: 診療時間セクション
│   │   ├── form/
│   │   │   ├── ReservationForm.tsx   # 予約フォーム本体（Client Component）
│   │   │   ├── FormField.tsx         # フォームフィールド共通ラッパー
│   │   │   ├── DateTimePicker.tsx    # 日時選択コンポーネント
│   │   │   └── FormErrorMessage.tsx  # エラーメッセージ表示
│   │   ├── seo/
│   │   │   └── JsonLd.tsx            # JSON-LD 構造化データ
│   │   └── animation/
│   │       ├── FadeIn.tsx            # フェードインラッパー
│   │       ├── SlideIn.tsx           # スライドインラッパー
│   │       └── StaggerContainer.tsx  # スタガーアニメーションコンテナ
│   ├── data/
│   │   ├── clinic.ts                 # 医院基本情報（名前・住所・電話番号・診療時間）
│   │   ├── services.ts              # 診療科データ（4科目の詳細情報）
│   │   ├── equipment.ts             # 設備データ
│   │   ├── faq.ts                   # FAQデータ
│   │   ├── features.ts             # 3つのこだわりデータ
│   │   └── navigation.ts           # ナビゲーションリンク定義
│   ├── lib/
│   │   ├── email.ts                 # Resend メール送信ユーティリティ
│   │   ├── rateLimit.ts             # レート制限ユーティリティ
│   │   └── validation.ts           # Zod スキーマ定義（クライアント・サーバー共用）
│   └── types/
│       └── index.ts                 # 全型定義
├── tailwind.config.ts               # Tailwind カスタム設定
├── next.config.js                   # Next.js 設定
├── tsconfig.json
├── package.json
├── .env.local.example               # 環境変数テンプレート
├── .eslintrc.json
├── .prettierrc
├── README.md
├── HANDOVER.md
└── CHANGELOG.md
```

### 2.1 ディレクトリ責務

| ディレクトリ | 責務 |
|---|---|
| `app/` | ルーティングとページコンポーネント。各ページは Server Component をデフォルトとし、必要な部分のみ Client Component |
| `components/layout/` | ヘッダー・フッター等の全ページ共通レイアウトコンポーネント |
| `components/ui/` | 再利用可能な汎用UIコンポーネント |
| `components/sections/` | トップページ固有のセクションコンポーネント |
| `components/form/` | 予約フォーム関連コンポーネント（すべて Client Component） |
| `components/seo/` | SEO 関連コンポーネント（JSON-LD 等） |
| `components/animation/` | Framer Motion アニメーションラッパー（すべて Client Component） |
| `data/` | 静的データ定義（TypeScript 定数ファイル） |
| `lib/` | ユーティリティ関数・外部サービス連携 |
| `types/` | TypeScript 型定義 |

---

## 3. コンポーネント設計

### 3.1 レイアウトコンポーネント

#### Header

```typescript
// components/layout/Header.tsx
// Server Component（MobileMenu 部分のみ Client Component として分離）

type NavItem = {
  label: string;
  href: string;
};

// Props: なし（data/navigation.ts からインポート）
// 機能:
//   - ロゴ（テキストロゴ、クリックで / へ遷移）
//   - ナビゲーションリンク（7項目）
//   - WEB予約CTAボタン（右端）
//   - スクロール追従（sticky + backdrop-blur）
//   - モバイル時ハンバーガーアイコン → MobileMenu 展開
//   - 現在ページのアクティブ表示（usePathname）
```

#### Footer

```typescript
// components/layout/Footer.tsx
// Server Component

// Props: なし
// 機能:
//   - 医院情報（名称、住所、電話番号）
//   - 簡易診療時間
//   - ページリンク一覧
//   - Instagram外部リンク（target="_blank" rel="noopener noreferrer"）
//   - コピーライト
```

#### MobileBar

```typescript
// components/layout/MobileBar.tsx
// Client Component（"use client"）

// Props: なし
// 機能:
//   - 画面下部固定バー（md以上で非表示: class="md:hidden"）
//   - 電話ボタン（tel:リンク）
//   - WEB予約ボタン（/reservation へ遷移）
//   - z-index: 50 でヘッダーより上に表示
```

#### MobileMenu

```typescript
// components/layout/MobileMenu.tsx
// Client Component（"use client"）

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

// 機能:
//   - ドロワー式サイドメニュー
//   - Framer Motion AnimatePresence でスライドイン/アウト
//   - オーバーレイクリックで閉じる
//   - 各ナビリンク + WEB予約ボタン
//   - body スクロール抑制
```

### 3.2 UIコンポーネント

#### CTAButton

```typescript
// components/ui/CTAButton.tsx

type CTAButtonProps = {
  children: React.ReactNode;
  href: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

// variant:
//   primary: ミントグリーン背景 + 白文字（デフォルト）
//   secondary: 白背景 + ミントグリーン文字 + ボーダー
//   outline: 透明背景 + 白文字 + 白ボーダー（ヒーロー上用）
```

#### SectionTitle

```typescript
// components/ui/SectionTitle.tsx

type SectionTitleProps = {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
};

// 機能:
//   - h2 タグ + 下線アクセント
//   - サブタイトル（英語表記やキャッチコピー）
```

#### ServiceCard

```typescript
// components/ui/ServiceCard.tsx
// Client Component（Framer Motion アニメーション使用）

type ServiceCardProps = {
  title: string;
  description: string;
  icon: string;        // Lucide アイコン名
  href: string;
  imageSrc?: string;
  imageAlt?: string;
};

// 機能:
//   - カード形式（画像 or アイコン + タイトル + 概要）
//   - ホバー時の浮き上がりアニメーション
//   - クリックで詳細ページへ遷移
//   - トップページ用（アイコン表示）と一覧ページ用（画像表示）を imageSrc の有無で切り替え
```

#### EquipmentCard

```typescript
// components/ui/EquipmentCard.tsx

type EquipmentCardProps = {
  name: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};
```

#### FeatureCard

```typescript
// components/ui/FeatureCard.tsx

type FeatureCardProps = {
  number: number;       // 1, 2, 3
  title: string;
  description: string;
  icon: string;         // Lucide アイコン名
};
```

#### FAQAccordion

```typescript
// components/ui/FAQAccordion.tsx
// Client Component（Framer Motion + state）

type FAQAccordionProps = {
  question: string;
  answer: string;
};

// 機能:
//   - クリックで展開/折りたたみ
//   - Framer Motion AnimatePresence による高さアニメーション
//   - aria-expanded, aria-controls 設定
//   - キーボード操作対応（Enter, Space）
```

#### ScheduleTable

```typescript
// components/ui/ScheduleTable.tsx

type ScheduleTableProps = {
  schedule: ClinicSchedule;
  compact?: boolean;      // フッター用の簡易表示
};
```

#### GoogleMap

```typescript
// components/ui/GoogleMap.tsx

type GoogleMapProps = {
  address: string;
  className?: string;
};

// 機能:
//   - Google Maps Embed API の iframe
//   - レスポンシブ対応（aspect-ratio: 16/9）
//   - loading="lazy"
```

#### GalleryGrid

```typescript
// components/ui/GalleryGrid.tsx

type GalleryGridProps = {
  images: {
    src: string;
    alt: string;
    caption?: string;
  }[];
};

// 機能:
//   - レスポンシブグリッド（モバイル1列、タブレット2列、PC3列）
//   - next/image による最適化
```

#### PriceTable

```typescript
// components/ui/PriceTable.tsx

type PriceTableProps = {
  items: {
    name: string;
    price: string;
    note?: string;
  }[];
};

// 機能:
//   - 費用一覧テーブル（矯正・ホワイトニングページ用）
//   - 「税込」表記
//   - 注釈あり
```

### 3.3 セクションコンポーネント（トップページ固有）

#### HeroSection

```typescript
// components/sections/HeroSection.tsx
// Client Component（Framer Motion）

// Props: なし（data/clinic.ts からインポート）
// 機能:
//   - フルワイドヒーロー画像（next/image priority）
//   - キャッチコピー + サブコピー（フェードイン + スライドイン）
//   - CTAボタン 2つ（WEB予約 / 診療メニュー）
//   - オーバーレイグラデーション（画像の上にテキスト可読性確保）
```

#### ServicesOverview

```typescript
// components/sections/ServicesOverview.tsx
// Client Component（Framer Motion）

// Props: なし（data/services.ts からインポート）
// 機能:
//   - セクションタイトル「診療案内」
//   - ServiceCard x 4 をグリッド表示
//   - スクロール時スタガーアニメーション
```

#### FeaturesSection

```typescript
// components/sections/FeaturesSection.tsx
// Client Component（Framer Motion）

// Props: なし（data/features.ts からインポート）
// 機能:
//   - セクションタイトル「3つのこだわり」
//   - FeatureCard x 3 をグリッド表示
```

#### CTABanner

```typescript
// components/sections/CTABanner.tsx

// Props: なし
// 機能:
//   - ミントグリーン背景バナー
//   - テキスト + WEB予約ボタン
//   - 各ページの下部にも再利用可能
```

#### ScheduleSection

```typescript
// components/sections/ScheduleSection.tsx

// Props: なし（data/clinic.ts からインポート）
// 機能:
//   - セクションタイトル「診療時間」
//   - ScheduleTable コンポーネント表示
//   - 「アクセス情報はこちら」リンク
```

### 3.4 フォームコンポーネント

#### ReservationForm

```typescript
// components/form/ReservationForm.tsx
// Client Component（"use client"）

// Props: なし
// 機能:
//   - React Hook Form + Zod によるフォーム管理
//   - 全フィールドのリアルタイムバリデーション
//   - ハニーポットフィールド（hidden）
//   - 送信中のローディング表示
//   - 成功時 /reservation/thanks へ router.push
//   - 失敗時エラーメッセージ表示
//   - 「仮予約です」注意書き表示
```

#### FormField

```typescript
// components/form/FormField.tsx

type FormFieldProps = {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
};

// 機能:
//   - label と入力要素の紐付け（htmlFor）
//   - 必須マーク表示
//   - エラーメッセージ表示（aria-live="polite"）
```

#### DateTimePicker

```typescript
// components/form/DateTimePicker.tsx
// Client Component

type DateTimePickerProps = {
  name: string;
  label: string;
  required?: boolean;
  error?: string;
  onChange: (value: { date: string; timeSlot: string }) => void;
};

// 機能:
//   - 日付入力（type="date", min=today）
//   - 時間帯セレクト（午前 9:00-12:30 / 午後 14:00-18:30）
//   - 過去日付の選択を無効化
```

### 3.5 アニメーションコンポーネント

#### FadeIn

```typescript
// components/animation/FadeIn.tsx
// Client Component

type FadeInProps = {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  className?: string;
};

// 機能:
//   - Framer Motion の whileInView トリガー
//   - viewport: { once: true, margin: "-100px" }
//   - 方向指定で初期位置をオフセット
```

#### SlideIn

```typescript
// components/animation/SlideIn.tsx
// Client Component

type SlideInProps = {
  children: React.ReactNode;
  direction?: 'left' | 'right';
  delay?: number;
  className?: string;
};
```

#### StaggerContainer

```typescript
// components/animation/StaggerContainer.tsx
// Client Component

type StaggerContainerProps = {
  children: React.ReactNode;
  staggerDelay?: number;   // デフォルト 0.1秒
  className?: string;
};

// 機能:
//   - 子要素を順番にアニメーション表示
//   - Framer Motion の staggerChildren
//   - ServiceCard, FeatureCard 等のグリッド表示で使用
```

---

## 4. データ設計

### 4.1 TypeScript 型定義

```typescript
// types/index.ts

// --- 医院基本情報 ---
export type ClinicInfo = {
  name: string;
  nameKana: string;
  director: string;
  postalCode: string;
  address: string;
  telephone: string;
  fax?: string;
  email: string;
  instagram?: string;
  nearestStation: string;
  walkMinutes: number;
  parking: string;
};

export type DaySchedule = {
  morning: boolean | 'half';   // true=○, false=休, 'half'=△
  afternoon: boolean | 'half';
};

export type ClinicSchedule = {
  days: Record<'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun', DaySchedule>;
  morningHours: string;    // "9:00-12:30"
  afternoonHours: string;  // "14:00-18:30"
  saturdayNote: string;    // "土曜午後は14:00-17:00"
  closedNote: string;      // "水曜午後・日祝休診"
};

// --- 診療科 ---
export type ServiceCategory = {
  slug: string;            // URL用: "general" | "pediatric" | "orthodontics" | "whitening"
  title: string;           // "一般歯科"
  shortDescription: string;  // カード用概要（2行）
  icon: string;            // Lucide アイコン名
  imageSrc: string;        // 詳細ページ用画像
  imageAlt: string;
  overview: string;        // 詳細ページ概要文
  treatments: {
    title: string;
    description: string;
  }[];
  flow?: {                 // 治療の流れ
    step: number;
    title: string;
    description: string;
  }[];
  symptoms?: string[];     // こんな症状の方へ
  prices?: PriceItem[];    // 費用目安（矯正・ホワイトニング）
  ctaText: string;         // CTA文言
};

export type PriceItem = {
  name: string;
  price: string;
  note?: string;
};

// --- 設備 ---
export type Equipment = {
  name: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

// --- 3つのこだわり ---
export type Feature = {
  number: number;
  title: string;
  description: string;
  icon: string;
};

// --- FAQ ---
export type FAQCategory = {
  category: string;        // "診療について" | "予約・受付について" | "費用について"
  items: FAQItem[];
};

export type FAQItem = {
  question: string;
  answer: string;
};

// --- ナビゲーション ---
export type NavItem = {
  label: string;
  href: string;
};

// --- 予約フォーム ---
export type ReservationFormData = {
  name: string;
  nameKana: string;
  telephone: string;
  email?: string;
  preferredDate1: string;
  preferredTimeSlot1: string;
  preferredDate2?: string;
  preferredTimeSlot2?: string;
  serviceType: ServiceType;
  symptoms?: string;
  visitType: 'first' | 'return';
  honeypot?: string;       // スパム対策: 空であること
};

export type ServiceType =
  | 'general'
  | 'pediatric'
  | 'orthodontics'
  | 'whitening'
  | 'checkup'
  | 'other';

export type ReservationAPIResponse = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

// --- 院内ギャラリー ---
export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

// --- 院長プロフィール ---
export type DirectorProfile = {
  name: string;
  title: string;           // "院長"
  imageSrc: string;
  greeting: string;        // 挨拶文
  career: string[];        // 経歴リスト
  philosophy: string;      // 医院理念
};

// --- SEO メタデータ ---
export type PageMeta = {
  title: string;
  description: string;
  ogImage?: string;
  path: string;
};
```

### 4.2 静的データファイル

データは TypeScript 定数として `data/` ディレクトリに配置する。JSON ではなく TS ファイルとすることで型安全性を確保し、IDE の補完も活かす。

#### data/clinic.ts

医院名、住所、電話番号、診療時間、アクセス情報等の基本情報を一元管理する。HANDOVER.md に差し替え手順を記載し、顧客がこのファイルを編集するだけで全ページに反映される設計。

#### data/services.ts

4 診療科（一般歯科、小児歯科、矯正歯科、ホワイトニング）のデータを `ServiceCategory[]` として定義。`/services` 一覧ページと `/services/[slug]` 詳細ページの両方でこのデータを参照する。

#### data/equipment.ts

設備一覧を `Equipment[]` として定義。

#### data/faq.ts

FAQ データを `FAQCategory[]` として定義。カテゴリ別に構造化。

#### data/features.ts

3 つのこだわりを `Feature[]` として定義。

#### data/navigation.ts

ヘッダー・フッターのナビゲーションリンクを `NavItem[]` として定義。

---

## 5. API設計

### 5.1 POST /api/reservation

WEB 予約フォームの送信を処理する唯一の API エンドポイント。

#### リクエスト

```
POST /api/reservation
Content-Type: application/json
```

```typescript
// Request Body
{
  name: string;            // "山田 太郎"
  nameKana: string;        // "ヤマダ タロウ"
  telephone: string;       // "09012345678"
  email?: string;          // "yamada@example.com"
  preferredDate1: string;  // "2026-04-01"
  preferredTimeSlot1: string;  // "morning" | "afternoon"
  preferredDate2?: string;
  preferredTimeSlot2?: string;
  serviceType: string;     // "general" | "pediatric" | "orthodontics" | "whitening" | "checkup" | "other"
  symptoms?: string;       // "左奥歯が痛む"
  visitType: string;       // "first" | "return"
  honeypot?: string;       // 空文字であること（スパムチェック）
}
```

#### レスポンス

**成功時 (200)**

```json
{
  "success": true,
  "message": "予約を受け付けました。医院からの確認連絡をお待ちください。"
}
```

**バリデーションエラー (400)**

```json
{
  "success": false,
  "message": "入力内容に不備があります。",
  "errors": {
    "nameKana": ["フリガナはカタカナで入力してください"],
    "telephone": ["電話番号は10-11桁の数字で入力してください"]
  }
}
```

**レート制限超過 (429)**

```json
{
  "success": false,
  "message": "送信回数の上限に達しました。しばらく経ってから再度お試しください。"
}
```

**サーバーエラー (500)**

```json
{
  "success": false,
  "message": "送信に失敗しました。お手数ですがお電話にてご予約ください。"
}
```

#### 処理フロー

```
1. リクエスト受信
2. レート制限チェック（IP ベース、1分間に3回まで）
   → 超過: 429 返却
3. ハニーポットチェック（honeypot フィールドが空であること）
   → 入力あり: 200 を返すが実際にはメール送信しない（ボット対策）
4. Zod バリデーション
   → エラー: 400 + エラー詳細返却
5. Resend API でメール送信
   a. 医院宛 予約通知メール
   b. 予約者宛 自動返信メール（email入力時のみ）
6. 200 レスポンス返却
```

### 5.2 バリデーション仕様（Zod スキーマ）

```typescript
// lib/validation.ts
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
    .regex(/^[ァ-ヶー\s　]+$/, 'フリガナはカタカナで入力してください'),

  telephone: z
    .string()
    .min(1, '電話番号を入力してください')
    .regex(/^[\d-]{10,13}$/, '電話番号の形式が正しくありません')
    .transform(val => val.replace(/-/g, ''))
    .pipe(z.string().regex(/^\d{10,11}$/, '電話番号は10-11桁の数字で入力してください')),

  email: z
    .string()
    .email('メールアドレスの形式が正しくありません')
    .optional()
    .or(z.literal('')),

  preferredDate1: z
    .string()
    .min(1, '希望日を選択してください')
    .refine(val => new Date(val) >= new Date(new Date().toDateString()), {
      message: '本日以降の日付を選択してください',
    }),

  preferredTimeSlot1: z
    .enum(['morning', 'afternoon'], {
      errorMap: () => ({ message: '希望時間帯を選択してください' }),
    }),

  preferredDate2: z.string().optional().or(z.literal('')),
  preferredTimeSlot2: z.enum(['morning', 'afternoon']).optional().or(z.literal('')),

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
```

### 5.3 メール設計（Resend）

#### 医院宛 予約通知メール

```
From: noreply@{vercelドメイン}（Resend のデフォルト送信元）
To: {CLINIC_EMAIL 環境変数}
Subject: 【WEB予約】新しい予約が入りました - {患者名}様

本文:
------------------------------
WEB予約通知
------------------------------

■ 患者情報
お名前: {name}
フリガナ: {nameKana}
電話番号: {telephone}
メールアドレス: {email || "未入力"}

■ 予約情報
初診/再診: {visitType}
診療内容: {serviceType}
第1希望: {preferredDate1} {preferredTimeSlot1}
第2希望: {preferredDate2} {preferredTimeSlot2}

■ 症状・ご要望
{symptoms || "なし"}

------------------------------
※ このメールはWEB予約フォームから自動送信されています。
※ 患者様への確認連絡をお願いいたします。
```

#### 予約者宛 自動返信メール（email入力時のみ）

```
From: noreply@{vercelドメイン}
To: {患者のメールアドレス}
Subject: 【なかむら歯科クリニック】ご予約を受け付けました

本文:
{name} 様

この度はWEB予約をいただきありがとうございます。
以下の内容で仮予約を受け付けました。

■ ご予約内容
診療内容: {serviceType}
第1希望: {preferredDate1} {preferredTimeSlot1}
第2希望: {preferredDate2} {preferredTimeSlot2}

※ WEB予約は仮予約です。医院からの確認連絡をもって予約確定となります。
※ 2営業日以内にお電話またはメールにてご連絡いたします。

------------------------------
なかむら歯科クリニック
電話: {telephone}
住所: {address}
------------------------------
```

### 5.4 レート制限の実装方針

```typescript
// lib/rateLimit.ts

// Vercel Serverless Functions はステートレスのため、
// Map ベースのインメモリレート制限を使用。
// 同一インスタンスに来たリクエストのみ制限される簡易実装だが、
// 歯科クリニックの規模では十分なスパム抑止力がある。

type RateLimitConfig = {
  windowMs: number;    // 60000 (1分)
  maxRequests: number; // 3
};

// IP アドレスは x-forwarded-for または x-real-ip ヘッダーから取得
```

### 5.5 環境変数

```env
# .env.local.example

# Resend API
RESEND_API_KEY=re_xxxxxxxxxx

# メール設定
CLINIC_EMAIL=info@nakamura-dental.example.com
FROM_EMAIL=noreply@resend.dev

# サイトURL（OGP等で使用）
NEXT_PUBLIC_SITE_URL=https://nakamura-dental.vercel.app
```

---

## 6. スタイリング設計

### 6.1 Tailwind CSS カスタムテーマ

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // メインカラー: ミントグリーン系
        mint: {
          50:  '#f0fdf9',
          100: '#ccfbef',
          200: '#99f6df',
          300: '#5ceaca',
          400: '#2dd4b0',
          500: '#14b89a',   // プライマリ
          600: '#0d9480',
          700: '#0f7668',
          800: '#115e54',
          900: '#134e46',
          950: '#042f2b',
        },
        // アクセントカラー: 温かみのあるベージュ
        warm: {
          50:  '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
        },
        // テキストカラー
        text: {
          primary:   '#1a1a2e',   // 見出し・本文
          secondary: '#4a4a68',   // サブテキスト
          muted:     '#8888a0',   // 補助テキスト
        },
        // 背景カラー
        bg: {
          primary:   '#ffffff',
          secondary: '#f8fffe',   // セクション交互背景
          accent:    '#f0fdf9',   // ミントグリーン薄
        },
      },
      fontFamily: {
        sans: ['var(--font-noto-sans-jp)', 'sans-serif'],
      },
      borderRadius: {
        'card': '1rem',         // カード角丸
        'button': '0.625rem',   // ボタン角丸
      },
      boxShadow: {
        'card': '0 2px 16px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 8px 32px rgba(0, 0, 0, 0.1)',
        'header': '0 2px 8px rgba(0, 0, 0, 0.04)',
      },
      maxWidth: {
        'content': '1200px',    // コンテンツ最大幅
      },
    },
  },
  plugins: [],
};

export default config;
```

### 6.2 レスポンシブブレークポイント

| ブレークポイント | Tailwind プレフィックス | 幅 | 対象デバイス |
|---|---|---|---|
| デフォルト | なし | 0px - 639px | スマートフォン（モバイルファースト基準） |
| sm | `sm:` | 640px | 大型スマートフォン |
| md | `md:` | 768px | タブレット |
| lg | `lg:` | 1024px | デスクトップ |
| xl | `xl:` | 1280px | ワイドデスクトップ |

主な切り替えポイント:

- **グリッドカラム**: 1列(default) → 2列(md) → 4列(lg) （診療科カード）
- **ハンバーガーメニュー**: 表示(default) → 非表示(lg)
- **MobileBar**: 表示(default) → 非表示(md)
- **ヒーローテキスト**: text-3xl(default) → text-5xl(lg)

### 6.3 フォント

```typescript
// app/layout.tsx
import { Noto_Sans_JP } from 'next/font/google';

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-noto-sans-jp',
});
```

### 6.4 デザイントークン（間隔・サイズ）

| 用途 | 値 | 補足 |
|---|---|---|
| セクション上下余白 | `py-16 lg:py-24` | セクション間の余白 |
| コンテナ左右パディング | `px-4 md:px-6 lg:px-8` | 画面端からの余白 |
| カード間ギャップ | `gap-6 lg:gap-8` | グリッドのギャップ |
| ボタン最小サイズ | `min-h-[44px] min-w-[44px]` | タッチターゲット |
| テキストサイズ（本文） | `text-base` (16px) | |
| テキストサイズ（h1） | `text-3xl md:text-4xl lg:text-5xl` | |
| テキストサイズ（h2） | `text-2xl md:text-3xl` | |

---

## 7. SEO設計

### 7.1 メタデータ戦略

各ページの `metadata` を Next.js の Metadata API で定義する。

```typescript
// app/layout.tsx（デフォルトメタデータ）
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://nakamura-dental.vercel.app'),
  title: {
    default: 'なかむら歯科クリニック | 地域のかかりつけ歯科医院',
    template: '%s | なかむら歯科クリニック',
  },
  description: '〇〇市の歯科医院「なかむら歯科クリニック」。一般歯科・小児歯科・矯正歯科・ホワイトニング。痛みの少ない治療、丁寧なカウンセリング。WEB予約24時間受付。',
  openGraph: {
    type: 'website',
    locale: 'ja_JP',
    siteName: 'なかむら歯科クリニック',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
  },
};
```

#### ページ別メタデータ

| ページ | title | description キーワード |
|---|---|---|
| トップ | デフォルト使用 | 地域名 + 歯科 + 診療科目 |
| 診療メニュー | 診療メニュー | 一般歯科 小児歯科 矯正 ホワイトニング |
| 一般歯科 | 一般歯科 | むし歯治療 歯周病 根管治療 |
| 小児歯科 | 小児歯科 | 子ども 歯医者 フッ素 シーラント |
| 矯正歯科 | 矯正歯科 | 歯列矯正 マウスピース ワイヤー 費用 |
| ホワイトニング | ホワイトニング | 歯 白く オフィス ホーム 費用 |
| 医院紹介 | 医院紹介 | 院長 スタッフ 理念 院内 |
| 設備紹介 | 設備紹介 | 最新設備 デジタルレントゲン CT |
| 診療時間・アクセス | 診療時間・アクセス | 地図 最寄り駅 駐車場 |
| FAQ | よくある質問 | 初診 費用 予約 |
| WEB予約 | WEB予約 | 24時間 オンライン予約 |

### 7.2 構造化データ（JSON-LD）

```typescript
// components/seo/JsonLd.tsx

type JsonLdProps = {
  data: Record<string, unknown>;
};

// ルートレイアウトで Dentist スキーマを出力
const dentistJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Dentist',
  name: 'なかむら歯科クリニック',
  image: `${siteUrl}/og-image.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '（住所）',
    addressLocality: '（市区町村）',
    addressRegion: '（都道府県）',
    postalCode: '（郵便番号）',
    addressCountry: 'JP',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 0,    // 仮値
    longitude: 0,   // 仮値
  },
  telephone: '+81-XXX-XXX-XXXX',
  url: siteUrl,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Wednesday'],
      opens: '09:00',
      closes: '12:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '09:00',
      closes: '17:00',
    },
  ],
  medicalSpecialty: ['一般歯科', '小児歯科', '矯正歯科', 'ホワイトニング'],
  priceRange: '保険診療対応',
};

// FAQ ページでは FAQPage スキーマも追加出力
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqData.flatMap(category =>
    category.items.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    }))
  ),
};
```

### 7.3 sitemap.xml / robots.txt

```typescript
// app/sitemap.ts
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nakamura-dental.vercel.app';
  const pages = [
    { url: '', priority: 1.0 },
    { url: '/services', priority: 0.9 },
    { url: '/services/general', priority: 0.8 },
    { url: '/services/pediatric', priority: 0.8 },
    { url: '/services/orthodontics', priority: 0.8 },
    { url: '/services/whitening', priority: 0.8 },
    { url: '/about', priority: 0.7 },
    { url: '/equipment', priority: 0.6 },
    { url: '/access', priority: 0.8 },
    { url: '/faq', priority: 0.6 },
    { url: '/reservation', priority: 0.9 },
  ];

  return pages.map(page => ({
    url: `${baseUrl}${page.url}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: page.priority,
  }));
}
```

```typescript
// app/robots.ts
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://nakamura-dental.vercel.app';
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/'] },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
```

---

## 8. アニメーション設計

### 8.1 アニメーションパターン定義

Framer Motion を使用し、以下のパターンを定義する。過度なアニメーションはパフォーマンスに影響するため、`once: true`（1回だけ再生）を基本とし、`transform` プロパティのみを使用して GPU アクセラレーションを活かす。

#### パターン一覧

| パターン名 | 使用箇所 | 初期状態 | 最終状態 | duration | ease |
|---|---|---|---|---|---|
| fadeInUp | セクションタイトル、テキストブロック | opacity: 0, y: 30 | opacity: 1, y: 0 | 0.6s | easeOut |
| fadeInDown | ヒーローキャッチコピー | opacity: 0, y: -20 | opacity: 1, y: 0 | 0.8s | easeOut |
| fadeInLeft | 院長プロフィール画像 | opacity: 0, x: -40 | opacity: 1, x: 0 | 0.6s | easeOut |
| fadeInRight | 院長プロフィールテキスト | opacity: 0, x: 40 | opacity: 1, x: 0 | 0.6s | easeOut |
| staggerCards | 診療科カード、設備カード | opacity: 0, y: 30 | opacity: 1, y: 0 | 0.5s | easeOut, stagger: 0.1s |
| scaleIn | CTAボタンホバー | scale: 1 | scale: 1.05 | 0.2s | easeInOut |
| accordionExpand | FAQアコーディオン | height: 0, opacity: 0 | height: auto, opacity: 1 | 0.3s | easeInOut |
| slideInDrawer | モバイルメニュー | x: '100%' | x: 0 | 0.3s | easeOut |
| heroOverlay | ヒーロー背景 | opacity: 0 | opacity: 1 | 1.2s | easeOut |

### 8.2 Framer Motion 設定の共通定義

```typescript
// アニメーションバリアント定義（各ラッパーコンポーネント内で使用）

// FadeIn の variants
const fadeInVariants = {
  hidden: (direction: string) => ({
    opacity: 0,
    y: direction === 'up' ? 30 : direction === 'down' ? -20 : 0,
    x: direction === 'left' ? -40 : direction === 'right' ? 40 : 0,
  }),
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

// StaggerContainer の variants
const staggerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

// FAQAccordion の variants
const accordionVariants = {
  collapsed: { height: 0, opacity: 0 },
  expanded: {
    height: 'auto',
    opacity: 1,
    transition: { duration: 0.3, ease: 'easeInOut' },
  },
};
```

### 8.3 パフォーマンス考慮事項

- `whileInView` の `viewport` に `{ once: true, margin: "-100px" }` を設定し、1回だけ再生
- `will-change: transform` は Framer Motion が自動付与するためCSSでは設定しない
- アニメーション対象は `opacity` と `transform`（x, y, scale）のみに限定し、`layout` プロパティは使わない（CLS 防止）
- `prefers-reduced-motion: reduce` のメディアクエリに対応し、アニメーションを無効化

```typescript
// アクセシビリティ対応: reduced motion
const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// prefersReducedMotion が true の場合、variants を即座に最終状態にする
```

---

## 9. 実装の依存関係と実装順序

### 9.1 依存関係図

```
Phase 1: 基盤
  ├── プロジェクト初期化 (package.json, tsconfig, tailwind, next.config)
  ├── types/index.ts（型定義）
  ├── data/*（静的データ）
  └── globals.css（Tailwind設定 + カスタムスタイル）

Phase 2: 共通コンポーネント
  ├── animation/FadeIn, SlideIn, StaggerContainer
  ├── ui/CTAButton, SectionTitle
  ├── layout/Header（→ MobileMenu に依存）
  ├── layout/Footer
  ├── layout/MobileBar
  └── app/layout.tsx（→ Header, Footer, MobileBar, フォント, メタデータ）

Phase 3: 静的ページ（依存なし、並行可能）
  ├── app/page.tsx（→ HeroSection, ServicesOverview, FeaturesSection, CTABanner, ScheduleSection）
  │   ├── sections/HeroSection（→ CTAButton, FadeIn）
  │   ├── sections/ServicesOverview（→ ServiceCard, StaggerContainer）
  │   ├── sections/FeaturesSection（→ FeatureCard, StaggerContainer）
  │   ├── sections/CTABanner（→ CTAButton）
  │   └── sections/ScheduleSection（→ ScheduleTable）
  ├── app/services/page.tsx（→ ServiceCard）
  ├── app/services/[slug]/page.tsx（→ PriceTable, CTABanner）
  ├── app/about/page.tsx（→ GalleryGrid, FadeIn）
  ├── app/equipment/page.tsx（→ EquipmentCard, StaggerContainer）
  ├── app/access/page.tsx（→ ScheduleTable, GoogleMap）
  └── app/faq/page.tsx（→ FAQAccordion, CTABanner）

Phase 4: 動的機能
  ├── lib/validation.ts（Zodスキーマ）
  ├── lib/rateLimit.ts
  ├── lib/email.ts（Resend連携）
  ├── form/FormField, DateTimePicker, FormErrorMessage
  ├── form/ReservationForm（→ validation, FormField, DateTimePicker）
  ├── app/reservation/page.tsx（→ ReservationForm）
  ├── app/reservation/thanks/page.tsx
  └── app/api/reservation/route.ts（→ validation, rateLimit, email）

Phase 5: SEO・仕上げ
  ├── seo/JsonLd.tsx
  ├── app/sitemap.ts
  ├── app/robots.ts
  ├── app/not-found.tsx
  └── 全ページの metadata 最終調整
```

### 9.2 実装順序（推奨）

| 順序 | タスク | 成果物 | 依存先 |
|---|---|---|---|
| 1 | プロジェクト初期化 | package.json, next.config.js, tailwind.config.ts, tsconfig.json, .eslintrc.json, .prettierrc | なし |
| 2 | 型定義 | types/index.ts | なし |
| 3 | 静的データ定義 | data/clinic.ts, services.ts, equipment.ts, faq.ts, features.ts, navigation.ts | 型定義 |
| 4 | グローバルCSS | globals.css | Tailwind設定 |
| 5 | アニメーションラッパー | animation/FadeIn.tsx, SlideIn.tsx, StaggerContainer.tsx | なし |
| 6 | 汎用UIコンポーネント | ui/CTAButton.tsx, SectionTitle.tsx | なし |
| 7 | レイアウトコンポーネント | layout/Header.tsx, MobileMenu.tsx, Footer.tsx, MobileBar.tsx | CTAButton, ナビデータ |
| 8 | ルートレイアウト | app/layout.tsx | Header, Footer, MobileBar |
| 9 | トップページ | sections/* + app/page.tsx | 汎用UI, アニメーション, データ |
| 10 | 診療メニュー一覧 | app/services/page.tsx | ServiceCard |
| 11 | 診療科詳細ページ | app/services/[slug]/page.tsx | PriceTable, CTABanner, servicesデータ |
| 12 | 医院紹介ページ | app/about/page.tsx | GalleryGrid, FadeIn |
| 13 | 設備紹介ページ | app/equipment/page.tsx | EquipmentCard |
| 14 | 診療時間・アクセスページ | app/access/page.tsx | ScheduleTable, GoogleMap |
| 15 | FAQページ | app/faq/page.tsx | FAQAccordion, CTABanner |
| 16 | バリデーション | lib/validation.ts | Zod |
| 17 | メール送信ユーティリティ | lib/email.ts | Resend |
| 18 | レート制限 | lib/rateLimit.ts | なし |
| 19 | フォームコンポーネント | form/* | validation |
| 20 | 予約フォームページ | app/reservation/page.tsx | ReservationForm |
| 21 | 予約APIルート | app/api/reservation/route.ts | validation, rateLimit, email |
| 22 | 予約完了ページ | app/reservation/thanks/page.tsx | なし |
| 23 | SEO・構造化データ | seo/JsonLd.tsx, sitemap.ts, robots.ts | 医院データ |
| 24 | 404ページ | app/not-found.tsx | なし |
| 25 | 仮画像配置 | public/images/* | なし |
| 26 | ドキュメント | README.md, HANDOVER.md, CHANGELOG.md | 全実装完了後 |

### 9.3 並行実装可能なグループ

以下のタスクは Phase 3 内で並行実装可能:

- **グループA**: トップページ（タスク 9）
- **グループB**: 診療メニュー関連（タスク 10, 11）
- **グループC**: 情報ページ群（タスク 12, 13, 14, 15）

Phase 4 の API とフォームは Phase 3 完了を待たずに着手可能（レイアウトが完成していれば）。

---

## 10. 補足: パフォーマンス最適化方針

| 最適化項目 | 実装方法 |
|---|---|
| 画像最適化 | `next/image` で WebP 変換 + 遅延読み込み。ヒーロー画像のみ `priority` 指定 |
| フォント最適化 | `next/font/google` で Noto Sans JP をセルフホスト。`display: 'swap'` |
| バンドルサイズ | Framer Motion の tree-shaking。Lucide は個別インポート |
| SSG | 全静的ページをビルド時生成。`output: 'standalone'` は不使用 |
| CSS | Tailwind の `content` 設定で未使用CSSをパージ |

---

*作成者: Architect エージェント / 2026-03-23*
