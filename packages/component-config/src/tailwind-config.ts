import { typography } from '@zenkigen-inc/component-theme';
import flattenColorPaletteModule from 'tailwindcss/lib/util/flattenColorPalette';
import toColorValueModule from 'tailwindcss/lib/util/toColorValue';
import plugin from 'tailwindcss/plugin';

import { tokens } from './tokens/tokens';

// tailwindcss/lib/* は CJS。読み込まれ方（CJS require / ESM import）で default の解決が変わるため両対応する
const interopDefault = <T>(module: T): T => (module as { default?: T }).default ?? module;
const flattenColorPalette = interopDefault(flattenColorPaletteModule);
const toColorValue = interopDefault(toColorValueModule);

const {
  tokens: {
    text,
    link,
    border,
    background,
    icon,
    interactive,
    field,
    focus,
    hover,
    active,
    selected,
    disabled,
    support,
  },
  colors,
} = tokens;

export const tailwindConfig = {
  theme: {
    extend: {
      fontFamily: {
        sans: "Arial, 'Noto Sans JP', sans-serif",
      },
      colors: {
        user: tokens.user,
        ...text,
        ...link,
        ...border,
        ...background,
        ...icon,
        ...interactive,
        ...field,
        ...focus,
        ...hover,
        ...active,
        ...selected,
        ...disabled,
        ...support,
        ...colors,
      },
      fontSize: tokens.fontSize,
      lineHeight: tokens.lineHeights,
      borderRadius: {
        button: '.25rem',
      },
      boxShadow: {
        modalShadow: tokens.shadow.modalShadow,
        floatingShadow: tokens.shadow.floatingShadow,
        layoutShadow: tokens.shadow.layoutShadow,
      },
      keyframes: {
        'circular-small-move': {
          '0%': {
            strokeDasharray: '1px, 100px',
            strokeDashoffset: '0px',
            transform: 'rotate(0deg)',
          },
          '50%': {
            strokeDasharray: '50px, 100px',
            strokeDashoffset: '-8px',
          },
          '100%': {
            strokeDasharray: '50px, 100px',
            strokeDashoffset: '-64px',
            transform: 'rotate(360deg)',
          },
        },
        'circular-medium-move': {
          '0%': {
            strokeDasharray: '1px, 200px',
            strokeDashoffset: '0px',
            transform: 'rotate(0deg)',
          },
          '50%': {
            strokeDasharray: '100px, 200px',
            strokeDashoffset: '-15px',
          },
          '100%': {
            strokeDasharray: '100px, 200px',
            strokeDashoffset: '-125px',
            transform: 'rotate(360deg)',
          },
        },
        'circular-large-move': {
          '0%': {
            strokeDasharray: '1px, 400px',
            strokeDashoffset: '0px',
            transform: 'rotate(0deg)',
          },
          '50%': {
            strokeDasharray: '200px, 400px',
            strokeDashoffset: '-30px',
          },
          '100%': {
            strokeDasharray: '200px, 400px',
            strokeDashoffset: '-250px',
            transform: 'rotate(360deg)',
          },
        },
        'toast-in': {
          from: {
            opacity: 0,
            transform: 'translate3d(-10%, 0, 0)',
          },
          to: {
            opacity: 1,
            transform: 'translate3d(0, 0, 0)',
          },
        },
        'toast-out': {
          from: {
            opacity: 1,
            transform: 'translate3d(0, 0, 0)',
          },
          to: {
            opacity: 0,
            transform: 'translate3d(-50%, 0, 0)',
          },
        },
      },
      animation: {
        'circular-small-move': 'circular-small-move 1.4s ease-in-out infinite',
        'circular-medium-move': 'circular-medium-move 1.4s ease-in-out infinite',
        'circular-large-move': 'circular-large-move 1.4s ease-in-out infinite',
        'toast-in': 'toast-in 0.25s cubic-bezier(.11, .57, .14, 1)',
        'toast-out': 'toast-out 0.25s cubic-bezier(0, .14, .75, 1)',
      },
      zIndex: {
        hide: -1,
        auto: 'auto',
        base: 0,
        badge: 10,
        header: 100,
        dropdown: 300,
        popover: 1150,
        overlay: 1000,
        modal: 1100,
        preloader: 1200,
        toast: 1300,
        tooltip: 1400,
      },
    },
  },
  safelist: [
    // buttonColors の全クラスを明示的にリストアップ
    'border-interactive01',
    'bg-interactive01',
    'text-textOnColor',
    'hover:bg-hover01',
    'hover:border-hover01',
    'active:bg-active01',
    'active:border-active01',
    'disabled:bg-disabled01',
    'disabled:border-disabled01',
    'bg-selectedUi',
    'text-interactive01',
    'border-supportDanger',
    'bg-supportDanger',
    'hover:bg-hoverDanger',
    'hover:border-hoverDanger',
    'active:bg-activeDanger',
    'active:border-activeDanger',
    'bg-supportDangerLight',
    'text-supportDanger',
    'border-uiBorder02',
    'bg-uiBackground01',
    'text-interactive02',
    'hover:bg-hover02',
    'active:bg-active02',
    'disabled:border-uiBorder01',
    'disabled:text-disabled01',
    'border-transparent',
    'hover:border-hover02',
    'active:border-active02',
    'disabled:text-disabled01',
    'active:bg-red-red20',
    // tagColors
    'text-textOnColor',
    'bg-supportError',
    'bg-supportSuccess',
    'bg-supportWarning',
    'bg-supportDanger',
    'bg-user-red',
    'bg-user-pink',
    'bg-user-purple',
    'bg-user-turquoise',
    'bg-user-royalBlue',
    'bg-user-blue',
    'bg-user-aquamarine',
    'bg-user-yellowGreen',
    'bg-user-yellow',
    'bg-user-orange',
    'bg-supportInfo',
    'text-text01',
    'bg-supportErrorLight',
    'bg-supportSuccessLight',
    'bg-supportWarningLight',
    'bg-supportDangerLight',
    'bg-user-redLight',
    'bg-user-pinkLight',
    'bg-user-purpleLight',
    'bg-user-turquoiseLight',
    'bg-user-royalBlueLight',
    'bg-user-blueLight',
    'bg-user-aquamarineLight',
    'bg-user-yellowGreenLight',
    'bg-user-yellowLight',
    'bg-user-orangeLight',
    'bg-supportInfoLight',
    // textInput / textArea (text variant)
    'placeholder:text-supportErrorLight',
    // selectColors
    'border-uiBorder02',
    'bg-uiBackground01',
    'text-interactive02',
    'hover:bg-hover02',
    'active:bg-active02',
    'disabled:border-uiBorder01',
    'disabled:text-disabled01',
    'border-interactive01',
    'bg-selectedUi',
    'text-interactive01',
    'border-transparent',
    'border-supportError',
    'bg-uiBackgroundError',
    'text-supportError',
    // fill-* (Icon の color / accentColor で任意の ColorToken を指定可能にするため)
    { pattern: /^fill-/ },
    // stroke 系アイコン（lucide 由来）の着色ブリッジとサイズ別 stroke-width 上書き
    'zen-stroke-icon',
    '[&_svg]:[stroke-width:2.5]',
    '[&_svg]:[stroke-width:2.35]',
    '[&_svg]:[stroke-width:2]',
    '[&_svg]:[stroke-width:1.65]',
    '[&_svg]:[stroke-width:1.4]',
    // userColors (Avatar用)
    'bg-user-red',
    'bg-user-pink',
    'bg-user-purple',
    'bg-user-turquoise',
    'bg-user-royalBlue',
    'bg-user-blue',
    'bg-user-aquamarine',
    'bg-user-yellowGreen',
    'bg-user-yellow',
    'bg-user-orange',
  ],
  // fill-* は下の plugin で再定義する（CSS 変数ブリッジ）。core 実装は二重定義を避けるため無効化する
  corePlugins: {
    fill: false,
  },
  plugins: [
    plugin(({ addUtilities, addComponents, matchUtilities, theme }) => {
      // CSS 変数ブリッジ: core の fill plugin と同一シグネチャで fill-* を再定義し、
      // fill に加えて --zen-icon-stroke を併出力する。CSS 変数は DOM を継承するため、
      // fill-* がどの要素に付いていても stroke 系アイコン（lucide 由来）に同じ色が届く
      matchUtilities(
        {
          fill: (value) => ({
            fill: toColorValue(value),
            '--zen-icon-stroke': toColorValue(value),
          }),
        },
        { values: flattenColorPalette(theme('fill')), type: ['color', 'any'] },
      );
      addUtilities({
        '.zen-stroke-icon': {
          // 色の指定（color / className / 親の fill-*）が無いときは黒。fill 系アイコンの既定（SVG の fill の初期値）と揃え、
          // stroke 系に差し替えたアイコンだけが文字色（currentColor）になる不揃いを避ける
          stroke: 'var(--zen-icon-stroke, black)',
          // 図形ごとに宣言する:
          // - fill: none !important … 利用側が svg / path に直接 fill-* を当てても塗られないようにする
          //   （lucide の root の fill="none" は presentation attribute のため、どの CSS 宣言にも負ける）
          // - stroke を図形のスコープで解決する … path 自身に置かれた fill-*（accentColor の fill-* を含む）が出す
          //   --zen-icon-stroke をその path の線に使う。svg や親に置かれた値は継承で届く
          // lucide 由来の図形は線のみ（塗りを使う図形は無い）ため、fill を一律に消しても形は崩れない
          '& path, & circle, & rect, & line, & polyline, & polygon, & ellipse': {
            fill: 'none !important',
            stroke: 'var(--zen-icon-stroke, black)',
          },
        },
      });
      addUtilities({
        '.field-sizing-content': {
          fieldSizing: 'content',
        },
      });
      addComponents(
        Object.entries(typography).reduce(
          (acc, [, innerObj]) => (
            Object.entries(innerObj).forEach(
              ([innerKey, value]) => (acc[`.typography-${innerKey}`] = { [`@apply ${value}`]: {} }),
            ),
            acc
          ),
          // eslint-disable-next-line @typescript-eslint/no-empty-object-type
          {} as Record<string, Record<string, {}>>,
        ),
      );
    }),
  ],
};
