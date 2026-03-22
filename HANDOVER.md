# 引き渡しガイド

## このドキュメントについて

本ドキュメントは、納品後にお客様ご自身でサイトを管理・運用するためのガイドです。GitHubリポジトリはお客様のアカウントに移管済みです。

---

## お客様が管理するもの

### 1. GitHubリポジトリ

- URL: （移管後のリポジトリURLをこちらに記載）
- ソースコードの全権限はお客様にあります
- main ブランチへの push で Vercel に自動デプロイされます

### 2. Vercel（ホスティング）

- ダッシュボード: https://vercel.com/dashboard
- GitHub と連携済みのため、main ブランチに push すると 30 秒〜1分でサイトに自動反映されます
- 環境変数の変更: Settings > Environment Variables

### 3. Resend（メール送信）

- ダッシュボード: https://resend.com
- WEB 予約フォームの送信に使用しています
- API キーの管理: Settings > API Keys

---

## サイトコンテンツの編集方法

### 医院基本情報の変更（住所・電話番号・診療時間）

`src/data/clinic.ts` を編集すると、ヘッダー・フッター・アクセスページなど全ページに一括反映されます。

```
src/data/clinic.ts で変更できる内容:
- clinicInfo: 医院名・住所・電話番号・最寄り駅・Instagram URL
- clinicSchedule: 診療時間（曜日ごとの午前・午後の設定）
- directorProfile: 院長名・資格・経歴・挨拶文
```

編集後、main ブランチに push するだけで自動的にサイトに反映されます。

### 診療科目の内容変更

`src/data/services.ts` を編集します。各診療科の説明文・特徴・料金を変更できます。

### FAQ の追加・編集

`src/data/faq.ts` を編集します。質問と回答のペアを追加・削除・変更できます。

### 設備情報の更新

`src/data/equipment.ts` を編集します。新しい設備の追加や説明文の変更ができます。

### 3つのこだわりの変更

`src/data/features.ts` を編集します。

---

## 画像の差し替え

現在は開発用のプレースホルダー画像が使用されています。実際の写真に差し替えてください。

画像は `public/images/` 配下に同じファイル名で上書き保存することで差し替えられます。

| パス | 用途 | 推奨サイズ |
|------|------|---------|
| `public/images/about/director.jpg` | 院長写真 | 400x400px 以上（正方形） |
| `public/images/about/staff.jpg` | スタッフ集合写真 | 800x600px 以上 |
| `public/images/about/reception.jpg` | 受付写真 | 800x600px 以上 |
| `public/images/about/waiting-room.jpg` | 待合室写真 | 800x600px 以上 |
| `public/images/about/treatment-room.jpg` | 診療室写真 | 800x600px 以上 |
| `public/images/services/general.jpg` | 一般歯科イメージ | 800x600px 以上 |
| `public/images/services/pediatric.jpg` | 小児歯科イメージ | 800x600px 以上 |
| `public/images/services/orthodontics.jpg` | 矯正歯科イメージ | 800x600px 以上 |
| `public/images/services/whitening.jpg` | ホワイトニングイメージ | 800x600px 以上 |
| `public/images/equipment/*.jpg` | 設備写真 | 800x600px 以上 |
| `public/og-image.jpg` | SNSシェア時のサムネイル | 1200x630px（必須） |
| `public/favicon.ico` | ブラウザタブのアイコン | 32x32px または 64x64px |

---

## 環境変数（Vercelダッシュボードで管理）

Vercel ダッシュボード → プロジェクト → Settings → Environment Variables で管理します。

| 変数名 | 用途 | 設定場所 |
|--------|------|---------|
| `RESEND_API_KEY` | WEB予約メール送信用 API キー | Vercel 環境変数 |
| `CLINIC_EMAIL` | 予約通知の受信先メール | Vercel 環境変数 |
| `FROM_EMAIL` | 送信者として表示されるアドレス | Vercel 環境変数 |
| `NEXT_PUBLIC_SITE_URL` | サイトの公開URL（SEO用） | Vercel 環境変数 |

---

## WEB予約の仕組み

