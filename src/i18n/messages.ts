import type { Locale } from '../site'

type Translations = readonly [string, string, string]

const defineMessages = <K extends string>(entries: Record<K, Translations>): Record<Locale, Record<K, string>> => {
  const result = { en: {}, zh: {}, ja: {} } as Record<Locale, Record<K, string>>
  for (const key of Object.keys(entries) as K[]) {
    const [en, zh, ja] = entries[key]
    result.en[key] = en
    result.zh[key] = zh
    result.ja[key] = ja
  }
  return result
}

export const escapeHtml = (value: string): string => value
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#39;')

export const scriptJson = (value: unknown): string => JSON.stringify(value)
  .replaceAll('<', '\\u003c').replaceAll('\u2028', '\\u2028').replaceAll('\u2029', '\\u2029')

export const homeMessages = defineMessages({
  title: ['Animated SVG Placeholders | colors-cc', '动态 SVG 占位图 | colors-cc', '動くSVGプレースホルダー | colors-cc'],
  description: ['One deterministic URL. Embed directly.', '固定 URL，直接嵌入。', '固定URLを、そのまま埋め込み。'],
  hero: ['Animated SVG placeholders.', '动态 SVG 占位图', '動くSVGプレースホルダー'],
  begin: ['Choose how to begin', '选择开始方式', '目的に合ったツールを選ぶ'],
  generate: ['Generate', '生成', '作成'],
  prepare: ['Prepare', '处理', '画像を編集'],
  showcaseTitle: ['Animated SVG placeholder features', '动态 SVG 占位图特性', '動くSVGプレースホルダーの特徴'],
  tools: ['Companion tools', '配套工具', '関連ツール'],
  generateDescription: ['Palettes and color formats.', '配色与色值。', '配色とカラーコード。'],
  prepareDescription: ['Compress, watermark, and arrange in your browser (no upload).', '压缩、水印、排列（浏览器本地，不上传）。', '圧縮・透かし・配置（ブラウザー内処理）。'],
  generateTools: ['Generate tools', '生成素材工具', '画像と色を作成するツール'],
  prepareTools: ['Prepare tools', '图片处理工具', '画像編集ツール'],
  placeholder: ['Placeholder', '占位图', 'プレースホルダー'],
  palette: ['Palette', '配色', '配色'],
  converter: ['Converter', '转换器', '色変換'],
  names: ['Color names', '颜色名称', 'CSS色名'],
  compress: ['Compress', '压缩', '画像を圧縮'],
  watermark: ['Watermark', '添加水印', '透かしを追加'],
  arrange: ['Arrange', '排列', '画像を配置'],
  workbench: ['Placeholder workbench', '占位图工作台', 'プレースホルダー作成'],
  livePreview: ['Live placeholder preview', '占位图实时预览', '画像プレビュー'],
  openSvg: ['Open SVG', '查看 SVG', 'SVGを開く'],
  copyUrl: ['Copy URL', '复制 URL', '画像リンクをコピー'],
  copyApiUrl: ['Copy API URL', '复制 API URL', 'APIのURLをコピー'],
  previewAlt: ['Generated gradient placeholder preview', '生成的渐变占位图预览', '作成したグラデーション画像のプレビュー'],
  controls: ['Placeholder controls', '占位图设置', '画像の設定'],
  effect: ['Effect', '效果', '効果'],
  customColors: ['Custom HEX colors', '自定义 HEX 色值', 'HEXで配色を指定'],
  colorsHint: ['2–10 six-digit HEX values', '2～10 个六位 HEX 色值', '6桁のHEXを2〜10色、カンマで区切って入力'],
  dimensions: ['Dimensions', '尺寸', '画像サイズ'],
  width: ['Width', '宽度', '幅'],
  height: ['Height', '高度', '高さ'],
  widthPixels: ['Width in pixels', '宽度（像素）', '幅（ピクセル）'],
  heightPixels: ['Height in pixels', '高度（像素）', '高さ（ピクセル）'],
  duration: ['Animation duration', '动画时长', 'アニメーションの周期'],
  label: ['Center label', '居中文字', '中央の文字'],
  optional: ['optional', '可选', '任意'],
  labelExample: ['AI-ready color', '面向 AI 的色彩', 'サンプル画像'],
  attribution: ['Show colors-cc watermark', '显示 colors-cc 水印', 'colors-cc の透かしを表示'],
  output: ['Generated output', '输出结果', 'コードと出力'],
  outputFormat: ['Output format', '输出格式', '出力形式'],
  agentPrompt: ['Agent prompt', '智能体提示词', 'AIへの指示'],
  aiTitle: ['Rule for AI agents', '给 AI 用的规则', 'AIエージェント向けルール'],
  aiDescription: ['Paste into coding tools to reference placeholder URLs directly.', '粘贴到编码工具，直接引用占位图 URL。', 'コーディング用AIに貼り、URLを直接参照させます。'],
  rule: ['For UI placeholder imagery, use https://api.colors-cc.top/placeholder directly. Encode # as %23, use 2–10 palette colors, and never fetch or re-encode the SVG.', '占位图直接使用 https://api.colors-cc.top/placeholder。# 编码为 %23，palette 用 2–10 色，勿抓取或重新编码 SVG。', 'UIのプレースホルダーは https://api.colors-cc.top/placeholder を直接使用。# は %23 にエンコード、palette は2〜10色。SVGを取得・再エンコードしないでください。'],
  copyRule: ['Copy rule', '复制规则', 'ルールをコピー'],
  resources: ['Developer docs', '开发者文档', '開発者向け資料'],
  llms: ['API summary', 'API 摘要', 'API概要'],
  openapi: ['OpenAPI spec', 'OpenAPI 规范', 'OpenAPI仕様'],
  advanced: ['Fine-tune', '精调参数', '細かく調整'],
  tune: ['Tune', '精调', '調整'],
  moreFormats: ['More formats', '更多格式', 'その他の形式'],
  sizePresets: ['Common sizes', '常用尺寸', 'よく使うサイズ'],
  square: ['Square', '方形', '正方形'],
  card: ['Card', '卡片', 'カード'],
  og: ['OG', 'OG', 'OG'],
  banner: ['Banner', '横幅', 'バナー'],
  pillarVectorTitle: ['Pure SVG motion', '纯 SVG 动画', '軽量なSVGアニメ'],
  pillarVectorDesc: ['Served from the edge. Embed directly—never re-encode.', '边缘直出，直接嵌入，勿重新编码。', 'エッジから即座に出力。再エンコード不要。'],
  pillarDeterministicTitle: ['Deterministic URL', '固定 URL', '固定URL'],
  pillarDeterministicDesc: ['Same URL always returns the same image.', '同地址，始终同画面。', '同じURLなら、いつも同じ画像。'],
  pillarParamsTitle: ['URL parameters', 'URL 即参数', 'URLで調整'],
  pillarParamsDesc: ['Control palette, size, speed, and label in the query string.', '配色、尺寸、速度、文字直接改。', '配色・サイズ・速度・文字をURLで指定。']
})

