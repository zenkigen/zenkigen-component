import { clsx } from 'clsx';
import type { ReactNode } from 'react';

import { Icon } from '../icon';
import { IconButton } from '../icon-button';

type Props = {
  /** 通知の状態を表す。表示する背景色とアイコンが切り替わる。 */
  state?: 'success' | 'warning' | 'information' | 'attention' | 'default';
  /** コンポーネントの縦サイズとパディングを制御する。 */
  size?: 'small' | 'medium';
  /** 枠線の有無を切り替える。outline は state に応じた 1px の枠線を表示する。 */
  variant?: 'default' | 'outline';
  /** 通知の見出し。常に太字で表示する。 */
  children?: ReactNode;
} & (
  | {
      /** 閉じるボタンを表示しない場合の設定。 */
      showClose?: false;
    }
  | {
      /** 閉じるボタンを表示する場合の設定。 */
      showClose: true;
      /** 閉じるボタンがクリックされたときのハンドラ。 */
      onClickClose: () => void;
    }
);

export function NotificationInline({ state = 'default', size = 'medium', variant = 'default', ...props }: Props) {
  const isOutline = variant === 'outline';
  // 枠線の有無で外形寸法が変わらないよう、常時 1px の border を張り padding を 1px 分差し引く
  const wrapperClasses = clsx('flex items-center gap-1 rounded border text-text01', {
    'bg-uiBackgroundError': state === 'attention',
    'bg-uiBackgroundWarning': state === 'warning',
    'bg-uiBackgroundBlue': state === 'information',
    'bg-uiBackgroundSuccess': state === 'success',
    'bg-uiBackgroundGray': state === 'default',
    // 1 行時の高さの基準は small が閉じるボタン(24px)、medium がアイコン(24px)。
    // showClose / state によらず高さが変わらないよう、両サイズとも最小高を確保する
    'min-h-12 p-[calc(0.75rem_-_1px)]': size === 'small',
    'min-h-14 p-[calc(1rem_-_1px)]': size === 'medium',
    'border-transparent': !isOutline,
    'border-supportError': isOutline && state === 'attention',
    'border-supportWarning': isOutline && state === 'warning',
    'border-supportInfo': isOutline && state === 'information',
    'border-supportSuccess': isOutline && state === 'success',
    'border-uiBorder04': isOutline && state === 'default',
  });

  // 複数行時にアイコンが 1 行目の中央に揃うよう、small は 1 行分の高さの箱の中でアイコンを中央配置する
  const iconClasses = clsx('flex shrink-0 items-center', {
    'h-5': size === 'small',
    'fill-supportError': state === 'attention',
    'fill-supportWarning': state === 'warning',
    'fill-blue-blue50': state === 'information',
    'fill-supportSuccess': state === 'success',
  });

  // アイコンと 1 行目の文字の中心を揃えるための下げ幅。
  // 文字の実描画位置は行ボックスの中央より約 0.8px 上に来るため、どのサイズでも 1px 分をその補正に充てる。
  // medium はさらにアイコン(24px)が 1 行分の高さ(約 20px)より大きい分の 2px を足して 3px 下げる。
  // アイコンの無い default では揃える相手が無く、下げるとテキストの中央位置が他 state よりずれるため付けない
  // 切れ目の無い長い英数字（URL など）が枠の外へはみ出さないよう、break-words で折り返す
  const textClasses = clsx('typography-body13bold break-words', {
    'pt-[3px]': size === 'medium' && state !== 'default',
    'pt-[1px]': size === 'small' && state !== 'default',
  });

  const iconName = {
    attention: 'attention',
    success: 'success-filled',
    warning: 'warning',
    information: 'information-filled',
  } as const;

  const iconSize = {
    small: 'small',
    medium: 'medium',
  } as const;

  return (
    <div className={wrapperClasses}>
      {/* アイコンとメッセージは上揃えのグループにまとめ、複数行時もアイコンが 1 行目に揃うようにする。
          break-words は flex の子の最小幅を縮めないため、グループとテキスト列にも min-w-0 を付ける */}
      <div className="flex min-w-0 flex-1 items-start gap-1">
        {state !== 'default' && (
          <div className={iconClasses}>
            <Icon name={iconName[state]} size={iconSize[size]} />
          </div>
        )}
        {/* 見出しの下に補足の説明文を縦に並べるためのテキスト列。
            表示内容によって見出しの親要素が変わると見出しが作り直されるため、列は常に描画する */}
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className={textClasses}>{props.children}</p>
        </div>
      </div>
      {props.showClose === true && (
        <div className="ml-2 flex shrink-0 items-center">
          <IconButton icon="close" size="small" variant="text" onClick={props.onClickClose} />
        </div>
      )}
    </div>
  );
}
