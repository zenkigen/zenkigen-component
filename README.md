# zenkigen-component

ZENKIGENのコンポーネントライブラリです。Reactコンポーネントと設定を提供し、ZENKIGENのデザインシステムに準拠したUIを簡単に構築できます。

## 目次

- [インストール](#インストール)
- [基本的な使い方](#基本的な使い方)
- [ライブラリの更新](#ライブラリの更新)
- [コンポーネント一覧・仕様書](#コンポーネント一覧仕様書)
- [Storybook](#storybook)
- [開発者向け](#開発者向け)
  - [プロジェクト詳細ドキュメント](#プロジェクト詳細ドキュメント)
  - [ローカル開発環境でのStorybook](#ローカル開発環境でのstorybook)
- [ライセンス](#ライセンス)

## インストール

### 1. パッケージのインストール

```bash
# npmの場合
npm install @zenkigen-inc/component-ui @zenkigen-inc/component-config

# yarnの場合
yarn add @zenkigen-inc/component-ui @zenkigen-inc/component-config
```

### 2. Tailwind CSSの設定

`tailwind.config.js` に以下の設定を追加してください：

```js
module.exports = {
  content: [
    // 既存の設定...
    './node_modules/@zenkigen-inc/**/*.{js,ts,tsx}',
  ],
  presets: [
    // 既存のプリセット...
    require('@zenkigen-inc/component-config'),
  ],
};
```

### 3. Webフォント Noto Sans JP の読み込み設定

以下のコードを適切な位置に設定し、Webフォント Noto Sans JP の読み込み設定を行ってください：

※ ZENKIGENのコンポーネントライブラリのインストールを行うことで component-config が提供する設定により fontFamily に Noto Sans JP が指定されます。

```
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700&display=swap" rel="stylesheet">
```

**Next.js の場合**

```tsx src/app/layout.tsx
...
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        ...
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700&display=swap" rel="stylesheet">
      </head>
      ...
    </html>
  );
}
```

## 基本的な使い方

```tsx
import { useState } from 'react';
import type { IconName } from '@zenkigen-inc/component-icons';
import { Button, TextInput, Select } from '@zenkigen-inc/component-ui';

const MyComponent = () => {
  const [selectedOption, setSelectedOption] = useState<SelectOption | null>(null);
  const optionsList = [
    { id: '1', label: '選択肢A', value: 'A', icon: 'add' as IconName },
    { id: '2', label: '選択肢B', value: 'B', icon: 'add' as IconName },
    { id: '3', label: '選択肢C', value: 'C', icon: 'add' as IconName },
  ];

  return (
    <div>
      <TextInput placeholder="入力してください" />
      <Button>送信</Button>
      <Select
        size="x-small"
        variant="outline"
        placeholder="選択"
        selectedOption={selectedOption}
        onChange={(option) => setSelectedOption(option)}
        optionListMaxHeight={120}
      >
        {optionsList.map((option) => (
          <Select.Option key={option.id} option={option} />
        ))}
      </Select>
    </div>
  );
};
```

## ライブラリの更新

**重要**: このライブラリのすべてのパッケージは、必ず**同じバージョン**で使用してください。

### 更新方法

最新バージョンに更新する場合：

```bash
# npmの場合
npm update @zenkigen-inc/component-ui @zenkigen-inc/component-config

# yarnの場合
yarn upgrade @zenkigen-inc/component-ui @zenkigen-inc/component-config
```

特定のバージョンにアップデートする場合：

```bash
# npmの場合（例: バージョン1.2.3にアップデート）
npm install @zenkigen-inc/component-ui@1.2.3 @zenkigen-inc/component-config@1.2.3

# yarnの場合（例: バージョン1.2.3にアップデート）
yarn add @zenkigen-inc/component-ui@1.2.3 @zenkigen-inc/component-config@1.2.3
```

依存パッケージ（`component-theme`、`component-icons`）も同じバージョンに自動的に更新されます。

### バージョンの確認

インストールされているバージョンを確認するには：

```bash
# npmの場合
npm list @zenkigen-inc/component-ui @zenkigen-inc/component-config

# yarnの場合
yarn list --pattern "@zenkigen-inc/component-*"
```

または、`package.json` の `dependencies` セクションを確認してください。

## コンポーネント一覧・仕様書

以下は利用可能なコンポーネントの一覧です。リンクがあるコンポーネントは詳細な仕様書が参照できます。

- [Avatar](./docs/component/avatar-specification.md)
- [AvatarGroup](./docs/component/avatar-group-specification.md)
- [Breadcrumb](./docs/component/breadcrumb-specification.md)
- [Button](./docs/component/button-specification.md)
- [Checkbox](./docs/component/checkbox-specification.md)
- [Divider](./docs/component/divider-specification.md)
- [Dropdown](./docs/component/dropdown-specification.md)
- [Evaluation Star](./docs/component/evaluation-star-specification.md)
- [File Input](./docs/component/file-input-specification.md)
- [Heading](./docs/component/heading-specification.md)
- [Icon](./docs/component/icon-specification.md)
- [Icon Button](./docs/component/icon-button-specification.md)
- [Loading](./docs/component/loading-specification.md)
- [Modal](./docs/component/modal-specification.md)
- [Notification Inline](./docs/component/notification-inline-specification.md)
- [Pagination](./docs/component/pagination-specification.md)
- [Pagination Select](./docs/component/pagination-select-specification.md)
- [Popover](./docs/component/popover-specification.md)
- [Popup](./docs/component/popup-specification.md)
- [Radio](./docs/component/radio-specification.md)
- [Search](./docs/component/search-specification.md)
- [Segmented Control](./docs/component/segmented-control-specification.md)
- [Select](./docs/component/select-specification.md)
- [Select Sort](./docs/component/select-sort-specification.md)
- [Sort Button](./docs/component/sort-button-specification.md)
- [Tab](./docs/component/tab-specification.md)
- Table
- [Tag](./docs/component/tag-specification.md)
- [Text Area](./docs/component/text-area-specification.md)
- [Text Input](./docs/component/text-input-specification.md)
- [Password Input](./docs/component/password-input-specification.md)
- [Popover](./docs/component/popover-specification.md)
- [Toast](./docs/component/toast-specification.md)
- [Toggle](./docs/component/toggle-specification.md)
- [Tooltip](./docs/component/tooltip-specification.md)

## ユーティリティ一覧・仕様書

以下は利用可能なユーティリティの一覧です。リンクがある項目は詳細な仕様書が参照できます。

- Color
- [Typography](./docs/component/typography-specification.md)

## ユーティリティ一覧・仕様書

以下は利用可能なユーティリティの一覧です。リンクがある項目は詳細な仕様書が参照できます。

- [Color](./docs/component/color-specification.md)
- Typography

## Storybook

各コンポーネントの実装例とインタラクティブなデモは、Storybookで確認できます：

**[https://storybook.zenkigen.co.jp/](https://storybook.zenkigen.co.jp/)**

## 開発者向け

### プロジェクト詳細ドキュメント

プロジェクトの詳細な技術資料は以下のドキュメントを参照してください：

- [プロジェクト概要](./docs/README.md) - ドキュメント全体の概要
- [プロジェクト構造](./docs/project-structure.md) - パッケージ構成と相互関係
- [コンポーネント実装パターン](./docs/component-patterns.md) - 設計パターンと実装方針
- [テーマシステム](./docs/theme-system.md) - テーマとTailwind CSS設定
- [コーディングガイドライン](./docs/coding-guidelines.md) - 開発時のコーディング標準と規約

### ローカル開発環境でのStorybook

ローカル開発環境でStorybookを起動してコンポーネントの確認ができます：

```bash
# リポジトリのクローン
git clone https://github.com/zenkigen/zenkigen-component.git
cd zenkigen-component

# 依存関係のインストール
pnpm install

# build
pnpm build-lib:all

# Storybook起動
pnpm storybook
```

> **パッケージマネージャは pnpm です。** Node と pnpm のバージョンは `.node-version` と、ルート `package.json` の
> `packageManager` / `engines` が決めます。`corepack enable` を実行しておけば、`pnpm` コマンドが自動で指定の
> バージョンに切り替わります。
>
> 依存の取得は検査プロキシ（[Takumi Guard](https://github.com/flatt-security/setup-takumi-guard-npm) /
> `npm.flatt.tech`）を経由します（`pnpm-workspace.yaml` の `registries`）。既知の悪性パッケージをブロックする
> ためのもので、アカウントなしで利用できます。

Storybook MCP は Storybook 起動中に利用可能になります。MCP を使った story の URL 取得や UI 開発支援が必要な場合は、先に `pnpm storybook` を起動してください。

## ライセンス

zenkigen-component は [MIT](./LICENSE) ライセンスに基づいています。  
ただし、 @zenkigen-inc/component-icons の SVG ファイルは [Shape](https://shape.so/) の[利用規約](https://shape.so/terms)に準拠します。
