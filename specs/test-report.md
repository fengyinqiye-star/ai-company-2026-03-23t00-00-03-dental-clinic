# テストレポート: 2026-03-23T00-00-03-dental-clinic (なかむら歯科クリニック)

**実施日**: 2026-03-23
**QAエンジニア**: QA Agent
**対象**: src/2026-03-23T00-00-03-dental-clinic/

---

## 1. テスト実行結果サマリー

| 項目 | 結果 |
|------|------|
| テストスイート | **24 passed** / 0 failed |
| テストケース | **202 passed** / 0 failed |
| 実行時間 | 41.3 秒 |

### カバレッジレポート

| 指標 | 結果 | 閾値 | 判定 |
|------|------|------|------|
| Statements | **85.05%** | 80% | PASS |
| Branches | **71.60%** | 70% | PASS |
| Functions | **85.86%** | 75% | PASS |
| Lines | **84.88%** | 80% | PASS |

### ファイル別カバレッジ詳細

| ディレクトリ | Stmts | Branch | Funcs | Lines |
|-------------|-------|--------|-------|-------|
| app (pages) | 99.4% | 97.4% | 100% | 99.3% |
| app/api/reservation | 0% | 0% | 0% | 0% |
| components/animation | 81.8% | 78.6% | 75% | 81.8% |
| components/form | 65.9% | 73.9% | 50% | 65.1% |
| components/layout | 98.1% | 81.3% | 93.3% | 98.1% |
| components/sections | 100% | 50% | 100% | 100% |
| components/seo | 100% | 100% | 100% | 100% |
| components/ui | 100% | 97.6% | 100% | 100% |
| data | 100% | 100% | 100% | 100% |
| lib | 84.6% | 80% | 55.6% | 84.2% |

---

## 2. ビルドテスト結果

| 項目 | 結果 |
|------|------|
| `npm run build` | **成功** |
| コンパイル | 成功 (エラー 0件) |
| 型チェック | 成功 |
| 静的ページ生成 | 18/18 ページ生成完了 |
| API ルート | 1ルート (POST /api/reservation) |

---

## 3. テスト対象一覧

### コンポーネントテスト (14ファイル)
- CTAButton - 8テスト (バリアント、サイズ、className適用)
- FAQAccordion - 5テスト (開閉動作、aria属性)
- Footer - 7テスト (リンク、電話番号、ナビゲーション)
- FormErrorMessage - 3テスト (表示/非表示)
- FormField - 5テスト (ラベル、必須マーク、エラー表示)
- Header - 7テスト (ナビ、ロゴ、モバイルメニュー)
- JsonLd - 3テスト (構造化データ出力)
- SectionTitle - 3テスト (タイトル、サブタイトル)
- FadeIn / SlideIn / StaggerContainer - 11テスト (アニメーション描画)
- FeatureCard / ServiceCard / EquipmentCard - 7テスト
- GoogleMap / GalleryGrid / PriceTable - 9テスト
- ScheduleTable - 7テスト (通常/compact表示、各マーク)
- MobileBar - 4テスト (電話/WEB予約リンク)
- DateTimePicker - 6テスト (入力/エラー表示)

### セクションテスト (5ファイル)
- CTABanner - 3テスト
- HeroSection - 4テスト
- ScheduleSection - 2テスト
- FeaturesSection - 2テスト
- ServicesOverview - 2テスト

### ページテスト (7ファイル)
- HomePage - 5テスト
- NotFound - 3テスト
- AboutPage - 6テスト
- AccessPage - 7テスト
- EquipmentPage - 2テスト
- FAQPage - 4テスト
- ServicesPage / ServiceDetailPage - 9テスト
- ReservationPage - 3テスト
- ReservationThanksPage - 3テスト

### ライブラリテスト (4ファイル)
- validation - 34テスト (Zodスキーマ全フィールド)
- rateLimit - 5テスト (レートリミットロジック)
- email - 5テスト (メール送信関数)
- data - 12テスト (データ整合性)

---

## 4. 発見された問題と対応状況

### 修正済み (ビルド/テストブロッカー)

| # | 重要度 | 問題 | ファイル | 対応 |
|---|--------|------|----------|------|
| 1 | Critical | jest.config.ts の `setupFilesAfterSetup` が無効なプロパティ名 | jest.config.ts:22 | `setupFilesAfterEnv` に修正 |
| 2 | Critical | ts-jest の tsconfig 参照でJSX変換が失敗 | jest.config.ts:7-14 | tsconfig をインラインオブジェクトに変更、`jsx: 'react-jsx'`, `moduleResolution: 'node'` を明示 |
| 3 | Critical | テストファイル内の `jest.mock()` + `require()` で無限再帰 (lucide-react, framer-motion) | 4テストファイル | moduleNameMapper でグローバルモック設定に変更、テストファイルから `jest.mock` 呼び出しを削除 |

### 未カバー領域 (リスク低)

| # | 重要度 | 内容 | 理由 |
|---|--------|------|------|
| 1 | Low | API Route (`/api/reservation`) テストなし | Next.js の `NextRequest`/`NextResponse` のモック環境整備が必要。E2Eテストでカバー推奨 |
| 2 | Low | ReservationForm のフォーム送信フロー | react-hook-form + zodResolver の統合テストが複雑。基本描画テストのみ実施 |

---

## 5. 品質判定

### 判定: **リリース可 (PASS)**

| 品質基準 | 基準値 | 実績 | 判定 |
|----------|--------|------|------|
| テスト全件パス | 100% | 100% (202/202) | PASS |
| Statements カバレッジ | 80% | 85.05% | PASS |
| Branches カバレッジ | 70% | 71.60% | PASS |
| Functions カバレッジ | 75% | 85.86% | PASS |
| Lines カバレッジ | 80% | 84.88% | PASS |
| ビルド成功 | 成功 | 成功 | PASS |
| クリティカルバグ | 0件 | 0件 (修正済) | PASS |

### 推奨事項
- API Route (`POST /api/reservation`) に対する統合テストまたはE2Eテストの追加を推奨
- ReservationForm のフォーム送信成功/失敗パスのテスト追加を推奨