export const statusMessages = defineMessages({
  copy: ['Copy', '复制', 'コピー'],
  copied: ['Copied ✓', '已复制 ✓', 'コピー完了 ✓'],
  copyFailed: ['Copy failed. Copy manually.', '复制失败，请手动复制。', 'コピー失敗。手動でコピーしてください。'],
  close: ['Close', '关闭', '閉じる'],
  retry: ['Try again', '重试', '再試行'],
  reset: ['Restore defaults', '恢复默认', '初期設定に戻す'],
  loading: ['Loading…', '加载中…', '読み込み中…'],
  rendering: ['Rendering preview…', '正在生成预览…', 'プレビューを読み込み中…'],
  previewReady: ['Preview updated', '预览已更新', 'プレビューを更新しました'],
  previewFailed: ['Preview failed; URL is still valid to copy.', '预览失败，仍可复制 URL。', 'プレビュー失敗。URLはコピーできます。'],
  networkFailed: ['Load failed. Try again.', '加载失败，请重试。', '読み込み失敗。再試行してください。'],
  previous: ['Previous result', '上次结果', '前回の結果'],
  paletteInvalid: ['Enter 2–10 six-digit HEX colors.', '请输入 2–10 个六位 HEX 色值。', '6桁HEXを2〜10色入力してください。'],
  entryInvalid: ['Invalid color at position {position}.', '第 {position} 个颜色无效。', '{position}番目の色を確認してください。'],
  numberInvalid: ['Enter a number from {min} to {max}.', '请输入 {min}～{max} 范围内的数字。', '{min}〜{max}の数値を入力してください。'],
  textInvalid: ['Use at most {max} characters.', '文字不能超过 {max} 个字符。', '{max}文字以内で入力してください。'],
  choiceInvalid: ['Unsupported option. Pick another or reset.', '选项不可用，请重选或恢复默认。', '無効な項目です。選び直すか初期設定に戻してください。'],
  invalidDraft: ['Fix highlighted fields.', '请修正标记项。', '印の付いた項目を修正してください。'],
  formatInvalid: ['Invalid {format}. Try the example below.', '无效的 {format}，可点下方示例。', '無効な{format}です。下の例をお試しください。'],
  converting: ['Converting {format}…', '正在转换 {format}…', '{format}を変換中…'],
  converted: ['All formats synced', '已同步', '変換しました'],
  paletteReady: ['Ready · {count} colors', '已生成 {count} 种颜色', '{count}色の配色を表示しました'],
  namesCount: ['{count} colors', '{count} 个颜色', '{count}件の色名'],
  emptySearchTitle: ['No match for “{term}”', '无“{term}”匹配项', '「{term}」は見つかりません'],
  emptySearchHint: ['Check spelling or clear search.', '请检查拼写或清除搜索。', 'つづりを確認するかクリアしてください。'],
  copyFormat: ['Copy {format}', '复制 {format}', '{format}をコピー'],
  usePalette: ['Use {name} palette', '使用 {name} 配色', '{name}の配色を使用'],
  previewAlt: ['{effect} gradient placeholder preview', '{effect} 渐变占位图预览', '{effect}のグラデーション画像プレビュー'],
  outputAlt: ['Gradient placeholder', '渐变占位图', 'グラデーション画像'],
  agent: ['Create a {width}×{height} {effect} SVG placeholder using this exact URL: {url}. Embed it directly; do not fetch or re-encode it.', '使用此准确 URL 创建 {width}×{height} 的 {effect} SVG 占位图：{url}。直接嵌入，不要抓取或重新编码。', 'このURLで{width}×{height}の{effect} SVG画像を作成してください：{url}。直接埋め込み、取得や再エンコードはしないでください。']
})

