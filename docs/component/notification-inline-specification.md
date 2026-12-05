# NotificationInline コンポーネント仕様書

## 目次

1. [概要](#概要)
2. [インポート](#インポート)
3. [基本的な使用方法](#基本的な使用方法)
4. [Props](#props)
   - [必須プロパティ](#必須プロパティ)
   - [オプションプロパティ](#オプションプロパティ)
   - [排他的プロパティグループ](#排他的プロパティグループ)
   - [継承プロパティ](#継承プロパティ)
5. [状態とスタイル](#状態とスタイル)
   - [サイズバリエーション](#サイズバリエーション)
   - [状態に応じたスタイル](#状態に応じたスタイル)
   - [バリアント（枠線）](#バリアント枠線)
   - [その他のスタイル仕様](#その他のスタイル仕様)
6. [使用例](#使用例)
   - [基本的な使用例](#基本的な使用例)
   - [バリエーション例1](#バリエーション例1)
   - [バリエーション例2](#バリエーション例2)
   - [バリエーション例3（枠線あり）](#バリエーション例3枠線あり)
   - [バリエーション例4（説明文あり）](#バリエーション例4説明文あり)
   - [バリエーション例5（説明文にリンクや改行を含む）](#バリエーション例5説明文にリンクや改行を含む)
7. [アクセシビリティ](#アクセシビリティ)
8. [技術的な詳細](#技術的な詳細)
9. [注意事項](#注意事項)
10. [スタイルのカスタマイズ](#スタイルのカスタマイズ)
11. [更新履歴](#更新履歴)

---

## 概要

NotificationInlineコンポーネントは、コンテンツフローの中で重要な情報を即座に伝えるための小型通知を表示するUIである。成功・警告・注意などのステータスを色とアイコンで表現し、必要に応じて閉じるボタンを添えてユーザーのアクションを促す。

通知は太字の見出し（`children`）と、その下に表示する補足の説明文（`description`）で構成できる。説明文は省略でき、省略した場合は見出しだけを表示する。

## インポート

```typescript
import { NotificationInline } from '@zenkigen-inc/component-ui';
```

## 基本的な使用方法

```typescript
import { useState } from 'react';
import { NotificationInline } from '@zenkigen-inc/component-ui';

const InlineNotice = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <NotificationInline
      state="success"
      showClose
      onClickClose={() => {
        // ユーザーの操作で通知を閉じたい場合に使用する
        setIsVisible(false);
      }}
    >
      プロフィールの更新が完了しました。
    </NotificationInline>
  );
};
```

## Props

### 必須プロパティ

現在の実装では必須プロパティは存在しない。

### オプションプロパティ

| プロパティ     | 型                                                                    | デフォルト値 | 説明                                                                                                               |
| -------------- | --------------------------------------------------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------ |
| `state`        | `'success' \| 'warning' \| 'information' \| 'attention' \| 'default'` | `'default'`  | 通知の意味を表すバリアント。値に応じて背景色とアイコンを切り替える。                                               |
| `size`         | `'small' \| 'medium'`                                                 | `'medium'`   | 通知の高さとパディングを決定する。                                                                                 |
| `variant`      | `'default' \| 'outline'`                                              | `'default'`  | 枠線の有無を切り替える。`outline` は `state` に応じた 1px の枠線を表示する。                                       |
| `children`     | `ReactNode`                                                           | `undefined`  | 通知の見出し。常に太字で表示する。テキストやインライン要素を指定できる。                                           |
| `description`  | `ReactNode`                                                           | `undefined`  | 見出しの下に表示する補足の説明文。`undefined` / `null` / 空文字 / boolean と、それらだけの配列のときは描画しない。 |
| `showClose`    | `boolean`                                                             | `false`      | 右端に閉じるボタンを表示するかどうか。                                                                             |
| `onClickClose` | `() => void`                                                          | `undefined`  | 閉じるボタンがクリックされたときのコールバック。`showClose` が `true` の場合に利用する。                           |

### 排他的プロパティグループ

#### パターンA: 閉じるボタンを表示しない

| プロパティ  | 型                     | デフォルト値 | 説明                         |
| ----------- | ---------------------- | ------------ | ---------------------------- |
| `showClose` | `false` \| `undefined` | `false`      | 閉じるボタンを非表示にする。 |

#### パターンB: 閉じるボタンを表示する

| プロパティ     | 型           | デフォルト値 | 説明                                               |
| -------------- | ------------ | ------------ | -------------------------------------------------- |
| `showClose`    | `true`       | -            | 閉じるボタンを表示する。                           |
| `onClickClose` | `() => void` | -            | 閉じるボタンを押下した際に実行されるコールバック。 |

### 継承プロパティ

追加のHTML属性は公開していない。`className` や `role` などは直接付与できないため、必要な場合はコンポーネントのラップ要素側で制御する。

## 状態とスタイル

### サイズバリエーション

| サイズ   | タイポグラフィ                                                     | パディング                    | 最小高さ           | 用途                                     |
| -------- | ------------------------------------------------------------------ | ----------------------------- | ------------------ | ---------------------------------------- |
| `small`  | 見出し `typography-body13bold` / 説明文 `typography-body12regular` | `calc(0.75rem - 1px)`（11px） | `min-h-12`（48px） | フィールドの中など高さを抑えたい場合。   |
| `medium` | 見出し `typography-body13bold` / 説明文 `typography-body12regular` | `calc(1rem - 1px)`（15px）    | `min-h-14`（56px） | デフォルト。行間をやや広く取りたい場合。 |

パディングは常時付与される 1px の枠線（`variant` 参照）と合わせて、コンテンツから外形までのオフセットが 12px / 16px になるよう設計されている。

1 行時の高さの基準は、`small` では閉じるボタン（24px）、`medium` ではアイコン（24px）。これらが表示されない構成（`showClose` なし・`state="default"`）でも高さが揃うよう、`small` に `min-h-12`（48px）、`medium` に `min-h-14`（56px）を適用しており、`showClose` / `state` の切り替えで 1 行時の高さは変わらない。

最小高さは見出し 1 行のときの高さを揃えるためのもので、`description` を指定すると高さは内容で決まる。見出し・説明文とも 1 行のとき、`small` は約 73px、`medium` は約 79px になり、`state` によらず同じ高さになる。

### 状態に応じたスタイル

- `success`: 背景 `bg-uiBackgroundSuccess`、アイコン `success-filled`、アイコン色 `fill-supportSuccess`。
- `warning`: 背景 `bg-uiBackgroundWarning`、アイコン `warning`、アイコン色 `fill-supportWarning`。
- `information`: 背景 `bg-uiBackgroundBlue`、アイコン `information-filled`、アイコン色 `fill-blue-blue50`。
- `attention`: 背景 `bg-uiBackgroundError`、アイコン `attention`、アイコン色 `fill-supportError`。
- `default`: 背景 `bg-uiBackgroundGray`。アイコンは表示しない。

### バリアント（枠線）

`variant` プロパティで枠線の有無を切り替える。背景色・アイコンは `variant` によらず共通で、`state` のみで決まる。

| `variant`   | 枠線                                             |
| ----------- | ------------------------------------------------ |
| `'default'` | `border-transparent`（枠線は視覚上表示されない） |
| `'outline'` | `state` に応じた 1px の枠線（下表参照）          |

`variant="outline"` の枠線色:

| `state`       | 枠線トークン            |
| ------------- | ----------------------- |
| `attention`   | `border-supportError`   |
| `warning`     | `border-supportWarning` |
| `information` | `border-supportInfo`    |
| `success`     | `border-supportSuccess` |
| `default`     | `border-uiBorder04`     |

枠線は両バリアントで常時 1px 付与（`default` は透明）されるため、**枠線の有無で外形寸法・テキスト位置は変わらない**。

### その他のスタイル仕様

- アイコンとメッセージは上揃え（`items-start`）のグループにまとめられ、メッセージが複数行になってもアイコンは 1 行目の中央に揃う（`small` はアイコンコンテナを 1 行分の高さ `h-5` にして中央配置）。さらにテキスト側へ下げ幅を付けて、1 行目の文字とアイコンの光学的な中心を合わせる（`small` は `pt-[1px]`、`medium` は 24px アイコンと 1 行分の高さ（約20px）の差 2px を足した `pt-[3px]`）。文字の実描画位置は行ボックスの中央より約 0.8px 上に来るため、その補正分の 1px を両サイズとも含む。アイコンの無い `state="default"` には下げ幅を付けず、テキストの中央位置が他 state と揃うようにしている。
- アイコンとメッセージの間隔は 4px（グループ内 `gap-1`）、メッセージと閉じるボタンの間隔は 12px（コンテナ `gap-1` + 閉じるボタンラッパーの `ml-2`）。
- 見出しと説明文はテキスト列（`flex min-w-0 flex-1 flex-col gap-2`）に縦に並べる。見出しと説明文の間隔は 8px（`gap-2`）。テキスト列は `flex-1` で横幅いっぱいに広がる。テキスト列は `description` の有無によらず常に描画する。
- 説明文は `typography-body12regular` で、色は全体の `text-text01` を引き継ぐ。説明文には下げ幅を付けない。
- 見出しと説明文には `break-words` を付け、URL のような切れ目の無い長い英数字が枠からはみ出さずに折り返すようにしている。`break-words` は flex の子の最小幅を縮めないため、グループとテキスト列にも `min-w-0` を付けている。
- `description` を指定したときは、縦位置について次の 2 点を加える。
  - `state="default"` にも見出しの下げ幅（`small` は `pt-[1px]`、`medium` は `pt-[3px]`）を付ける。1 行のときは縦中央揃えで文字が中央に来るが、`description` ありでは高さが最小高さを超えて縦中央揃えの余りが無くなり、位置がパディングと下げ幅で決まる。下げ幅が無いと `default` だけ高さが低くなり、見出しの位置も他の `state` とずれるため。
  - `small` ではアイコンとメッセージのグループに上下 2px（`py-[2px]`）を付ける。デザイン上、`small` はアイコンと文字の上下に 2px の余白を持つ。1 行のときは `min-h-12` と縦中央揃えが同じ役目をするため付けない（付けると 1 行時の高さが 48px を超える）。
- 1 行目の文字とアイコンを揃える光学補正の 1px をそのまま持つため、`description` ありの高さはデザインの数値（`small` 72px / `medium` 78px）より約 1px 高くなる。デザインの数値に合わせることより、1 行目の見た目が `description` の有無で変わらないことを優先している。
- アイコンコンテナと閉じるボタンラッパーには `shrink-0` を付与し、長文でも縮まない。閉じるボタンはコンテナの `items-center` により、`description` ありでも全体の上下中央に配置される。
- 全体は `rounded` と `text-text01` を適用し、見出し（`children`）と説明文（`description`）はそれぞれ段落タグ（`p`）で囲む。
- 閉じるボタンは `IconButton` の `variant="text"`, `size="small"` を利用し、表示時でもメッセージ領域の折り返しを阻害しないよう `flex` ラップで配置する。

## 使用例

### 基本的な使用例

```typescript
<NotificationInline state="information">
  メンテナンスは 16:00 から 30 分間を予定しています。
</NotificationInline>
```

### バリエーション例1

```typescript
<NotificationInline size="small" state="attention" showClose onClickClose={() => console.log('close')}>
  入力内容に不足があります。詳細を確認してください。
</NotificationInline>
```

### バリエーション例2

```typescript
<div className="flex flex-col gap-2">
  <NotificationInline state="success">保存が完了しました。</NotificationInline>
  <NotificationInline state="warning" showClose onClickClose={() => alert('dismiss')}>
    いくつかの項目に古い情報が含まれています。
  </NotificationInline>
</div>
```

### バリエーション例3（枠線あり）

```typescript
<NotificationInline state="attention" variant="outline">
  入力内容に不足があります。詳細を確認してください。
</NotificationInline>
```

### バリエーション例4（説明文あり）

```typescript
<NotificationInline state="attention" description="必須項目を入力してから、もう一度保存してください。">
  入力内容に不足があります
</NotificationInline>
```

### バリエーション例5（説明文にリンクや改行を含む）

```typescript
<NotificationInline
  state="warning"
  description={
    <>
      ・氏名は 50 文字以内で入力してください。
      <br />
      ・メールアドレスは半角英数字で入力してください。詳しくは<a href="/help">ヘルプ</a>を確認してください。
    </>
  }
>
  入力内容に誤りがあります
</NotificationInline>
```

## アクセシビリティ

- コンポーネント全体は `div` と `p`（見出し・説明文とも `p`）で構成され、読み上げ順は見出し→説明文→閉じるボタンの順になる。
- 閉じるボタンは `IconButton` を利用することで、`button` 要素にフォーカスリングとキーボード操作（Enter/Space）を提供する。
- 状態ごとの背景色・アイコン色は `@zenkigen-inc/component-theme` のトークンを使用しており、明度差を保てるカラーパレットに統一されている。
- 通知のテキストには簡潔な文章を用い、`children` や `description` 内でリンクやボタンを配置する場合はキーボードで到達できるようにする。

## 技術的な詳細

- `clsx` を用いて `state`・`size`・`variant` に応じたクラスを切り替える。
- 枠線は `variant` によらず常時 1px を付与し（`default` は `border-transparent`）、その分パディングを `calc` で 1px 差し引くことで、枠線の有無による外形寸法・テキスト位置の変化を防いでいる（`buttonColors` の `text` バリアント等と同じ寸法固定パターン）。
- `state` が `default` 以外のときのみ `Icon` コンポーネントを描画し、状態ごとに固定のアイコン名を割り当てる。
- 閉じるボタンは `showClose` が有効なときだけ`IconButton` を描画し、親から受け取ったコールバックで閉じる挙動を制御する。
- テキスト列は `flex-1` として余白を吸収し、長文でも折り返しで表示できる。
- `description` は `Children.toArray` で `null` / `undefined` / boolean を除き、配列を平らにしてから、空文字以外が 1 つでもあるときだけ描画する。`undefined` / `null` / 空文字 / boolean と、それらだけの配列（`[]`・`[false, false]`・`['']` など）では描画しない。`description={hasDetail && detail}` のように `false` が渡っても、空の説明文と余白が出ない。`0` は文字として表示する。
- テキスト列は `description` の有無によらず常に描画するため、`description` を出したり消したりしても見出しの要素は作り直されない（見出し内のリンクのフォーカスなどが保たれる）。

## 注意事項

- 重要な情報のみを表示し、軽微なメッセージやトーストで済む内容には使用しない。
- 複数の通知を並べる場合は新しいものを上に配置し、ユーザーが処理すべき順序を明確にする。
- エラーや警告では、問題点とともに次に取るべきアクションを文章中で案内する。
- 見出し（`children`）は常に太字で表示されるため、短く一文で簡潔にまとめる。理由や対処方法などの長い本文は `description` に書く。専門用語や不必要に不安を煽る表現は避ける。
- `description` は `p` 要素で囲むため、`<ul>` や `<div>` などのブロック要素は入れられない。改行したい場合は `<br />` を使う。
- `children` を空にして `description` だけを表示する使い方は想定していない。
- 空のフラグメント（`<></>`）を `description` に渡すと、要素 1 つとして数えるため、中身の無い説明文の行と見出しとの間隔が出る。説明文が無いときは、フラグメントではなく `undefined` / `null` / `false` を渡す。
- 閉じる操作が必要なケースに限定して `showClose` を使用し、乱用して操作負荷を高めないようにする。

## スタイルのカスタマイズ

- カラーパレットは `@zenkigen-inc/component-config` の Tailwind トークン `bg-uiBackground*` や `fill-support*` に依存する。テーマ全体で色を調整する場合は `component-config` のトークンを更新する。
- 直接 `className` を上書きするAPIは用意されていないため、ラップ要素で余白を調整するか、必要があればテーマトークンを変更する。

## 更新履歴

| 日付                 | 内容                                                                                                                                                                  | 担当者 |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| 2025-12-03 09:04 JST | 初版を作成した。                                                                                                                                                      | -      |
| 2026-07-10 15:11 JST | `variant`（`'default' \| 'outline'`）を追加。枠線ありバリエーションに対応した。                                                                                       | -      |
| 2026-07-10 15:43 JST | パディングを 12px / 16px 相当に変更し、メッセージと閉じるボタンの間隔を 12px に拡大。`medium` に `min-h-14` を追加し `state="default"` でも高さが揃うようにした。     | -      |
| 2026-07-10 15:58 JST | メッセージが複数行のとき、アイコンが上下中央に浮かず 1 行目に揃うようレイアウトを修正した。                                                                           | -      |
| 2026-07-21 13:50 JST | `small` に `min-h-12` を追加し、`showClose` の有無で 1 行時の高さ（48px）が変わらないようにした。                                                                     | -      |
| 2026-12-01 14:36 JST | 【見た目の変更】メッセージ（`children`）を見出しとして常に太字（`typography-body13bold`）で表示するようにした。`description` を指定しない既存の使い方でも太字になる。 | -      |
| 2026-12-01 14:36 JST | 見出しの下に補足の説明文を表示する `description` を追加した。切れ目の無い長い英数字が枠からはみ出さないよう、折り返しの指定を追加した。                               | -      |
