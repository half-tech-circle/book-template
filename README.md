# book-template

Vivliostyle を使った技術書テンプレートです。`articles/` ディレクトリに Markdown を追加するだけで、A5サイズの PDF を生成できます。

## 必要なもの

- Node.js 24.12.0
- pnpm 10.31.0

## セットアップ

```bash
# asdf を使っている場合
asdf install

# または corepack を使う
corepack enable pnpm
```

依存パッケージのインストール:

```bash
pnpm install
```

## 使い方

```bash
# プレビュー (ライブリロード付き)
pnpm dev

# PDF をビルド (dist/book-template.pdf に出力)
pnpm build

# 文章の校正チェック
pnpm lint
```

## ディレクトリ構成

```
.
├── articles/              # 原稿 (Markdown)
├── dist/                  # ビルド成果物 (PDF)
├── .github/workflows/     # GitHub Actions (push 時に自動ビルド)
├── vivliostyle.config.js  # Vivliostyle 設定
├── .textlintrc.json       # textlint 設定
├── prh.yml                # 表記ゆれルール
└── package.json
```

## 原稿の書き方

`articles/` ディレクトリに `.md` ファイルを追加してください。ファイル名のアルファベット順でページが構成されます。

## CI/CD

GitHub に push すると GitHub Actions で PDF が自動ビルドされます。ビルドされた PDF は Actions の Artifacts からダウンロードできます。

## 技術スタック

- [Vivliostyle CLI](https://vivliostyle.org/) - CSS 組版による PDF 生成
- [@vivliostyle/theme-techbook](https://github.com/vivliostyle/themes/tree/main/packages/%40vivliostyle/theme-techbook) - 技術書テーマ
- [textlint](https://textlint.github.io/) - 日本語の文章校正
- [prh](https://github.com/prh/prh) - 表記ゆれチェック

## ライセンス

MIT
