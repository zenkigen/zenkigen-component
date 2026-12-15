import type { Meta, StoryObj } from '@storybook/react-vite';
import { tokens } from '@zenkigen-inc/component-config';
import { IconButton } from '@zenkigen-inc/component-ui';
import { useState } from 'react';

const meta: Meta = {
  title: 'Tokens/Shadow',
};

// Chromatic の TurboSnap は変更ファイルに依存する Story のみ再撮影するため、
// トークン定義（component-config）だけを変更するとこの Story の差分が検知されない。
// トークンの影を変更したときにこの値をインクリメントして Story 自体に差分を作り、
// 再撮影を強制するためのマーカー。
const version = 1;

export default meta;
type Story = StoryObj;

type ShadowKey = keyof typeof tokens.shadow;

type ShadowSpec = {
  /** Tailwind は組み立てた文字列（`shadow-${key}`）を拾わないため、クラス名はそのまま書く */
  className: string;
  usage: string;
  /** このトークンを使っている zenkigen component のコンポーネント（ほかのコンポーネントを通して使うものも含む） */
  components: string[];
};

// Record にしているので、トークンを追加・削除したときにここを直し忘れると型エラーになる。
// 並びは影の弱い順。
const shadowSpecs: Record<ShadowKey, ShadowSpec> = {
  layoutShadow: {
    className: 'shadow-layoutShadow',
    usage: 'ページのレイアウトを構成する要素（固定表示のメニューやカードなど）に使う。',
    components: [],
  },
  floatingShadow: {
    className: 'shadow-floatingShadow',
    usage: 'UI の上に重ねて表示する要素に使う。',
    // Combobox は List を、PaginationSelect と TimePicker は Select を通して使う
    components: [
      'Toast',
      'Popup',
      'List',
      'Combobox',
      'Dropdown',
      'Select',
      'SelectSort',
      'PaginationSelect',
      'TimePicker',
      'DatePicker',
    ],
  },
  modalShadow: {
    className: 'shadow-modalShadow',
    usage: '画面の上に重ねて表示し、操作を求めるダイアログに使う。',
    components: ['Modal'],
  },
};

const shadowKeys = Object.keys(shadowSpecs) as ShadowKey[];

function CopyableText({ text, label, className }: { text: string; label: string; className: string }) {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      //
    }
  };

  return (
    <div className="flex items-start gap-1">
      <div className={className}>{text}</div>
      <div className="shrink-0">
        {/* アイコンの SVG の aria-label（copy / check）が読み上げ名になるため、aria-label で何をコピーするかを伝える */}
        <IconButton
          onClick={handleCopy}
          size="small"
          title={label}
          aria-label={label}
          icon={isCopied ? 'check' : 'copy'}
          variant="text"
        />
      </div>
    </div>
  );
}

function ShadowItem({ shadowKey }: { shadowKey: ShadowKey }) {
  const spec = shadowSpecs[shadowKey];
  const value = tokens.shadow[shadowKey];

  return (
    <div className="flex w-72 shrink-0 flex-col gap-3">
      {/* modalShadow は下に大きく伸びるため、影が切れないよう下側の余白を広く取る */}
      <div className="flex justify-center rounded bg-uiBackground02 px-10 pt-10" style={{ height: 360 }}>
        <div className={`h-32 w-full rounded bg-uiBackground01 ${spec.className}`} />
      </div>
      <div className="flex flex-col gap-2">
        <div className="typography-label16bold text-text01">{shadowKey}</div>
        <CopyableText
          text={spec.className}
          label={`${shadowKey} のクラス名をコピー`}
          className="typography-label14regular text-text01"
        />
        <CopyableText
          text={value}
          label={`${shadowKey} の値をコピー`}
          className="break-all font-mono text-xs leading-5 text-text02"
        />
        <p className="typography-body14regular text-text01">{spec.usage}</p>
        <div className="typography-body13regular text-text02">
          使っているコンポーネント：
          {spec.components.length > 0 ? spec.components.join(' / ') : 'なし（利用側のレイアウトで使う）'}
        </div>
      </div>
      <div hidden>{version}</div>
    </div>
  );
}

export const Shadows: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6">
      {shadowKeys.map((key) => (
        <ShadowItem key={key} shadowKey={key} />
      ))}
    </div>
  ),
};
