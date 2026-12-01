import path from 'node:path';

import tailwindcss from '@tailwindcss/postcss';
import type { Root, Rule } from 'postcss';
import postcss from 'postcss';
import { beforeAll, describe, expect, it } from 'vitest';

/**
 * fill-* ブリッジ（CSS 変数）の回帰テスト（Tailwind v4）
 *
 * component-config の generate-styles.mts は、Tailwind v4 の core の fill-* を残したまま、
 * 同じ候補に --zen-icon-stroke だけを出す @utility fill-* を追加している（stroke 系アイコンへの着色ブリッジ）。
 * このテストは利用側と同じ入口（component-ui/styles.css）から CSS を実ビルドし、以下を担保する：
 * - fill-* の各形（プレーン / variant / 任意値 / opacity modifier / current / none）で、
 *   core の fill と同じ値の --zen-icon-stroke が出ること
 * - 追加の規則（--zen-icon-stroke）が core の fill の規則より後ろに並ぶこと（並び順が変わると、
 *   同じ要素に複数の fill-* が付いたときに fill と線の色で勝つクラスがずれる範囲が広がるため）
 * - .zen-stroke-icon ルール（色の指定が無いときは黒）と、図形ごとの fill: none !important / stroke 変数参照が出ること
 * - サイズ別 stroke-width の上書きが component-ui の dist の scan から出ること
 *
 * 前提: component-config と component-ui がビルド済みであること（CI は build:all の後に test を実行する）
 */

const componentUiDir = path.resolve(import.meta.dirname, '../..');

// 利用側のソースに現れる形を @source inline で与える（variant・任意値・modifier は配布 CSS の安全網では生成されない）
const CANDIDATES = [
  'hover:fill-icon01',
  'group-hover:fill-supportError',
  'fill-[#12ab34]',
  'fill-[var(--brand)]',
  'fill-red-red50/50',
  'fill-current',
  'fill-none',
].join(' ');

const buildCss = async (): Promise<Root> => {
  const input = [
    // 自動検出は使わず、styles.css の @source（component-ui の dist）と下の inline だけを対象にする
    '@import "tailwindcss" source(none);',
    '@import "../../styles.css";',
    `@source inline("${CANDIDATES}");`,
  ].join('\n');
  const result = await postcss([tailwindcss({ base: componentUiDir })]).process(input, {
    from: path.join(componentUiDir, 'src/icon/fill-bridge.virtual.css'),
  });

  return result.root;
};

let root: Root;
/** 入れ子の内側ではない規則（@layer の直下など）を出力順に並べたもの */
const topRules: Rule[] = [];

/** エスケープを外したセレクタが `.${className}` と一致する規則 */
const rulesFor = (className: string): Rule[] =>
  topRules.filter((rule) => rule.selector.replace(/\\/g, '') === `.${className}`);

/** そのクラスの規則（入れ子を含む）に出る、指定したプロパティの値をすべて集める */
const valuesOf = (className: string, prop: string): string[] => {
  const values: string[] = [];
  for (const rule of rulesFor(className)) {
    rule.walkDecls(prop, (decl) => {
      values.push(decl.value);
    });
  }

  return values;
};

beforeAll(async () => {
  root = await buildCss();
  root.walkRules((rule) => {
    if (rule.parent?.type !== 'rule') {
      topRules.push(rule);
    }
  });
}, 60_000);

