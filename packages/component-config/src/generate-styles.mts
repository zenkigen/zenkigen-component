/* eslint-disable no-console */
// tokens のビルド出力 (dist/index.mjs) と component-theme の typography から、
// `exports["./styles"]` で公開するスタイル一式 (@theme / @utility / @source inline) を dist/ に生成する。
// build スクリプトで tsup の後に実行される（dist/index.mjs と component-theme/dist の存在が前提）。
// Node の型ストリップ機能（Node 22.6+）によりトランスパイルなしで直接実行される。
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { typography } from '@zenkigen-inc/component-theme';

import { tokens } from '../dist/index.mjs';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const distDir = join(scriptDir, '..', 'dist');

// ---- カラートークンの収集（v3 tailwind-config.ts の colors 構造を踏襲）----
const colorLines: string[] = [];
const colorNames: string[] = [];

const addColor = (name: string, value: string) => {
  colorLines.push(`  --color-${name}: ${value};`);
  colorNames.push(name);
};

// semantic tokens（tokens.tokens.<category>.<key>）→ フラット展開（bg-interactive01 等）
for (const category of Object.values(tokens.tokens)) {
  for (const [key, value] of Object.entries(category)) {
    addColor(key, value);
  }
}
// user.* → user-<key>（bg-user-red 等）
for (const [key, value] of Object.entries(tokens.user)) {
  addColor(`user-${key}`, value);
}
// primitives（tokens.colors）→ black/white はフラット、その他は <name>-<shadeKey>（bg-blue-blue50 等）
for (const [name, value] of Object.entries(tokens.colors)) {
  if (typeof value === 'string') {
    addColor(name, value);
  } else {
    for (const [shadeKey, hex] of Object.entries(value)) {
      addColor(`${name}-${shadeKey}`, hex);
    }
  }
}

// ---- fontSize / lineHeight / shadow ----
const textLines = Object.entries(tokens.fontSize).map(([k, v]) => `  --text-${k}: ${v}px;`);
const leadingLines = Object.entries(tokens.lineHeights).map(([k, v]) => `  --leading-${k}: ${v};`);
const shadowLines = Object.entries(tokens.shadow).map(([k, v]) => `  --shadow-${k}: ${v};`);

// ---- アニメーション（v3 tailwind-config.ts の keyframes / animation を踏襲）----
const animations = {
  'circular-small-move': 'circular-small-move 1.4s ease-in-out infinite',
  'circular-medium-move': 'circular-medium-move 1.4s ease-in-out infinite',
  'circular-large-move': 'circular-large-move 1.4s ease-in-out infinite',
  'toast-in': 'toast-in 0.25s cubic-bezier(.11, .57, .14, 1)',
  'toast-out': 'toast-out 0.25s cubic-bezier(0, .14, .75, 1)',
};
const animateLines = Object.entries(animations).map(([k, v]) => `  --animate-${k}: ${v};`);

const keyframesCss = `@keyframes circular-small-move {
  0% {
    stroke-dasharray: 1px, 100px;
    stroke-dashoffset: 0px;
    transform: rotate(0deg);
  }
  50% {
    stroke-dasharray: 50px, 100px;
    stroke-dashoffset: -8px;
  }
  100% {
    stroke-dasharray: 50px, 100px;
    stroke-dashoffset: -64px;
    transform: rotate(360deg);
  }
}
@keyframes circular-medium-move {
  0% {
    stroke-dasharray: 1px, 200px;
    stroke-dashoffset: 0px;
    transform: rotate(0deg);
  }
  50% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -15px;
  }
  100% {
    stroke-dasharray: 100px, 200px;
    stroke-dashoffset: -125px;
    transform: rotate(360deg);
  }
}
@keyframes circular-large-move {
  0% {
    stroke-dasharray: 1px, 400px;
    stroke-dashoffset: 0px;
    transform: rotate(0deg);
  }
  50% {
    stroke-dasharray: 200px, 400px;
    stroke-dashoffset: -30px;
  }
  100% {
    stroke-dasharray: 200px, 400px;
    stroke-dashoffset: -250px;
    transform: rotate(360deg);
  }
}
@keyframes toast-in {
  from {
    opacity: 0;
    transform: translate3d(-10%, 0, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}
@keyframes toast-out {
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
  to {
    opacity: 0;
    transform: translate3d(-50%, 0, 0);
  }
}`;