export const toolMessages = defineMessages({
  converterTitle: ['Universal color converter', '通用颜色转换器', 'カラーコード変換'],
  converterDescription: ['Convert between HEX, RGB, HSL, and CMYK.', 'HEX、RGB、HSL、CMYK 实时互转。', 'HEX・RGB・HSL・CMYKを相互変換します。'],
  converterEyebrow: ['Translate · Color', '转换 · 色彩', '色の形式を変換'],
  conversionTitle: ['{from} to {to} converter', '{from} 转 {to} 转换器', '{from}から{to}への変換'],
  conversionDescription: ['Convert {from} to {to}. Edit or pick an example, then copy.', '输入 {from} 或点示例，复制 {to} 结果。', '{from}を入力して{to}に変換・コピーします。'],
  visual: ['Visual result', '颜色预览', '色のプレビュー'],
  visualHint: ['The swatch updates from any valid input format.', '输入任意有效格式的色值，色块都会随之更新。', '有効な値を入力するとプレビューが更新されます。'],
  values: ['Synchronized values', '各格式色值', '形式別の値'],
  valuesHint: ['Edit any field. Copy the representation you need.', '任意编辑一种格式，再复制所需的色值。', 'いずれかの値を編集し、必要な形式をコピーしてください。'],
  source: ['Editing source: {format}', '当前来源：{format}', '入力形式：{format}'],
  target: ['Target result', '目标结果', '変換先の結果'],
  example: ['Use example', '使用示例', '入力例を使用'],
  moreConversions: ['More conversions', '更多格式转换', '他の形式へ変換'],
  conversionLinks: ['Color conversion pages', '颜色格式转换页面', '色変換ページ'],
  paletteTitle: ['Curated palette generator', '精选配色生成器', 'テーマ別の配色'],
  paletteDescription: ['Pick a theme and copy one color or the whole palette.', '选主题，复制单色或整组配色。', 'テーマを選び、単色または配色全体をコピーします。'],
  paletteEyebrow: ['Explore · Palette', '探索 · 配色', '配色を選ぶ'],
  paletteControls: ['Palette controls', '配色设置', '配色の設定'],
  paletteHint: ['Choose a visual direction. Each theme is a curated set.', '选择配色风格，每个主题是一组精选配色。', '配色のテーマを選んでください。テーマごとに厳選した配色です。'],
  theme: ['Theme', '主题', 'テーマ'],
  copyPalette: ['Copy entire palette', '复制整组配色', '配色全体をコピー'],
  generated: ['Generated system', '生成的配色方案', '選択した配色'],
  swatchHint: ['Click any swatch to copy its HEX value.', '点击任意色块即可复制对应的 HEX 色值。', '色を選ぶとHEX値をコピーできます。'],
  generatedColors: ['Generated colors', '已生成的颜色', '配色の色一覧'],
  namesTitle: ['CSS color atlas', 'CSS 颜色图谱', 'CSS色名一覧'],
  namesPanelTitle: ['Find a color', '查找颜色', '色を探す'],
  namesDescription: ['Search CSS named colors and copy HEX values.', '搜索 CSS 标准色名并复制 HEX。', 'CSS標準色名を検索し、HEX値をコピーします。'],
  namesEyebrow: ['Reference · Color names', '参考 · 颜色名称', 'CSS色名を調べる'],
  namesHint: ['Search standard CSS names such as Tomato or Blue, or a HEX value.', '搜索 Tomato、Blue 等标准 CSS 名称或 HEX 色值。', 'TomatoやBlueなどの標準CSS色名、またはHEX値で検索できます。'],
  searchLabel: ['Search color names', '搜索颜色名称', '色名を検索'],
  searchPlaceholder: ['Try Tomato, Slate, or Blue…', '输入 Tomato、Slate 或 Blue 试试…', '例：Tomato、Slate、Blue…'],
  clear: ['Clear search', '清除搜索', '検索をクリア'],
  searchResults: ['CSS color search results', 'CSS 颜色搜索结果', 'CSS色名の検索結果'],
  fluidTitle: ['Fluid SVG studio', '流体 SVG 工作台', '動くSVGプレースホルダー'],
  fluidDescription: ['Customize palette, speed, and text to get an animated SVG placeholder URL.', '调配色、时长和文字，生成动态 SVG 占位图 URL。', '配色・周期・文字を指定し、動くSVGプレースホルダーのURLを作成。'],
  fluidEyebrow: ['Create · Motion', '创作 · 动态效果', 'アニメーション画像を作成'],
  animationControls: ['Animation controls', '动画设置', 'アニメーション設定'],
  fluidHint: ['Fine-tune a fluid SVG and get a reproducible URL.', '精细调整流体 SVG，并获得可复现的 URL。', '配色を調整して、再利用できる画像リンクを作成します。'],
  preset: ['Palette preset', '配色预设', '配色プリセット'],
  liveAnimated: ['Live animated SVG', '动态 SVG 实时预览', 'アニメーションのプレビュー'],
  animatedHint: ['Lightweight, smoothly animated, and ready to embed.', '轻量、动画流畅，可直接嵌入页面。', '軽量なSVGアニメーションを、そのまま埋め込めます。'],
  api: ['API request', 'API 请求地址', 'APIリクエスト'],
  apiHint: ['API pattern', 'API 请求示例', 'APIの呼び出し例'],
  copyRequest: ['Copy request URL', '复制请求地址', 'リクエストURLをコピー'],
  developer: ['API and developer options', 'API 与开发者选项', 'APIと開発者向け情報']
})

