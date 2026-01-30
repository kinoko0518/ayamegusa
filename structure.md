# あやめぐさ プロジェクト構造

## 概要
青空文庫書式の周辺ツール包括近代化プロジェクトのホームページ兼非公式Wiki。
React + Vite + TypeScriptで構築し、SSGでGitHub Pagesにデプロイ。

## ディレクトリ構造

```
ayamegusa/
├── aozora-rs/              # aozora-rs-xhtml WASMパッケージ
│   ├── aozora_rs_xhtml.js  # ESM エントリーポイント
│   ├── aozora_rs_xhtml.d.ts # 型定義
│   └── *.wasm              # WASMバイナリ
├── contents/
│   ├── pages/              # 静的ページコンテンツ（青空文庫書式）
│   │   └── toppage.txt     # トップページ追加コンテンツ
│   └── wiki/               # Wikiコンテンツ（青空文庫書式）
├── src/
│   ├── components/         # 再利用可能コンポーネント
│   │   ├── Hero.tsx        # ヒーローセクション
│   │   ├── TateWaka.tsx    # 縦書き和歌
│   │   ├── TextCard.tsx    # アニメーションテキストカード
│   │   ├── CardCarousel.tsx # カードカルーセル
│   │   └── ParsedContent.tsx # 青空文庫書式パース表示
│   ├── pages/              # ページコンポーネント
│   │   └── TopPage.tsx     # トップページ
│   ├── App.tsx             # ルートコンポーネント
│   ├── main.tsx            # エントリーポイント
│   ├── index.css           # グローバルスタイル
│   └── vite-env.d.ts       # Vite型宣言
├── index.html              # HTMLテンプレート
├── vite.config.ts          # Vite設定
├── tsconfig.json           # TypeScript設定
└── package.json            # 依存関係
```

## コンポーネント設計

### 純粋コンポーネント
- `Hero`: プロップなし、静的コンテンツのみ
- `TateWaka`: プロップなし、静的和歌表示
- `ActionButtons`: プロップなし、GitHubリンクと体験ボタンのコンテナ
- `Header`: プロップなし、青海波ロゴ付きナビゲーションヘッダ
- `TryNow`: 青空文庫書式のリアルタイムパーサー（ページ）

### 副作用を持つコンポーネント
- `TextCard`: requestAnimationFrameによるアニメーション
  - 入力: aozoraText, title, url, phaseOffset
  - 副作用: sin(t)ベースの位置アニメーション

### WASMを使用するコンポーネント
- `TextCard`, `ParsedContent`: aozora-rs-xhtmlの`convert_with_no_meta`を呼び出し

## スタイル設計

### CSS変数
```css
--bg-bottom: #fd746c;  /* グラデーション下部 */
--bg-top: #2c3e50;     /* グラデーション上部 */
--text-colour: white;   /* テキスト色 */
```

### 背景
SVGノイズフィルター + リニアグラデーションによるざらざら質感
