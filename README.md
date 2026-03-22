# なかむら歯科クリニック ホームページ

地域密着型歯科医院「なかむら歯科クリニック」のホームページです。一般歯科・小児歯科・矯正・ホワイトニングの診療案内から WEB 予約まで対応した、Next.js 製の静的サイト（一部 API あり）です。白×ミントグリーン基調の清潔感あるデザインにより、患者が直感的に情報を得られ、スマホからそのまま予約できる UI を実現しています。

---

## 技術スタック

| 技術 | バージョン | 用途 |
|------|-----------|------|
| Next.js | 14.2.x | フレームワーク（App Router / SSG + API Route） |
| React | 18.3.x | UI ライブラリ |
| TypeScript | 5.4.x | 型安全性 |
| Tailwind CSS | 3.4.x | ユーティリティファーストCSS |
| Framer Motion | 11.x | アニメーション |
| React Hook Form | 7.51.x | フォーム状態管理 |
| Zod | 3.22.x | バリデーション（サーバー・クライアント共通） |
| Resend | 3.2.x | メール送信（WEB予約通知） |
| Lucide React | 0.372.x | アイコン |
| Jest + Testing Library | 30.x / 16.x | テスト |

---

## セットアップ手順

### 前提条件

- Node.js 18.x 以上
- npm 9.x 以上

### 1. リポジトリのクローン

```bash
git clone https://github.com/YOUR_ACCOUNT/nakamura-dental-clinic.git
cd nakamura-dental-clinic
```

### 2. 依存パッケージのインストール

```bash
npm install
```

### 3. 環境変数の設定

`.env.example` をコピーして `.env.local` を作成し、各値を設定してください。

```bash
cp .env.example .env.local
```

| 変数名 | 説明 | 取得方法 |
|--------|------|---------|
| `RESEND_API_KEY` | Resend API キー | https://resend.com → API Keys |
| `CLINIC_EMAIL` | 予約通知の送信先メールアドレス | 医院のメールアドレスを記入 |
| `FROM_EMAIL` | メール送信元アドレス | Resend で認証済みドメインのアドレス |
| `NEXT_PUBLIC_SITE_URL` | サイトのURL | デプロイ後の Vercel URL または独自ドメイン |

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:3000 を開いて確認してください。

---

## 環境変数の詳細

### RESEND_API_KEY

Resend（https://resend.com）のアカウントを作成し、API Keys ページから発行します。
メールの送信には Resend のドメイン認証が必要です（独自ドメインを持っている場合）。
開発・テスト中は `onboarding@resend.dev` をFROM_EMAILに使用できます（テスト送信のみ対応）。

### CLINIC_EMAIL

患者からのWEB予約が送られてくる医院側のメールアドレスです。
Resend のダッシュボードで確認できるメールアドレスでも、独自のメールアドレスでも使用できます。

### FROM_EMAIL

送信者として表示されるアドレスです。Resend でドメイン認証を行ったドメインのアドレスを指定してください。

### NEXT_PUBLIC_SITE_URL

SEO（OGP）や sitemap.xml で使われるサイトURLです。デプロイ後に Vercel が発行する URL（例: `https://nakamura-dental-clinic.vercel.app`）または独自ドメインを設定してください。

---

## ページ構成

| パス | ページ名 | 種別 |
|------|---------|------|
| `/` | トップページ | SSG |
| `/services` | 診療メニュー一覧 | SSG |
| `/services/general` | 一般歯科 | SSG |
| `/services/pediatric` | 小児歯科 | SSG |
| `/services/orthodontics` | 矯正歯科 | SSG |
| `/services/whitening` | ホワイトニング | SSG |
| `/about` | 医院紹介 | SSG |
| `/equipment` | 設備紹介 | SSG |
| `/access` | 診療時間・アクセス | SSG |
| `/faq` | よくある質問 | SSG |
| `/reservation` | WEB予約フォーム | SSG |
| `/reservation/thanks` | 予約完了 | SSG |
| `/api/reservation` | 予約送信 API | API Route |

---

## ディレクトリ構成