// ---- z-index（v3 zIndex を踏襲。auto は v4 組込みのため除外）----
const zIndex = {
  hide: -1,
  base: 0,
  badge: 10,
  header: 100,
  dropdown: 300,
  overlay: 1000,
  modal: 1100,
  popover: 1150,
  preloader: 1200,
  toast: 1300,
  tooltip: 1400,
};
const zUtilities = Object.entries(zIndex)
  .map(([k, v]) => `@utility z-${k} {\n  z-index: ${v};\n}`)
  .join('\n');

// ---- typography（component-theme の typography 文字列を @apply）----
const typographyUtilities = Object.values(typography)
  .flatMap((group) => Object.entries(group))
  .map(([key, value]) => `@utility typography-${key} {\n  @apply ${value};\n}`)
  .join('\n');

// ---- fill-<ColorToken>（Icon が fill-${color} を動的生成するため @source inline で列挙）----
// 利用側ソースには現れないため、dist スキャンでは検出されない。配布 CSS 側で安全網を張る。
const fillInline = `@source inline("fill-{${colorNames.join(',')}}");`;

// ---- stroke 系アイコン（lucide 由来）の着色ブリッジ ----
// v1 は tailwind-config.ts で core の fill を無効にし、fill-* を「fill + --zen-icon-stroke」の 1 規則で作り直している。
// v4 の @utility fill-* は core の fill-* を置き換えず、同じ候補に別の規則として追加される。
// そのため fill は core に任せ、ここでは --zen-icon-stroke だけを core の fill と同じ値で出す。
// - fill を追加の規則に入れない: 入れると core と同じグループで宣言の多い方が先に並び、追加の規則が core より前に来て、
//   同じ要素に複数の fill-* が付いたときに fill と線の色で勝つクラスがずれる。変数だけなら追加の規則は core の後ろに並ぶ
// - 任意値は core と同じく何でも受け付ける（fill-[#hex]・fill-[var(--x)] など）
// - 透明度の行は modifier があるときだけ出る。後ろに置いて色の行を上書きさせる
// - fill-current は core が currentcolor を出すため、関数型ではなく静的な utility で同じ値にする
// 制限: 同じ要素に透明度付きの fill-*（fill-x/50 など）と別の fill-* が付くと、追加の規則では宣言の多い透明度付きが前に並ぶため、
//   fill と線の色で勝つクラスがずれることがある（利用は 0 件のため対応しない。仕様書に記載）
// zen-stroke-icon は component-icons の生成物にあり、component-ui/styles.css の @source（component-ui の dist）では
// 検出されないため @source inline で必ず出す。
const strokeIconBridge = `@utility fill-* {
  --zen-icon-stroke: --value(--color-*, [*], 'none');
  --zen-icon-stroke: --alpha(--value(--color-*, [*]) / --modifier([percentage], integer)%);
}

@utility fill-current {
  --zen-icon-stroke: currentcolor;
}

@utility zen-stroke-icon {
  stroke: var(--zen-icon-stroke, black);
  & path, & circle, & rect, & line, & polyline, & polygon, & ellipse {
    fill: none !important;
    stroke: var(--zen-icon-stroke, black);
  }
}

@source inline("zen-stroke-icon");`;

// ---- theme.css ----
const themeCss = `@theme {
  --font-sans: Arial, 'Noto Sans JP', sans-serif;

  --radius-button: 0.25rem;

${colorLines.join('\n')}

${textLines.join('\n')}

${leadingLines.join('\n')}

${shadowLines.join('\n')}

${animateLines.join('\n')}
}

${keyframesCss}
`;

// ---- utilities.css ----
const utilitiesCss = `${zUtilities}

@utility field-sizing-content {
  field-sizing: content;
}

${typographyUtilities}

${fillInline}

${strokeIconBridge}
`;

// ---- index.css（エントリ）----
const indexCss = `@import './theme.css';\n@import './utilities.css';\n`;

writeFileSync(join(distDir, 'theme.css'), themeCss);
writeFileSync(join(distDir, 'utilities.css'), utilitiesCss);
writeFileSync(join(distDir, 'index.css'), indexCss);

console.log(
  `[generate-styles] dist/{theme,utilities,index}.css を生成（colors: ${colorNames.length}, typography: ${
    Object.values(typography).flatMap((g) => Object.keys(g)).length
  }）`,
);