1. 患者がフォームに入力して送信
2. サーバーでバリデーション後、Resend API でメール送信
3. 医院宛に予約通知メール（`CLINIC_EMAIL` 宛）
4. 患者がメールアドレスを入力した場合、自動返信メールも送信
5. 医院側で確認後、患者に電話またはメールで予約確定の連絡

---

## Resend の初期設定（メール送信が動かない場合）

### 1. Resend アカウント作成

https://resend.com にアクセスしてアカウントを作成します。

### 2. ドメイン認証（独自ドメインを使用する場合）

1. Resend ダッシュボード → Domains → Add Domain
2. ドメイン名を入力し、表示される DNS レコードをドメインレジストラに設定
3. 認証完了後、`FROM_EMAIL` に `noreply@your-domain.jp` 等を設定

### 3. API キーの取得

1. Resend ダッシュボード → API Keys → Create API Key
2. 発行されたキーを Vercel の `RESEND_API_KEY` に設定

---

## 独自ドメインの設定方法（Vercel）

お名前.com や Google Domains 等でドメインを取得済みの場合:

1. Vercel ダッシュボード → プロジェクト → Settings → Domains
2. 「Add Domain」で独自ドメインを追加
3. Vercel が表示する DNS レコードをドメインレジストラに設定:

| タイプ | ホスト名 | 値 |
|--------|---------|-----|
| CNAME | www | cname.vercel-dns.com |
| A | @ | 76.76.21.21 |

4. DNS の反映には最大 48 時間かかる場合があります
5. SSL 証明書は Let's Encrypt によって自動発行・自動更新されます
6. ドメイン設定後、`NEXT_PUBLIC_SITE_URL` を独自ドメインの URL に更新してください

---

## サイトの更新方法

### テキスト・データの変更

1. GitHub リポジトリの該当ファイルを編集（`src/data/` 配下）
2. main ブランチにコミット・push
3. 30 秒〜1 分で自動的にサイトに反映

### 画像の差し替え

1. `public/images/` 配下の対応するパスに新しい画像を同じファイル名で配置
2. main ブランチにコミット・push

### 大きな機能追加・デザイン変更

新しい開発案件としてご依頼ください。

---

## トラブルシューティング

### サイトが表示されない

1. https://vercel.com/dashboard でデプロイ状態を確認
2. 最新のデプロイが「Ready」になっているか確認
3. エラーがある場合はデプロイログを確認

### ビルドエラーが出る

1. Vercel のデプロイログでエラーメッセージを確認
2. 直近の変更を revert して再デプロイ
3. ローカルで `npm run build` を実行してエラーを再現・確認

### WEB予約のメールが届かない

1. Vercel の環境変数 `RESEND_API_KEY` が正しく設定されているか確認
2. `CLINIC_EMAIL` に届いているか迷惑メールフォルダも確認
3. Resend ダッシュボードの Emails タブで送信ログを確認

### 予約フォームが 500 エラーになる

`RESEND_API_KEY` が未設定または無効である可能性があります。Vercel 環境変数を確認してください。

---

## よくある質問

**Q: テキストを少し変えたいだけの場合、開発環境は必要ですか？**
A: GitHub の Web UI（github.com）から直接ファイルを編集できます。`src/data/` 配下のファイルをブラウザ上で編集・コミットするだけで、Vercel が自動デプロイします。

**Q: 診療科目を追加したい場合は？**
A: `src/data/services.ts` に新しい診療科のデータを追加し、`src/app/services/[slug]/page.tsx` の `generateStaticParams` が自動的に新しいページを生成します。

**Q: Instagram の URL を変更したい場合は？**
A: `src/data/clinic.ts` の `clinicInfo.instagram` の値を変更してください。

**Q: Googleマップの表示場所を変更したい場合は？**
A: `src/components/ui/GoogleMap.tsx` の `src` プロパティに設定されている Google マップ埋め込み URL を変更してください。Googleマップで医院を検索 → 共有 → 地図を埋め込む → HTML をコピー して `src` の値を取得できます。

---

## サポート

納品後 30 日間は重大な不具合対応を無償で承ります。

それ以降の修正・機能追加は別途お見積もりとなります。

お問い合わせ: https://ai-company.dev
