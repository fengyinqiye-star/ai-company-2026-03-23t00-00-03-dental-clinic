# コードレビューレポート

- 案件: なかむら歯科クリニック ホームページ
- 案件ID: 2026-03-23T00-00-03-dental-clinic
- レビュー日: 2026-03-23
- レビュアー: code-reviewer エージェント
- 技術スタック: Next.js 14 (App Router) / TypeScript / Tailwind CSS / Framer Motion / Resend / Zod

---

## レビュー結果サマリー

| 分類 | 件数 |
|------|------|
| Critical（必須修正） | 0件（修正済み） |
| Warning（推奨修正） | 3件 |
| Suggestion（改善提案） | 6件 |

**判定: リリース可**

Critical は本レビュー中に修正済み。Warning 3件は運用上の注意事項であり、条件付きリリース可とする。

---

## Critical（必須修正）-- 修正済み

### C-1: RESEND_API_KEY 未設定時のエラーハンドリング欠如 [修正済み]

- 対象: `src/lib/email.ts` 5-7行目
- 内容: `process.env.RESEND_API_KEY` が未設定の場合、`undefined` が Resend コンストラクタに渡される。これにより予期しないランタイムエラーや、APIキーなしでリクエストが送信され不明瞭なエラーが返る。
- 影響: 本番環境で環境変数の設定漏れがあった場合、ユーザーに適切なエラーメッセージが返らない。
- 修正内容: APIキーが未設定の場合に明示的な `Error` をスローするガード処理を追加。

```typescript
// 修正後
function getResend() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY environment variable is not set');
  }
  return new Resend(apiKey);
}
```

### C-2: preferredDate1 の日付フォーマットバリデーション不足 [修正済み]

- 対象: `src/lib/validation.ts` 26-28行目
- 内容: `preferredDate1` が `min(1)` のみで、任意の文字列（例: `"aaaa"`, `"<script>alert(1)</script>"`）がバリデーションを通過する。この値がメール本文にそのまま埋め込まれるため、メールインジェクションのリスクがある。
- 修正内容: 日付フォーマット(`YYYY-MM-DD`)の正規表現チェックと、有効な日付であることの `refine` チェックを追加。

```typescript
// 修正後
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
```

---

## Warning（推奨修正）

### W-1: インメモリレート制限はサーバーレス環境で機能しない

- 対象: `src/lib/rateLimit.ts`
- 内容: `rateLimitMap` はモジュールスコープの `Map` オブジェクトで管理されている。Vercel のサーバーレス環境では、各リクエストが異なるインスタンスで処理される可能性があるため、レート制限が期待通りに機能しない。
- リスク: ボットによる大量の予約リクエスト送信を防げない。
- 修正案: Vercel KV（Redis）や Upstash Redis を使用したレート制限への移行を推奨。短期的にはハニーポットによるボット対策が既に実装されているため、リリースブロッカーではない。

### W-2: ハニーポットチェックがバリデーション前に行われている

- 対象: `src/app/api/reservation/route.ts` 27-33行目
- 内容: ハニーポットフィールドに値がある場合、Zodバリデーション前にリクエストを成功として返している。これにより、Zodスキーマの `honeypot: z.string().max(0).optional()` によるバリデーションが効かず、ハニーポットの二重チェックが無効化されている。
- リスク: 直接的なセキュリティリスクは低い（ボット検出が目的であり成功レスポンスを返すのは意図的）。ただし、ハニーポットに値がある場合でもバリデーションを通してからサイレント処理する方が防御層として堅牢。
- 修正案:

```typescript
// バリデーション後にハニーポットチェック
const result = reservationSchema.safeParse(body);
if (!result.success) { /* 400 エラー */ }
if (body.honeypot) {
  return NextResponse.json({ success: true, message: '...' });
}
```

### W-3: `request.json()` のパースエラーハンドリングが外側の catch に依存