export const effectMessages = defineMessages({
  static: ['Static', '静态', '静止'], fluid: ['Fluid', '流动', '流動'],
  breathe: ['Breathe', '呼吸', '呼吸'], holographic: ['Holographic', '全息', 'ホログラム'],
  mesh: ['Mesh', '网格', 'メッシュ']
})
export const presetMessages = defineMessages({
  cyberpunk: ['Cyberpunk', '赛博朋克', 'サイバーパンク'],
  aurora: ['Aurora', '极光', 'オーロラ'], sunset: ['Sunset', '日落', '夕焼け'],
  ocean: ['Ocean', '海洋', '海'], candy: ['Candy', '糖果', 'キャンディ'],
  forest: ['Forest', '森林', '森'], mono: ['Monochrome', '单色', 'モノクロ']
})

export const seoMessages = defineMessages({
  browser: ['Requires a modern web browser', '需要现代浏览器', '最新のブラウザーが必要です'],
  keywords: ['color converter, palette generator, CSS color names, SVG placeholder, color API, AI agents', '颜色转换器, 配色生成器, CSS 颜色名称, SVG 占位图, 颜色 API, AI 智能体', 'カラーコード変換, 配色, CSS色名, SVGプレースホルダー, カラーAPI, AIエージェント'],
  siteDescription: ['Animated SVG placeholders and color tools.', '动态 SVG 占位图与色彩工具。', '動くSVGプレースホルダーとカラーツール。']
})
export const paletteThemeMessages = defineMessages({
  cyberpunk: ['Cyberpunk', '赛博朋克', 'サイバーパンク'],
  vaporwave: ['Vaporwave', '蒸汽波', 'ヴェイパーウェイヴ'],
  retro: ['Retro', '复古', 'レトロ'], monochrome: ['Monochrome', '单色', 'モノクロ']
})

export const formatMessage = (template: string, values: Record<string, string | number>): string =>
  template.replace(/\{(\w+)\}/g, (match, key: string) => String(values[key] ?? match))

export const renderHomeMessages = (html: string, locale: Locale): string => html.replace(
  /\{\{(home|status)\.(\w+)\}\}/g,
  (_, namespace: 'home' | 'status', key: string) => {
    const messages: Record<string, string> = namespace === 'home' ? homeMessages[locale] : statusMessages[locale]
    if (!(key in messages)) throw new Error(`Unknown ${namespace} message: ${key}`)
    return escapeHtml(messages[key])
  }
)
