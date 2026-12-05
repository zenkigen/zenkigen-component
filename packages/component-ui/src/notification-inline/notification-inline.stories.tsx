import type { Meta, StoryObj } from '@storybook/react-vite';
import { action } from 'storybook/actions';

import { NotificationInline } from '.';

const meta: Meta<typeof NotificationInline> = {
  title: 'Components/NotificationInline',
  component: NotificationInline,
  argTypes: {
    variant: { control: 'radio', options: ['default', 'outline'] },
    description: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof NotificationInline>;

export const Component: Story = {
  args: {
    children: 'Message',
    description: '',
    size: 'medium',
    state: 'success',
    variant: 'default',
    showClose: false,
  },
  parameters: {
    chromatic: { disable: true },
  },
};

export function Base() {
  return (
    <div className="flex flex-col gap-2">
      <NotificationInline size="small" state="attention" showClose onClickClose={action('clicked')}>
        Attention
      </NotificationInline>
      <NotificationInline size="small" state="warning" showClose onClickClose={action('clicked')}>
        Warning
      </NotificationInline>
      <NotificationInline size="small" state="information" showClose onClickClose={action('clicked')}>
        Information
      </NotificationInline>
      <NotificationInline size="small" state="success" showClose onClickClose={action('clicked')}>
        Success
      </NotificationInline>
      <NotificationInline size="small" showClose onClickClose={action('clicked')}>
        Default
      </NotificationInline>
      <NotificationInline state="attention" showClose onClickClose={action('clicked')}>
        Attention
      </NotificationInline>
      <NotificationInline state="warning" showClose onClickClose={action('clicked')}>
        Warning
      </NotificationInline>
      <NotificationInline state="information" showClose onClickClose={action('clicked')}>
        Information
      </NotificationInline>
      <NotificationInline state="success" showClose onClickClose={action('clicked')}>
        Success
      </NotificationInline>
      <NotificationInline showClose onClickClose={action('clicked')}>
        Default
      </NotificationInline>
      <NotificationInline state="success">閉じるボタン無し</NotificationInline>
      <NotificationInline size="small" state="attention" showClose onClickClose={action('clicked')}>
        めっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキスト
      </NotificationInline>
    </div>
  );
}

export function WithoutClose() {
  return (
    <div className="flex flex-col gap-2">
      <NotificationInline size="small" state="attention">
        Attention
      </NotificationInline>
      <NotificationInline size="small" state="warning">
        Warning
      </NotificationInline>
      <NotificationInline size="small" state="information">
        Information
      </NotificationInline>
      <NotificationInline size="small" state="success">
        Success
      </NotificationInline>
      <NotificationInline size="small">Default</NotificationInline>
      <NotificationInline state="attention">Attention</NotificationInline>
      <NotificationInline state="warning">Warning</NotificationInline>
      <NotificationInline state="information">Information</NotificationInline>
      <NotificationInline state="success">Success</NotificationInline>
      <NotificationInline>Default</NotificationInline>
      <NotificationInline state="attention" variant="outline">
        Attention Outline
      </NotificationInline>
      <NotificationInline variant="outline">Default Outline</NotificationInline>
      <NotificationInline size="small" state="attention">
        めっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキスト
      </NotificationInline>
      <NotificationInline state="attention">
        めっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキスト
      </NotificationInline>
    </div>
  );
}

export function Outline() {
  return (
    <div className="flex flex-col gap-2">
      <NotificationInline size="small" state="attention" variant="outline" showClose onClickClose={action('clicked')}>
        Attention
      </NotificationInline>
      <NotificationInline size="small" state="warning" variant="outline" showClose onClickClose={action('clicked')}>
        Warning
      </NotificationInline>
      <NotificationInline size="small" state="information" variant="outline" showClose onClickClose={action('clicked')}>
        Information
      </NotificationInline>
      <NotificationInline size="small" state="success" variant="outline" showClose onClickClose={action('clicked')}>
        Success
      </NotificationInline>
      <NotificationInline size="small" variant="outline" showClose onClickClose={action('clicked')}>
        Default
      </NotificationInline>
      <NotificationInline state="attention" variant="outline" showClose onClickClose={action('clicked')}>
        Attention
      </NotificationInline>
      <NotificationInline state="warning" variant="outline" showClose onClickClose={action('clicked')}>
        Warning
      </NotificationInline>
      <NotificationInline state="information" variant="outline" showClose onClickClose={action('clicked')}>
        Information
      </NotificationInline>
      <NotificationInline state="success" variant="outline" showClose onClickClose={action('clicked')}>
        Success
      </NotificationInline>
      <NotificationInline variant="outline" showClose onClickClose={action('clicked')}>
        Default
      </NotificationInline>
      <NotificationInline state="success" variant="outline">
        閉じるボタン無し
      </NotificationInline>
      <NotificationInline size="small" state="attention" variant="outline" showClose onClickClose={action('clicked')}>
        めっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキストめっちゃ長いテキスト
      </NotificationInline>
    </div>
  );
}

const descriptionStates = ['attention', 'warning', 'information', 'success', 'default'] as const;
const descriptionSizes = ['small', 'medium'] as const;

const descriptionHeading = {
  attention: '入力内容に不足があります',
  warning: '保存されていない変更があります',
  information: '新しい機能が追加されました',
  success: '保存が完了しました',
  default: 'このページは閲覧のみ可能です',
} as const;

const descriptionText = {
  attention: '必須項目を入力してから、もう一度保存してください。',
  warning: 'ページを移動すると、入力した内容は失われます。',
  information: '詳しい使い方はヘルプページで確認できます。',
  success: '変更内容は、次回のログインから反映されます。',
  default: '編集するには、管理者に権限の付与を依頼してください。',
} as const;

function DescriptionVariants({ variant }: { variant: 'default' | 'outline' }) {
  return (
    <div className="flex flex-col gap-2">
      {descriptionSizes.map((size) =>
        descriptionStates.map((state) => (
          <NotificationInline
            key={`${size}-${state}`}
            size={size}
            state={state}
            variant={variant}
            description={descriptionText[state]}
          >
            {descriptionHeading[state]}
          </NotificationInline>
        )),
      )}
      {descriptionSizes.map((size) => (
        <NotificationInline
          key={`${size}-close`}
          size={size}
          state="attention"
          variant={variant}
          description={descriptionText.attention}
          showClose
          onClickClose={action('clicked')}
        >
          {descriptionHeading.attention}
        </NotificationInline>
      ))}
    </div>
  );
}

export function WithDescription() {
  return <DescriptionVariants variant="default" />;
}

export function WithDescriptionOutline() {
  return <DescriptionVariants variant="outline" />;
}

export function WithDescriptionLongText() {
  return (
    <div className="flex flex-col gap-2">
      {descriptionSizes.map((size) => (
        <div key={size} className="flex flex-col gap-2">
          <NotificationInline
            size={size}
            state="attention"
            description="アップロードしたファイルの一部の行に、形式の誤りや必須項目の抜けがあります。エラーの内容を確認し、該当する行を修正してから、もう一度ファイルをアップロードしてください。修正が終わるまで、取り込みは完了しません。"
            showClose
            onClickClose={action('clicked')}
          >
            ファイルの取り込み中にエラーが発生したため、一部のデータが取り込まれていません。内容を確認してください。
          </NotificationInline>
          <NotificationInline
            size={size}
            state="information"
            description="https://example.com/help/notification-inline/description/very-long-path-without-any-break-points-0123456789abcdefghijklmnopqrstuvwxyz"
          >
            詳しい手順は次の URL を参照してください
          </NotificationInline>
          <NotificationInline
            size={size}
            state="warning"
            description={
              <>
                ・氏名は 50 文字以内で入力してください。
                <br />
                ・メールアドレスは半角英数字で入力してください。
                <br />
                ・電話番号はハイフンなしで入力してください。
              </>
            }
            showClose
            onClickClose={action('clicked')}
          >
            入力内容に誤りがあります
          </NotificationInline>
        </div>
      ))}
    </div>
  );
}