- 対象: `src/app/api/reservation/route.ts` 24行目
- 内容: `await request.json()` は不正な JSON ボディの場合に例外をスローする。現在は外側の `try-catch` で捕捉されているが、500 エラーとして返されるため、クライアントにとって不明瞭。
- 修正案: `request.json()` を個別に try-catch し、400 Bad Request を返す。

```typescript
let body;
try {
  body = await request.json();
} catch {
  return NextResponse.json(
    { success: false, message: 'リクエストの形式が正しくありません。' },
    { status: 400 }
  );
}
```

---

## Suggestion（改善提案）

### S-1: Header コンポーネントの Server Component 化を検討

- 対象: `src/components/layout/Header.tsx`
- 内容: Header は `'use client'` だが、スクロール検知とモバイルメニュー開閉のために Client Component になっている。ナビゲーション部分を Server Component として分離し、スクロール検知のみを Client Component として切り出すと、初回読み込みの JS バンドルサイズを削減できる。
- 優先度: 低。現状でも大きなパフォーマンス問題にはならない。

### S-2: ServicesOverview / FeaturesSection の不要な `'use client'`

- 対象: `src/components/sections/ServicesOverview.tsx`, `src/components/sections/FeaturesSection.tsx`
- 内容: これらのコンポーネントは `'use client'` が宣言されているが、内部で使用する `StaggerContainer` や `ServiceCard` が既に Client Component である。親コンポーネント自体がクライアントステートを持たないのであれば、`'use client'` を外しても子コンポーネントは Client Component として動作する。
- 備考: Next.js の仕様上、Server Component 内で Client Component をインポートして使用することは可能。

### S-3: 電話番号バリデーション正規表現の強化

- 対象: `src/lib/validation.ts` 17行目
- 内容: 現在の正規表現 `/^[\d-]{10,13}$/` は `"----------"` (ハイフンのみ10文字) や `"123---------"` なども通過する。
- 修正案: より厳密な正規表現に変更。

```typescript
.regex(/^0\d{1,4}-?\d{1,4}-?\d{3,4}$/, '電話番号の形式が正しくありません')
```

### S-4: JsonLd コンポーネントの dangerouslySetInnerHTML

- 対象: `src/components/seo/JsonLd.tsx`
- 内容: `dangerouslySetInnerHTML` を使用しているが、`data` は型定義されたオブジェクトからの `JSON.stringify` であり、ユーザー入力が含まれないため XSS リスクは低い。ただし、将来的にユーザー入力を含む構造化データ（レビュー等）を追加する場合は注意が必要。
- 推奨: コメントで「ユーザー入力を含むデータを渡さないこと」の注記を追加。

### S-5: `services/[slug]/page.tsx` の params 型が Next.js 14 の最新仕様と異なる

- 対象: `src/app/services/[slug]/page.tsx` 14-16行目
- 内容: Next.js 14 の最新版では `params` が Promise として返される可能性がある。現状の同期アクセスは動作するが、将来の Next.js バージョンアップ時に警告が出る可能性がある。
- 修正案: Next.js のマイグレーションガイドに従い、`params` を `Promise<{ slug: string }>` として扱うか、`generateStaticParams` で静的生成を利用しているため当面は問題なし。

### S-6: テストカバレッジの確認

- 対象: `__tests__/` ディレクトリ全体
- 内容: テストファイルは網羅的に用意されている（バリデーション、レート制限、コンポーネント、ページ）。API Route (`/api/reservation`) の統合テストが見当たらないが、バリデーションとメール送信が個別にテストされているため、最低限のカバレッジは確保されている。
- 推奨: API Route のリクエスト・レスポンスを含む統合テストを追加することで、ハニーポットやレート制限のエンドツーエンド動作を検証可能。

---

## セキュリティチェック結果