describe('fill-* ブリッジ（CSS 出力）', () => {
  it.each([
    ['プレーン（配布 CSS の安全網）', 'fill-icon01', 'var(--color-icon01)'],
    ['hover variant', 'hover:fill-icon01', 'var(--color-icon01)'],
    ['group-hover variant', 'group-hover:fill-supportError', 'var(--color-supportError)'],
    ['任意値（色）', 'fill-[#12ab34]', '#12ab34'],
    ['任意値（CSS 変数）', 'fill-[var(--brand)]', 'var(--brand)'],
    ['current', 'fill-current', 'currentcolor'],
    ['none', 'fill-none', 'none'],
  ])('%s: %s で core の fill と同じ値の --zen-icon-stroke が出ること', (_label, className, expected) => {
    expect(valuesOf(className, 'fill')).toContain(expected);
    expect(valuesOf(className, '--zen-icon-stroke')).toContain(expected);
  });

  it('opacity modifier 付き fill-*/N では、core の fill の値がすべて --zen-icon-stroke にも出ること', () => {
    const fills = valuesOf('fill-red-red50/50', 'fill');
    const strokes = valuesOf('fill-red-red50/50', '--zen-icon-stroke');
    expect(fills.length).toBeGreaterThan(0);
    for (const value of fills) {
      expect(strokes).toContain(value);
    }
  });

  it('opacity modifier の行が色の行より後ろにあり、透明度付きの値で上書きされること', () => {
    const bridgeRule = rulesFor('fill-red-red50/50').find((rule) =>
      rule.some((node) => node.type === 'decl' && node.prop === '--zen-icon-stroke'),
    );
    const topLevelStrokes = (bridgeRule?.nodes ?? []).flatMap((node) =>
      node.type === 'decl' && node.prop === '--zen-icon-stroke' ? [node.value] : [],
    );
    expect(topLevelStrokes.at(-1)).toMatch(/^color-mix\(/);
  });

  it('追加の規則（--zen-icon-stroke）が core の fill の規則より後ろに並ぶこと', () => {
    for (const className of ['fill-icon01', 'fill-[#12ab34]', 'fill-[var(--brand)]', 'fill-current', 'fill-none']) {
      const rules = rulesFor(className);
      const coreIndex = rules.findIndex((rule) => rule.some((node) => node.type === 'decl' && node.prop === 'fill'));
      const bridgeIndex = rules.findIndex((rule) =>
        rule.some((node) => node.type === 'decl' && node.prop === '--zen-icon-stroke'),
      );
      expect(coreIndex, `${className} の core の規則が見つからない`).toBeGreaterThanOrEqual(0);
      expect(bridgeIndex, `${className} の追加の規則が core より前にある`).toBeGreaterThan(coreIndex);
    }
  });

  it('.zen-stroke-icon ルールが出力され、色の指定が無いときは黒になること', () => {
    const [rule] = rulesFor('zen-stroke-icon');
    expect(rule).toBeDefined();
    const ownStroke = rule?.nodes.find((node) => node.type === 'decl' && node.prop === 'stroke');
    expect(ownStroke?.type === 'decl' ? ownStroke.value : '').toBe('var(--zen-icon-stroke, black)');
  });

  it('.zen-stroke-icon の図形ごとのルールが fill: none !important と stroke 変数参照を持つこと', () => {
    const [rule] = rulesFor('zen-stroke-icon');
    const shapeRule = rule?.nodes.find((node): node is Rule => node.type === 'rule');
    expect(shapeRule?.selector).toBe('& path, & circle, & rect, & line, & polyline, & polygon, & ellipse');

    const fill = shapeRule?.nodes.find((node) => node.type === 'decl' && node.prop === 'fill');
    expect(fill?.type === 'decl' && fill.value).toBe('none');
    expect(fill?.type === 'decl' && fill.important).toBe(true);

    const stroke = shapeRule?.nodes.find((node) => node.type === 'decl' && node.prop === 'stroke');
    expect(stroke?.type === 'decl' && stroke.value).toBe('var(--zen-icon-stroke, black)');
  });

  it('stroke 系アイコンのルールに currentColor へのフォールバックが残っていないこと', () => {
    const rules = rulesFor('zen-stroke-icon');
    expect(rules.length).toBeGreaterThan(0);
    for (const rule of rules) {
      expect(rule.toString()).not.toContain('currentColor');
    }
  });

  it('サイズ別 stroke-width 上書きが出力されること（component-ui の dist の scan 経由）', () => {
    for (const width of ['2.5', '2.35', '2', '1.65', '1.4']) {
      expect(valuesOf(`[&_svg]:[stroke-width:${width}]`, 'stroke-width'), `stroke-width:${width}`).toContain(width);
    }
  });
});
