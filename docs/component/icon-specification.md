# Icon コンポーネント仕様書

## 目次

1. [概要](#概要)
2. [インポート](#インポート)
3. [基本的な使用方法](#基本的な使用方法)
4. [Props](#props)
   - [必須プロパティ](#必須プロパティ)
   - [オプションプロパティ](#オプションプロパティ)
5. [状態とスタイル](#状態とスタイル)
   - [サイズバリエーション](#サイズバリエーション)
   - [カラーバリエーション](#カラーバリエーション)
   - [状態に応じたスタイル](#状態に応じたスタイル)
6. [使用例](#使用例)
   - [基本的な使用例](#基本的な使用例)
   - [サイズ指定](#サイズ指定)
   - [カラー指定](#カラー指定)
   - [無効状態](#無効状態)
   - [カスタムスタイル](#カスタムスタイル)
7. [アクセシビリティ](#アクセシビリティ)
8. [技術的な詳細](#技術的な詳細)
9. [注意事項](#注意事項)
10. [スタイルのカスタマイズ](#スタイルのカスタマイズ)
11. [更新履歴](#更新履歴)

## 概要

Iconコンポーネントは、SVGアイコンを表示するための汎用的なUIコンポーネントです。`@zenkigen-inc/component-icons`パッケージで定義された豊富なアイコンセットから選択でき、複数のサイズとカラーバリエーションを提供します。

## インポート

```typescript
import { Icon } from '@zenkigen-inc/component-ui';
import type { IconName } from '@zenkigen-inc/component-icons';
```

## 基本的な使用方法

```typescript
import { Icon } from '@zenkigen-inc/component-ui';

const MyComponent = () => {
  return (
    <>
      {/* 基本的な使用 */}
      <Icon name="add" size="medium" color="icon01" />

      {/* アクセントカラーを使用 */}
      <Icon
        name="calendar-today"
        size="medium"
        color="icon01"
        accentColor="interactive01"
      />
    </>
  );
};
```

## Props

### 必須プロパティ

| プロパティ | 型         | 説明                                                          |
| ---------- | ---------- | ------------------------------------------------------------- |
| `name`     | `IconName` | 表示するアイコンの名前（`@zenkigen-inc/component-icons`から） |

### オプションプロパティ

| プロパティ    | 型                                                         | デフォルト値 | 説明                                                       |
| ------------- | ---------------------------------------------------------- | ------------ | ---------------------------------------------------------- |
| `size`        | `'x-small' \| 'small' \| 'medium' \| 'large' \| 'x-large'` | `'medium'`   | アイコンのサイズ                                           |
| `color`       | `'icon01' \| 'icon02' \| 'icon03' \| 'iconOnColor'`        | `undefined`  | アイコンの基本色                                           |
| `accentColor` | `ColorToken`                                               | `undefined`  | アイコン内の特定要素（`.accentColor`）に適用する色トークン |
| `isDisabled`  | `boolean`                                                  | `false`      | 無効状態かどうか                                           |
| `className`   | `string`                                                   | `undefined`  | 追加のCSSクラス名                                          |

#### `ColorToken` について

`accentColor` で指定可能な `ColorToken` は、以下のカテゴリのトークンを含みます：

- **Zenkigenデザイントークン**: `text*`, `link*`, `background*`, `border*`, `icon*`, `interactive*`, `field*`, `focus*`, `hover*`, `active*`, `selected*`, `disabled*`, `support*`
- **ベースカラー**: `blue-blue100`, `gray-gray100`, `red-red100`, `yellow-yellow100`, `green-green100`, `purple-purple100`, `blueGreen-blueGreen100`, `black`, `white`
- **Tailwind標準色**: `slate-50`, `gray-100`, `red-500` など（50〜950の範囲）

## 状態とスタイル

### サイズバリエーション

#### x-small

- サイズ: `w-3 h-3` (12px × 12px)
- 用途: 非常に小さいUI要素内でのアイコン表示

#### small

- サイズ: `w-4 h-4` (16px × 16px)
- 用途: コンパクトなボタンやリスト項目でのアイコン表示

#### medium（デフォルト）

- サイズ: `w-6 h-6` (24px × 24px)
- 用途: 標準的なボタンやUI要素でのアイコン表示

#### large

- サイズ: `w-8 h-8` (32px × 32px)
- 用途: 強調したいアイコンや大きなボタン内での表示

#### x-large

- サイズ: `w-10 h-10` (40px × 40px)
- 用途: 特に目立たせたいアイコンやヒーロー要素での表示

#### サイズ別 stroke-width 補正（stroke 系アイコン）

lucide 由来の stroke（線画）系アイコンは viewBox 24 基準で一様スケールされるため、Icon がサイズごとに stroke-width を上書きして実効線幅を補正します（fill 系アイコンには影響しません）。

| size    | 表示サイズ | stroke-width | 実効線幅  |
| ------- | ---------- | ------------ | --------- |
| x-small | 12px       | 2.5          | 約 1.25px |
| small   | 16px       | 2.35         | 約 1.57px |
| medium  | 24px       | 2（既定）    | 2px       |
| large   | 32px       | 1.65         | 2.2px     |
| x-large | 40px       | 1.4          | 約 2.33px |

**利用ガイド**: x-small（12px）ではディテールの多いアイコンは線が潰れやすいため、シンプルな形状のアイコンを選んでください。

### カラーバリエーション

#### icon01

- 用途: 基本的なアイコンカラー（最も濃い色）
- 適用クラス: `iconColors.icon01`

#### icon02

- 用途: セカンダリなアイコンカラー（中間の濃さ）
- 適用クラス: `iconColors.icon02`

#### icon03

- 用途: ターシャリなアイコンカラー（最も薄い色）
- 適用クラス: `iconColors.icon03`

#### iconOnColor

- 用途: 色付き背景上でのアイコン表示（通常は白色）
- 適用クラス: `iconColors.iconOnColor`

#### accentColor（アクセントカラー）

- 用途: アイコン内の特定要素に異なる色を適用（SVG内の`.accentColor`クラスを持つ要素が対象）
- 適用方法: `fill-${accentColor}`クラスとして動的に生成
- 利用可能な値: `ColorToken`型（デザイントークン、ベースカラー、Tailwind標準色）
- 対応アイコン（9 件）: `ai-agent`, `calendar-attention`, `calendar-check`, `calendar-minus`, `calendar-today`, `mic`, `signal-low`, `signal-off`（以上 fill 系）, `volume-off`（stroke 系）
- 例:
  - `accentColor="interactive01"` → インタラクティブなアクセント（`calendar-today` など）
  - `accentColor="supportError"` → エラー状態のアクセント（`calendar-attention`, `volume-off` など）
  - `accentColor="supportSuccess"` → 成功状態のアクセント（`calendar-check`, `mic` など）
  - `accentColor="blue-blue100"` → 青色のアクセント
- 注意: `isDisabled={true}` の場合、アクセントカラーは適用されません

### 状態に応じたスタイル

#### 通常状態

- 基本スタイル: `inline-block shrink-0`
- カラー: `color`プロパティに応じた色が適用
- カラー未指定時: SVGのデフォルトfill（黒）が適用される。親要素に`fill-*`クラスがある場合はその色を継承する。stroke 系・fill 系のどちらのアイコンも同じ（stroke 系は線が黒になる）
- 文字色（`text-*`）には追随しない。文字色に合わせたい場合は `className="fill-current"` を指定する（stroke 系・fill 系のどちらも文字色になる）

#### 無効状態（`isDisabled: true`）

- カラー: `fill-disabled01`
- `color`プロパティは無視される

## 使用例

### 基本的な使用例

```typescript
// デフォルト設定（medium サイズ、色未指定）
<Icon name="add" />

// 明示的な設定
<Icon
  name="add"
  size="medium"
  color="icon01"
/>
```

### サイズ指定

```typescript
<div className="flex items-center gap-4">
  <Icon name="settings" size="x-small" color="icon01" />
  <Icon name="settings" size="small" color="icon01" />
  <Icon name="settings" size="medium" color="icon01" />
  <Icon name="settings" size="large" color="icon01" />
  <Icon name="settings" size="x-large" color="icon01" />
</div>
```

### カラー指定

```typescript
// 基本的なアイコンカラー
<Icon name="user-one" color="icon01" />

// セカンダリカラー
<Icon name="user-one" color="icon02" />

// ターシャリカラー
<Icon name="user-one" color="icon03" />

// 色付き背景上での使用
<div className="bg-interactive01 p-4">
  <Icon name="user-one" color="iconOnColor" />
</div>
```

### 無効状態

```typescript
// 無効状態のアイコン
<Icon
  name="save"
  isDisabled={true}
/>

// 動的な無効状態
<Icon
  name="save"
  isDisabled={isSaving}
  color="icon01"
/>
```

### アクセントカラー指定

```typescript
// インタラクティブなアクセントカラー
<Icon
  name="calendar-today"
  color="icon01"
  accentColor="interactive01"
/>

// サポートカラーでのアクセント（エラー状態）
<Icon
  name="calendar-attention"
  color="icon01"
  accentColor="supportError"
/>

// サポートカラーでのアクセント（成功状態）
<Icon
  name="calendar-check"
  color="icon01"
  accentColor="supportSuccess"
/>

// ベースカラーでのアクセント
<Icon
  name="mic"
  color="icon01"
  accentColor="blue-blue100"
/>
```

### カスタムスタイル

```typescript
// className を使用した追加スタイル
<Icon
  name="arrow-right"
  className="rotate-90"
/>

// Tailwind の fill-* クラスで直接色指定
<Icon
  name="heart"
  className="fill-supportError"
/>

// サイズとカスタムスタイルの組み合わせ
<Icon
  name="star"
  size="large"
  className="fill-yellow-yellow100"
/>

// アクセントカラーとカスタムスタイルの組み合わせ
<Icon
  name="calendar-today"
  color="icon01"
  accentColor="interactive01"
  className="rotate-45"
/>
```

### 実際の使用シーン

#### ボタン内での使用

```typescript
<button className="flex items-center gap-2">
  <Icon name="add" size="small" color="iconOnColor" />
  <span>項目を追加</span>
</button>
```

#### リスト項目での使用

```typescript
<ul>
  <li className="flex items-center gap-2">
    <Icon name="check" size="small" color="supportSuccess" />
    <span>完了したタスク</span>
  </li>
  <li className="flex items-center gap-2">
    <Icon name="close" size="small" color="supportError" />
    <span>失敗したタスク</span>
  </li>
</ul>
```

#### 状態表示での使用

```typescript
const StatusIcon = ({ status }: { status: 'success' | 'error' | 'warning' }) => {
  const iconMap = {
    success: { name: 'check', color: 'fill-supportSuccess' },
    error: { name: 'close', color: 'fill-supportError' },
    warning: { name: 'warning', color: 'fill-supportWarning' },
  };

  const config = iconMap[status];

  return (
    <Icon
      name={config.name}
      size="medium"
      className={config.color}
    />
  );
};
```

#### アクセントカラーを活用した使用例

```typescript
// カレンダー（今日の日付を強調）
<Icon
  name="calendar-today"
  color="icon01"
  accentColor="interactive01"
/>

// カレンダー（注意が必要な日付）
<Icon
  name="calendar-attention"
  color="icon02"
  accentColor="supportError"
/>

// カレンダー（完了した予定）
<Icon
  name="calendar-check"
  color="icon01"
  accentColor="supportSuccess"
/>

// マイク（アクティブ状態）
<Icon
  name="mic"
  color="icon01"
  accentColor="supportSuccess"
/>

// 音量オフ（ミュート状態）
<Icon
  name="volume-off"
  color="icon01"
  accentColor="supportError"
/>

// 動的なアクセントカラー（マイクのオン/オフ）
const MicIcon = ({ isActive }: { isActive: boolean }) => (
  <Icon
    name="mic"
    color="icon01"
    accentColor={isActive ? 'supportSuccess' : 'supportError'}
  />
);
```

## アクセシビリティ

- `span`要素として実装されており、装飾的な要素として扱われます
- アイコンが情報を伝える重要な要素である場合は、親要素に適切な`aria-label`を設定することを推奨
- アイコンのみで意味を伝える場合は、スクリーンリーダー用のテキストを追加することを推奨

### 推奨パターン

```typescript
// 装飾的なアイコン（ラベルと併用）
<button>
  <Icon name="add" size="small" />
  <span>追加</span>
</button>

// 意味を持つアイコン（aria-label 付き）
<button aria-label="設定を開く">
  <Icon name="settings" size="medium" />
</button>

// スクリーンリーダー用テキストの追加
<div>
  <Icon name="check" color="icon01" />
  <span className="sr-only">完了</span>
</div>
```

## 技術的な詳細

### 実装について

- `clsx`を使用した動的クラス名の生成
- `@zenkigen-inc/component-icons`から提供される`iconElements`を使用
- `color`プロパティは、`ColorToken`型の値を受け取り、`fill-${color}`形式でクラス名を生成（`accentColor`と同じ方式）
- `inline-block`と`shrink-0`による柔軟なレイアウト対応
- `accentColor`プロパティは、`ColorToken`型の値を受け取り、`fill-${accentColor}`形式でクラス名を生成
- アクセントカラーは、無効状態でない場合にのみ、アイコンコンポーネントに`accentClassName`として渡される
- SVG内の`.accentColor`クラスを持つ要素に対してのみアクセントカラーが適用される

### アイコンの提供元（ハイブリッド構成）

すべてのアイコンは`@zenkigen-inc/component-icons`パッケージから提供されます。内部は 2 系統のハイブリッド構成です：

- **stroke（線画）系**: [lucide](https://lucide.dev) 由来のアイコン（ISC License。パッケージ同梱の `LICENSE-lucide` 参照）。root に `zen-stroke-icon` クラスを持ち、線（stroke）で描画されます。線の色は fill 系と同じく `fill-*` で決まり、指定が無ければ黒です（文字色には追随しません）。図形は塗られません（`fill: none !important`）
- **fill（塗り）系**: 自前 SVG のアイコン（ブランド・ドメイン固有アイコンなど）。従来どおり CSS の fill 継承で着色されます

どちらの系統も `fill-*` ユーティリティで着色できます。`@zenkigen-inc/component-config` が、同じ `fill-*` のクラスに `fill` と同じ値の `--zen-icon-stroke` CSS 変数を出す規則を追加しており（Tailwind v4 の `fill-*` はそのまま残し、`@utility fill-*` で変数だけを足す）、stroke 系はこの変数を `stroke` として参照するためです（`color` prop / `className` 直渡し / 親要素への付与 / variant のいずれの経路でも同じ色が届きます）。利用可能なアイコン名は以下で確認できます：

```typescript
import { iconElements } from '@zenkigen-inc/component-icons';

// 利用可能なすべてのアイコン名を取得
const availableIcons = Object.keys(iconElements);
console.log(availableIcons);
```

### レンダリングされる要素

```html
<span class="inline-block shrink-0 w-6 h-6 fill-[color]">
  <!-- SVG element -->
</span>
```

## 注意事項

1. **アイコン名の型安全性**: `name`プロパティは`IconName`型で型付けされており、存在しないアイコン名を指定するとTypeScriptエラーになります
2. **色の優先順位**: `isDisabled`が`true`の場合、`color`プロパティは無視され、常に`fill-disabled01`が適用されます
3. **カラー未指定時**: `color`プロパティを指定しない場合、SVGのデフォルトfill（黒）が適用されます。ただし、親要素に`fill-*`クラスが設定されている場合はその色を継承します。stroke 系のアイコンも同じで、文字色（`text-*`）には追随しません。文字色に合わせたい場合は `className="fill-current"` を指定してください
4. **サイズのカスタマイズ**: `className`で`w-*`や`h-*`クラスを指定した場合、`size`プロパティによるサイズ指定は上書きされます
5. **fillプロパティ**: Tailwindの`fill-*`クラスを`className`で指定することで、`color`プロパティとは独立した色指定が可能です
6. **アイコンの追加**: 新しいアイコンを追加する場合は、`@zenkigen-inc/component-icons`パッケージにSVGファイルを追加し、コード生成を実行する必要があります
7. **accentColorの適用範囲**: `accentColor`プロパティは、SVG内でアクセント指定（`class="accent"`）を持つ要素にのみ適用されます。現在対応しているアイコンは `ai-agent`, `calendar-attention`, `calendar-check`, `calendar-minus`, `calendar-today`, `mic`, `signal-low`, `signal-off`, `volume-off` の 9 件です。その他のアイコンでは効果がありません
8. **accentColorと無効状態**: `isDisabled={true}`の場合、`accentColor`プロパティは無視され、アクセントカラーは適用されません
9. **accentColorの型安全性**: `accentColor`は`ColorToken`型で型付けされており、デザインシステムで定義された色トークンのみ指定可能です
10. **動的クラス名生成**: `accentColor`は`fill-${accentColor}`の形式でクラス名が生成されるため、Tailwindのセーフリスト設定が必要な場合があります
11. **独自の状態で色を変える場合**: ホバー時など、props で表せない状態でアイコンの色を変えるときは、親要素に `fill-*`（`hover:fill-*` なども可）を付けてください。`[&_svg]:fill-*` のように `Icon` の中の `svg` / `path` に外から当てる書き方も同じ色になりますが、`Icon` の内部構造に依存するため推奨しません
12. **stroke 系アイコンの着色の制限**: stroke 系アイコンの色は `fill-*` ユーティリティが出す CSS 変数（`--zen-icon-stroke`）で届けています。Tailwind の `fill-*` を使わずに、生の CSS（`fill: red` など）、`style={{ fill }}`、任意プロパティ（`[fill:red]`）で親に色を付けた場合、fill 系アイコンにはその色が付きますが、stroke 系アイコンは黒になります。色は `fill-*` ユーティリティで指定してください
13. **同じ要素に複数の `fill-*` を付ける場合の制限**: 同じ要素に、透明度付きの `fill-*`（`fill-supportError/50` など）と別の `fill-*` が同時に付くと、stroke 系アイコンでは塗り（`fill`）と線（`--zen-icon-stroke`）で勝つクラスがずれることがあります（例: `<Icon color="icon01" className="fill-supportError/50" />`）。`--zen-icon-stroke` を出す追加の規則では、宣言の多い透明度付きのクラスが前に並ぶためです。1 つの要素に `fill-*` が 1 つだけなら、透明度付きでもずれません。なお、同じ要素に複数の `fill-*` を付けたときにどれが勝つかは、クラスを書いた順ではなく CSS の並び順で決まるため、もともと避けるべき書き方です

## スタイルのカスタマイズ

このコンポーネントは Tailwind CSS のユーティリティクラスを使用しており、`@zenkigen-inc/component-config`で定義されたデザイントークンと`@zenkigen-inc/component-theme`のカラーテーマに依存しています。

カスタマイズ可能な要素：

- **サイズ**: `size`プロパティまたは`className`での`w-*`、`h-*`クラス指定
- **色**: `color`プロパティまたは`className`での`fill-*`クラス指定
- **その他**: `className`で任意のTailwindクラスを追加（`rotate-*`、`opacity-*`など）

### カスタムカラーの使用例

```typescript
// テーマカラーを使用
<Icon name="heart" className="fill-interactive01" />

// サポートカラーを使用
<Icon name="alert" className="fill-supportError" />

// カラーバリエーションを使用
<Icon name="star" className="fill-yellow-yellow100" />

// アクセントカラーの使用（SVG内の特定要素に色を適用）
<Icon
  name="calendar-today"
  color="icon01"
  accentColor="interactive01"
/>

// 基本色とアクセントカラーの組み合わせ
<Icon
  name="calendar-attention"
  color="icon02"
  accentColor="supportError"
/>

// ベースカラーをアクセントに使用
<Icon
  name="mic"
  color="icon01"
  accentColor="blue-blue100"
/>
```

## 更新履歴

| 日付       | 内容                                                                               | 担当者 |
| ---------- | ---------------------------------------------------------------------------------- | ------ |
| 2026-08-12 | lucide 置き換え（90 アイコンを stroke 系に差し替え・ハイブリッド構成化）に伴う更新 | -      |
| 2025-10-13 | `accentColor`プロパティ追加に伴う仕様書更新                                        | -      |
| 2025-10-14 | 新規作成                                                                           | -      |