| チェック項目 | 結果 | 備考 |
|---|---|---|
| API バリデーション (Zod) | OK | 全フィールドにバリデーションあり |
| XSS 対策 | OK | React の自動エスケープ、ユーザー入力の直接 HTML 挿入なし |
| ハニーポット | OK | 実装済み、`aria-hidden` + `tabIndex={-1}` |
| レート制限 | 条件付きOK | インメモリ実装（サーバーレス環境での制約あり） |
| 環境変数の管理 | OK | `.env.local.example` あり、`.gitignore` に `.env*.local` |
| シークレットのハードコード | OK | なし。全て `process.env` 経由 |
| CSRF 対策 | OK | API Route は POST のみ、同一オリジンの fetch |
| メールインジェクション | 修正済み | 日付フォーマットバリデーション追加 |

---

## パフォーマンスチェック結果

| チェック項目 | 結果 | 備考 |
|---|---|---|
| Server Component 優先 | 良好 | ページコンポーネントは Server Component、アニメーション部分のみ Client |
| 画像最適化 | 該当なし | 実画像未使用（プレースホルダーSVG） |
| フォント最適化 | OK | `next/font/google` + `display: 'swap'` |
| バンドルサイズ | 良好 | lucide-react は tree-shaking 対応 |
| `prefers-reduced-motion` | OK | 全アニメーションコンポーネントで対応 |

---

## アクセシビリティチェック結果

| チェック項目 | 結果 | 備考 |
|---|---|---|
| `lang="ja"` | OK | `layout.tsx` で設定 |
| フォームラベル | OK | 全フィールドに `<label htmlFor>` |
| エラーメッセージ | OK | `role="alert"` + `aria-live="polite"` |
| ハニーポット | OK | `aria-hidden="true"` + `tabIndex={-1}` |
| モバイルメニュー | OK | `aria-label` 設定、`body overflow` 制御 |
| FAQ アコーディオン | OK | `aria-expanded` 使用 |
| 画像 alt | OK | 全プレースホルダーに `sr-only` テキスト |
| キーボード操作 | 良好 | ネイティブ要素ベース、`tabIndex` 適切 |
| CTAボタン min-height | OK | 44px 以上確保（タッチターゲット） |

---

## SEO チェック結果

| チェック項目 | 結果 | 備考 |
|---|---|---|
| メタデータ | OK | 全ページに title + description |
| OGP | OK | type, locale, siteName, images |
| 構造化データ (Dentist) | OK | Schema.org Dentist |
| 構造化データ (FAQ) | OK | FAQPage |
| sitemap.xml | OK | 全ページ掲載、priority 設定 |
| robots.txt | OK | `/api/` を disallow |
| canonical URL | OK | `metadataBase` で設定 |

---

## コード品質チェック結果

| チェック項目 | 結果 | 備考 |
|---|---|---|
| TypeScript 型定義 | 優秀 | 全データに型定義、Zod 推論型を活用 |
| コンポーネント分割 | 優秀 | atoms/molecules/organisms 相当の適切な分割 |
| 命名規則 | 一貫 | PascalCase (コンポーネント)、camelCase (変数) |
| DRY 原則 | 良好 | SectionTitle, CTAButton 等の共通化 |
| データ分離 | 優秀 | `src/data/` にコンテンツデータを集約 |
| エラーハンドリング | 良好 | API Route で二重 try-catch |

---

## 総合評価

全体として高品質なコードベースである。セキュリティ、アクセシビリティ、SEO の各観点で基本的なベストプラクティスが遵守されている。特に以下の点が優れている:

- Zod によるサーバーサイド・クライアントサイド双方のバリデーション
- `prefers-reduced-motion` への全面対応
- コンテンツデータと UI の明確な分離
- 適切な Server Component / Client Component の使い分け
- 充実したテストスイート

Critical 2件は本レビュー中に修正済み。Warning 3件は運用段階で対応を推奨するが、リリースブロッカーではない。

**最終判定: リリース可**