```
.
├── public/
│   └── images/          # 画像ファイル（現在はプレースホルダー）
├── src/
│   ├── app/             # Next.js App Router ページ・レイアウト
│   │   ├── api/
│   │   │   └── reservation/route.ts  # WEB予約 API
│   │   └── (各ページ)/
│   ├── components/
│   │   ├── animation/   # Framer Motion ラッパーコンポーネント
│   │   ├── form/        # 予約フォーム関連コンポーネント
│   │   ├── layout/      # Header・Footer・MobileBar
│   │   ├── sections/    # ページセクション（Hero・Features等）
│   │   ├── seo/         # JSON-LD 構造化データ
│   │   └── ui/          # 汎用UIコンポーネント（Card・Button等）
│   ├── data/            # 医院コンテンツデータ（TypeScriptファイル）
│   │   ├── clinic.ts    # 医院基本情報・診療時間・院長プロフィール
│   │   ├── services.ts  # 診療科データ
│   │   ├── equipment.ts # 設備データ
│   │   ├── faq.ts       # FAQデータ
│   │   ├── features.ts  # 3つのこだわりデータ
│   │   └── navigation.ts# ナビゲーションリンク
│   ├── lib/
│   │   ├── email.ts     # Resend メール送信
│   │   ├── rateLimit.ts # レート制限
│   │   └── validation.ts# Zod バリデーションスキーマ
│   └── types/
│       └── index.ts     # 型定義
├── __tests__/           # テストファイル
├── .env.example         # 環境変数サンプル
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── jest.config.ts
```

---

## データの編集

医院情報やコンテンツは `src/data/` 配下の TypeScript ファイルで一元管理しています。
ファイルを編集すると、関連する全ページに自動反映されます。

| ファイル | 編集できる内容 |
|---------|--------------|
| `clinic.ts` | 医院名・住所・電話番号・診療時間・院長プロフィール |
| `services.ts` | 診療科目（説明文・料金・特徴） |
| `equipment.ts` | 設備（名前・説明・特徴） |
| `faq.ts` | FAQ（質問・回答の追加・編集） |
| `features.ts` | 3つのこだわり（タイトル・説明） |
| `navigation.ts` | ナビゲーションリンク |

---

## ビルド

```bash
npm run build
```

成功すると `.next/` ディレクトリにビルド成果物が生成されます。

本番サーバーの起動:

```bash
npm run start
```

---

## デプロイ手順（Vercel）

### 方法1: Vercel CLI

```bash
# Vercel CLI のインストール（未インストールの場合）
npm install -g vercel

# デプロイ（初回）
vercel

# 本番デプロイ
vercel --prod
```

### 方法2: GitHub 連携（推奨）

1. GitHub にリポジトリを作成し、コードを push する
2. https://vercel.com にサインインし「New Project」をクリック
3. GitHub リポジトリをインポートする
4. 「Environment Variables」セクションで `.env.example` に記載の全変数を設定する
5. 「Deploy」をクリック

mainブランチに push するたびに自動デプロイされます。

### 環境変数の設定（Vercel ダッシュボード）

Vercel ダッシュボード → プロジェクト → Settings → Environment Variables で以下を設定:

| 変数名 | 値 |
|--------|-----|
| `RESEND_API_KEY` | Resend で発行した API キー |
| `CLINIC_EMAIL` | 医院のメールアドレス |
| `FROM_EMAIL` | 送信元メールアドレス |
| `NEXT_PUBLIC_SITE_URL` | デプロイ後のURL（例: https://nakamura-dental.jp） |

---

## テスト実行方法

```bash
# 全テスト実行
npm test

# カバレッジレポート付きで実行
npm run test:coverage

# 特定ファイルのテスト
npx jest __tests__/components/ui/CTAButton.test.tsx
```

テスト結果のサマリー:
- テストスイート: 24 / 24 passed
- テストケース: 202 / 202 passed
- カバレッジ: Statements 85.05% / Lines 84.88%

---

## ライセンス

MIT License

Copyright (c) 2026 Machina / なかむら歯科クリニック
