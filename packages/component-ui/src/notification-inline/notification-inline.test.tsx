import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { NotificationInline } from './notification-inline';

// p 要素はテキスト列 div の中にあり、その外側がアイコンとメッセージのグループ div、さらに外側が wrapper となる
const getTextColumn = (text: string) => screen.getByText(text).parentElement as HTMLElement;
const getGroup = (text: string) => getTextColumn(text).parentElement as HTMLElement;
const getWrapper = (text: string) => getGroup(text).parentElement as HTMLElement;
// アイコンコンテナはテキスト列の前の兄弟要素
const getIconContainer = (text: string) => getTextColumn(text).previousElementSibling as HTMLElement;

describe('NotificationInline', () => {
  describe('基本機能', () => {
    it('childrenのメッセージが表示されること', () => {
      render(<NotificationInline>テストメッセージ</NotificationInline>);
      expect(screen.getByText('テストメッセージ')).toBeInTheDocument();
    });

    it('メッセージがp要素で描画されること', () => {
      render(<NotificationInline>テストメッセージ</NotificationInline>);
      expect(screen.getByText('テストメッセージ').tagName).toBe('P');
    });
  });

  describe('stateバリエーション', () => {
    it.each([
      ['attention', 'bg-uiBackgroundError'],
      ['warning', 'bg-uiBackgroundWarning'],
      ['information', 'bg-uiBackgroundBlue'],
      ['success', 'bg-uiBackgroundSuccess'],
      ['default', 'bg-uiBackgroundGray'],
    ] as const)('state="%s" で背景色クラス %s が適用されること', (state, expectedClass) => {
      render(<NotificationInline state={state}>メッセージ</NotificationInline>);
      expect(getWrapper('メッセージ').className).toContain(expectedClass);
    });

    it('state="default"（デフォルト）でアイコンが表示されないこと', () => {
      const { container } = render(<NotificationInline>メッセージ</NotificationInline>);
      expect(container.querySelector('svg')).toBeNull();
    });

    it.each([['attention'], ['warning'], ['information'], ['success']] as const)(
      'state="%s" でアイコンが表示されること',
      (state) => {
        const { container } = render(<NotificationInline state={state}>メッセージ</NotificationInline>);
        expect(container.querySelector('svg')).not.toBeNull();
      },
    );
  });

  describe('sizeバリエーション', () => {
    it('smallサイズでpaddingクラスが適用されること', () => {
      render(<NotificationInline size="small">メッセージ</NotificationInline>);
      expect(getWrapper('メッセージ').className).toContain('p-[calc(0.75rem_-_1px)]');
    });

    it('mediumサイズ（デフォルト）でpaddingクラスが適用されること', () => {
      render(<NotificationInline>メッセージ</NotificationInline>);
      expect(getWrapper('メッセージ').className).toContain('p-[calc(1rem_-_1px)]');
    });

    it('mediumサイズでアイコン非表示時も高さを揃えるmin-h-14が適用されること', () => {
      render(<NotificationInline>メッセージ</NotificationInline>);
      expect(getWrapper('メッセージ').className).toContain('min-h-14');
    });

    it('smallサイズではmin-h-14が適用されないこと', () => {
      render(<NotificationInline size="small">メッセージ</NotificationInline>);
      expect(getWrapper('メッセージ').className).not.toContain('min-h-14');
    });

    it('smallサイズで閉じるボタン非表示時も高さを揃えるmin-h-12が適用されること', () => {
      render(<NotificationInline size="small">メッセージ</NotificationInline>);
      expect(getWrapper('メッセージ').className).toContain('min-h-12');
    });

    it('mediumサイズではmin-h-12が適用されないこと', () => {
      render(<NotificationInline>メッセージ</NotificationInline>);
      expect(getWrapper('メッセージ').className).not.toContain('min-h-12');
    });

    it('mediumサイズでメッセージ1行目とアイコンの中心を揃えるpt-[3px]がテキストに適用されること', () => {
      render(<NotificationInline state="attention">メッセージ</NotificationInline>);
      expect(screen.getByText('メッセージ').className).toContain('pt-[3px]');
    });

    it('mediumサイズでもアイコンの無いdefaultではテキストに下げ幅が適用されないこと', () => {
      render(<NotificationInline>メッセージ</NotificationInline>);
      expect(screen.getByText('メッセージ').className).not.toContain('pt-[3px]');
      expect(screen.getByText('メッセージ').className).not.toContain('pt-[1px]');
    });

    it('smallサイズでは文字の光学中心を揃えるpt-[1px]がテキストに適用されること', () => {
      render(
        <NotificationInline size="small" state="attention">
          メッセージ
        </NotificationInline>,
      );
      expect(screen.getByText('メッセージ').className).toContain('pt-[1px]');
    });

    it('smallサイズでもアイコンの無いdefaultではテキストに下げ幅が適用されないこと', () => {
      render(<NotificationInline size="small">メッセージ</NotificationInline>);
      expect(screen.getByText('メッセージ').className).not.toContain('pt-[1px]');
    });

    it.each([['small'], ['medium']] as const)('size="%s" で見出しにtypography-body13boldが適用されること', (size) => {
      render(<NotificationInline size={size}>メッセージ</NotificationInline>);
      expect(screen.getByText('メッセージ').className).toContain('typography-body13bold');
    });

    it.each([['small'], ['medium']] as const)(
      'size="%s" でwrapperにtypography-body13regularが適用されないこと',
      (size) => {
        render(<NotificationInline size={size}>メッセージ</NotificationInline>);
        expect(getWrapper('メッセージ').className).not.toContain('typography-body13regular');
      },
    );
  });

  describe('レイアウト', () => {
    it('アイコンとメッセージのグループが上揃え(items-start)であること', () => {
      render(<NotificationInline state="attention">メッセージ</NotificationInline>);
      expect(getGroup('メッセージ').className).toContain('items-start');
    });

    it('smallサイズのアイコンコンテナに1行分の高さ(h-5)と縮み防止(shrink-0)が適用されること', () => {
      render(
        <NotificationInline size="small" state="attention">
          メッセージ
        </NotificationInline>,
      );
      const iconContainer = getIconContainer('メッセージ');
      expect(iconContainer.className).toContain('h-5');
      expect(iconContainer.className).toContain('shrink-0');
    });

    it('mediumサイズのアイコンコンテナにshrink-0が適用され、h-5は適用されないこと', () => {
      render(<NotificationInline state="attention">メッセージ</NotificationInline>);
      const iconContainer = getIconContainer('メッセージ');
      expect(iconContainer.className).toContain('shrink-0');
      expect(iconContainer.className).not.toContain('h-5');
    });

    it('見出しがテキスト列(flex-col)の中に描画されること', () => {
      render(<NotificationInline state="attention">メッセージ</NotificationInline>);
      expect(getTextColumn('メッセージ').className).toContain('flex-col');
    });
  });

  describe('折り返し', () => {
    it('長い英数字を折り返せるよう見出しにbreak-wordsが適用されること', () => {
      render(<NotificationInline>メッセージ</NotificationInline>);
      expect(screen.getByText('メッセージ').className).toContain('break-words');
    });

    it('グループとテキスト列にmin-w-0が適用されること', () => {
      render(<NotificationInline state="attention">メッセージ</NotificationInline>);
      expect(getGroup('メッセージ').className).toContain('min-w-0');
      expect(getTextColumn('メッセージ').className).toContain('min-w-0');
    });
  });

  describe('variantバリエーション', () => {
    it('variant未指定（default）でborder-transparentが適用され、実色のborderクラスが付かないこと', () => {
      render(<NotificationInline state="attention">メッセージ</NotificationInline>);
      const wrapper = getWrapper('メッセージ');
      expect(wrapper.className).toContain('border-transparent');
      expect(wrapper.className).not.toContain('border-support');
      expect(wrapper.className).not.toContain('border-uiBorder04');
    });

    it.each([
      ['attention', 'border-supportError'],
      ['warning', 'border-supportWarning'],
      ['information', 'border-supportInfo'],
      ['success', 'border-supportSuccess'],
      ['default', 'border-uiBorder04'],
    ] as const)('variant="outline" × state="%s" で枠線色クラス %s が適用されること', (state, expectedClass) => {
      render(
        <NotificationInline state={state} variant="outline">
          メッセージ
        </NotificationInline>,
      );
      const wrapper = getWrapper('メッセージ');
      expect(wrapper.className).toContain(expectedClass);
      expect(wrapper.className).not.toContain('border-transparent');
    });

    it('variant="outline" でも背景色クラスがdefaultと同一であること', () => {
      render(
        <NotificationInline state="attention" variant="outline">
          メッセージ
        </NotificationInline>,
      );
      expect(getWrapper('メッセージ').className).toContain('bg-uiBackgroundError');
    });

    it('variantによらずpaddingクラスが同一であること', () => {
      render(
        <NotificationInline size="small" variant="outline">
          メッセージ
        </NotificationInline>,
      );
      expect(getWrapper('メッセージ').className).toContain('p-[calc(0.75rem_-_1px)]');
    });
  });

  describe('description', () => {
    it('文字列を渡すとp要素で表示され、typography-body12regularとbreak-wordsが適用されること', () => {
      render(<NotificationInline description="補足の説明文">見出し</NotificationInline>);
      const description = screen.getByText('補足の説明文');
      expect(description.tagName).toBe('P');
      expect(description.className).toContain('typography-body12regular');
      expect(description.className).toContain('break-words');
    });

    // undefined は no-undefined ルールにより、prop を渡さない形で確かめる
    it.each([
      ['未指定（undefined）', {}],
      ['null', { description: null }],
      ['空文字', { description: '' }],
      ['false', { description: false }],
      ['true', { description: true }],
      ['空配列', { description: [] }],
      ['falseだけの配列', { description: [false, false] }],
      ['空文字だけの配列', { description: [''] }],
    ])('description が %s のときは説明文を描画せず、p要素が見出しの1つだけであること', (_, descriptionProps) => {
      const { container } = render(<NotificationInline {...descriptionProps}>見出し</NotificationInline>);
      expect(container.querySelectorAll('p')).toHaveLength(1);
    });

    it('description に 0 を渡すと説明文として表示されること', () => {
      render(<NotificationInline description={0}>見出し</NotificationInline>);
      expect(screen.getByText('0').tagName).toBe('P');
    });

    // 空のフラグメントは要素 1 つとして数えるため、空の説明文の行が出る（制限として受け入れている）
    it('description に空のフラグメントを渡すと説明文のp要素が描画されること', () => {
      const { container } = render(<NotificationInline description={<></>}>見出し</NotificationInline>);
      expect(container.querySelectorAll('p')).toHaveLength(2);
    });

    it('見出しと説明文が同じテキスト列の中に、見出し→説明文の順で並ぶこと', () => {
      render(<NotificationInline description="補足の説明文">見出し</NotificationInline>);
      const column = getTextColumn('見出し');
      expect(column.className).toContain('flex-col');
      expect(column.className).toContain('gap-2');
      expect(column.children).toHaveLength(2);
      expect(column.children[0]).toBe(screen.getByText('見出し'));
      expect(column.children[1]).toBe(screen.getByText('補足の説明文'));
    });

    it('インライン要素を含むReactNodeを渡せること', () => {
      render(
        <NotificationInline
          description={
            <>
              詳しくは<a href="#help">ヘルプ</a>を確認してください。
              <br />
              設定は後から変更できます。
            </>
          }
        >
          見出し
        </NotificationInline>,
      );
      const link = screen.getByRole('link', { name: 'ヘルプ' });
      expect(link.closest('p')?.className).toContain('typography-body12regular');
    });

    it('descriptionを出し入れしても見出しのDOMノードが作り直されないこと', () => {
      const { rerender } = render(<NotificationInline>見出し</NotificationInline>);
      const heading = screen.getByText('見出し');

      rerender(<NotificationInline description="補足の説明文">見出し</NotificationInline>);
      expect(screen.getByText('見出し')).toBe(heading);

      rerender(<NotificationInline>見出し</NotificationInline>);
      expect(screen.getByText('見出し')).toBe(heading);
      expect(screen.queryByText('補足の説明文')).toBeNull();
    });

    it.each([['small'], ['medium']] as const)(
      'size="%s" でdescriptionありでも見出しにtypography-body13boldが適用されること',
      (size) => {
        render(
          <NotificationInline size={size} description="補足の説明文">
            見出し
          </NotificationInline>,
        );
        expect(screen.getByText('見出し').className).toContain('typography-body13bold');
      },
    );
  });

  describe('descriptionありの縦位置', () => {
    it('medium＋アイコンありでは見出しにpt-[3px]が適用され、グループにpy-[2px]が適用されないこと', () => {
      render(
        <NotificationInline state="attention" description="補足の説明文">
          見出し
        </NotificationInline>,
      );
      expect(screen.getByText('見出し').className).toContain('pt-[3px]');
      expect(getGroup('見出し').className).not.toContain('py-[2px]');
    });

    it('small＋アイコンありでは見出しにpt-[1px]、グループにpy-[2px]が適用されること', () => {
      render(
        <NotificationInline size="small" state="attention" description="補足の説明文">
          見出し
        </NotificationInline>,
      );
      expect(screen.getByText('見出し').className).toContain('pt-[1px]');
      expect(getGroup('見出し').className).toContain('py-[2px]');
    });

    it('mediumのdefaultでもdescriptionありでは高さを揃えるため見出しにpt-[3px]が適用されること', () => {
      render(<NotificationInline description="補足の説明文">見出し</NotificationInline>);
      expect(screen.getByText('見出し').className).toContain('pt-[3px]');
      expect(getGroup('見出し').className).not.toContain('py-[2px]');
    });

    it('smallのdefaultでもdescriptionありでは見出しにpt-[1px]、グループにpy-[2px]が適用されること', () => {
      render(
        <NotificationInline size="small" description="補足の説明文">
          見出し
        </NotificationInline>,
      );
      expect(screen.getByText('見出し').className).toContain('pt-[1px]');
      expect(getGroup('見出し').className).toContain('py-[2px]');
    });

    it.each([['attention'], ['default']] as const)(
      'descriptionなしのsmall（state="%s"）ではグループにpy-[2px]が適用されないこと',
      (state) => {
        render(
          <NotificationInline size="small" state={state}>
            見出し
          </NotificationInline>,
        );
        expect(getGroup('見出し').className).not.toContain('py-[2px]');
      },
    );

    it.each([['small'], ['medium']] as const)('size="%s" で説明文には下げ幅が適用されないこと', (size) => {
      render(
        <NotificationInline size={size} state="attention" description="補足の説明文">
          見出し
        </NotificationInline>,
      );
      const description = screen.getByText('補足の説明文');
      expect(description.className).not.toContain('pt-[3px]');
      expect(description.className).not.toContain('pt-[1px]');
    });
  });

  describe('descriptionとの組み合わせ', () => {
    it('descriptionありでもstateのアイコンが表示されること', () => {
      const { container } = render(
        <NotificationInline state="success" description="補足の説明文">
          見出し
        </NotificationInline>,
      );
      expect(container.querySelector('svg')).not.toBeNull();
    });

    it('descriptionありでも閉じるボタンが表示され、クリックでonClickCloseが呼ばれること', async () => {
      const user = userEvent.setup();
      const handleClickClose = vi.fn();
      render(
        <NotificationInline showClose onClickClose={handleClickClose} description="補足の説明文">
          見出し
        </NotificationInline>,
      );
      await user.click(screen.getByRole('button'));
      expect(handleClickClose).toHaveBeenCalledTimes(1);
    });

    it('variant="outline"とdescriptionを併用しても枠線のクラスが同じであること', () => {
      render(
        <NotificationInline state="warning" variant="outline" description="補足の説明文">
          見出し
        </NotificationInline>,
      );
      const wrapper = getWrapper('見出し');
      expect(wrapper.className).toContain('border-supportWarning');
      expect(wrapper.className).not.toContain('border-transparent');
    });
  });

  describe('閉じるボタン', () => {
    it('showClose未指定でボタンが表示されないこと', () => {
      render(<NotificationInline>メッセージ</NotificationInline>);
      expect(screen.queryByRole('button')).toBeNull();
    });

    it('showClose=trueでボタンが表示されること', () => {
      render(
        <NotificationInline showClose onClickClose={vi.fn()}>
          メッセージ
        </NotificationInline>,
      );
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('閉じるボタンのラッパーにメッセージとの間隔を広げるml-2が適用されること', () => {
      render(
        <NotificationInline showClose onClickClose={vi.fn()}>
          メッセージ
        </NotificationInline>,
      );
      expect((screen.getByRole('button').parentElement as HTMLElement).className).toContain('ml-2');
    });

    it('閉じるボタンのクリックでonClickCloseが呼ばれること', async () => {
      const user = userEvent.setup();
      const handleClickClose = vi.fn();
      render(
        <NotificationInline showClose onClickClose={handleClickClose}>
          メッセージ
        </NotificationInline>,
      );
      await user.click(screen.getByRole('button'));
      expect(handleClickClose).toHaveBeenCalledTimes(1);
    });
  });
});
