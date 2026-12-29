import type { Locale } from '../site'
import { renderHomeMessages } from './messages'

export type CommonMessages = {
  skipToContent: string
  homeLabel: string
  primaryNavigation: string
  generate: string
  prepare: string
  developers: string
  preferences: string
  menu: string
  openNavigationMenu: string
  closeNavigationMenu: string
  convert: string
  palettes: string
  languageControlLabel: string
  themeControlLabel: string
  lightThemeLabel: string
  darkThemeLabel: string
  systemThemeLabel: string
  footerNavigation: string
  footerTagline: string
  colorTool: string
  breadcrumb: string
  home: string
  notFoundTitle: string
  notFoundDescription: string
  backHome: string
}

export const commonMessages: Record<Locale, CommonMessages> = {
  en: {
    skipToContent: 'Skip to content',
    homeLabel: 'colors-cc home',
    primaryNavigation: 'Primary navigation',
    generate: 'Create',
    prepare: 'Prepare',
    developers: 'Developers',
    preferences: 'Preferences',
    menu: 'Menu',
    openNavigationMenu: 'Open navigation menu',
    closeNavigationMenu: 'Close navigation menu',
    convert: 'Convert',
    palettes: 'Tools',
    languageControlLabel: 'Language',
    themeControlLabel: 'Theme',
    lightThemeLabel: 'Light theme',
    darkThemeLabel: 'Dark theme',
    systemThemeLabel: 'Follow system theme',
    footerNavigation: 'Footer navigation',
    footerTagline: 'Deterministic SVG placeholders and color tools. Zero upload, zero account.',
    colorTool: 'Color tool',
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    notFoundTitle: 'Page not found',
    notFoundDescription: 'That address does not match a page on colors-cc.',
    backHome: 'Back to home'
  },
  zh: {
    skipToContent: '跳至正文',
    homeLabel: 'colors-cc 首页',
    primaryNavigation: '主导航',
    generate: '创作',
    prepare: '本地工具',
    developers: '开发者',
    preferences: '偏好设置',
    menu: '菜单',
    openNavigationMenu: '打开导航菜单',
    closeNavigationMenu: '关闭导航菜单',
    convert: '转换',
    palettes: '工具',
    languageControlLabel: '语言',
    themeControlLabel: '主题',
    lightThemeLabel: '亮色主题',
    darkThemeLabel: '暗色主题',
    systemThemeLabel: '跟随系统主题',
    footerNavigation: '页脚导航',
    footerTagline: '可复现的 SVG 占位图与色彩工具。无需上传，无需账户。',
    colorTool: '色彩工具',
    breadcrumb: '面包屑导航',
    home: '首页',
    notFoundTitle: '页面不存在',
    notFoundDescription: '该地址没有对应的页面。',
    backHome: '返回首页'
  },
  ja: {
    skipToContent: '本文へ移動',
    homeLabel: 'colors-cc ホーム',
    primaryNavigation: 'メインナビゲーション',
    generate: '作成',
    prepare: '画像編集',
    developers: '開発者向け',
    preferences: '表示設定',
    menu: 'メニュー',
    openNavigationMenu: 'メニューを開く',
    closeNavigationMenu: 'メニューを閉じる',
    convert: '色変換',
    palettes: 'ツール',
    languageControlLabel: '言語',
    themeControlLabel: 'テーマ',
    lightThemeLabel: 'ライトテーマ',
    darkThemeLabel: 'ダークテーマ',
    systemThemeLabel: 'システム設定に合わせる',
    footerNavigation: 'フッターナビゲーション',
    footerTagline: '同じURLで再現できるSVG画像とカラーツール。登録・アップロード不要。',
    colorTool: 'カラーツール',
    breadcrumb: 'パンくずリスト',
    home: 'ホーム',
    notFoundTitle: 'ページが見つかりません',
    notFoundDescription: 'このアドレスに対応するページはありません。',
    backHome: 'ホームへ戻る'
  }
}

export const localizeHomeHtml = renderHomeMessages
