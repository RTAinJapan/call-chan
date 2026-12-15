# 開発

## 環境

- Node.js 26 系
- TypeScript 7 系
- Lint: [oxlint](https://oxc.rs/docs/guide/usage/linter) (型情報を使うルールは `oxlint-tsgolint` で実行)
- フォーマッタ: [oxfmt](https://oxc.rs/docs/guide/usage/formatter)
- 改行コードは LF に統一 (`.gitattributes` / `.editorconfig`)
- `.devcontainer` で VS Code の Dev Container を使える

## セットアップ

`.env.example` を `.env` にコピーし、環境変数を設定する (各変数の説明は [README](../README.md#環境変数) を参照)。

```bash
npm ci                # 依存パッケージのインストール
npm run dev           # .env を読み込んで開発サーバーを起動
npm run build         # ビルド (build/client, build/server に出力)
npm run start         # ビルド結果を起動
npm run typecheck     # 型チェック (React Router の型生成 + tsc)
npm run lint          # Lint
npm run lint:fix      # Lintの自動修正
npm run format        # フォーマット
npm run format:check  # フォーマットのチェック
npm run docker:build  # Docker イメージをローカルでビルド
```

## CI

push と Pull Request で GitHub Actions の `CI` ワークフローが実行され、format:check / lint / typecheck / build と Dockerfile のビルド確認を行う。

## リリース

GitHub Actions の `Release` ワークフローで、タグ・GitHub Release の作成と Docker イメージの push を行う。

- 以下のどちらかで実行する
  - semver のタグ (`1.2.3` / `v1.2.3` / `1.2.3-rc.1`) を push する
  - Actions の `Release` を `workflow_dispatch` で実行し、バージョンを入力する (実行したブランチの最新コミットにタグを作成する)
- Docker イメージは `linux/amd64` と `linux/arm64` の両方をビルドし、`ghcr.io/rtainjapan/call-chan` に以下のタグで push する
  - 正式版: `1.2.3`, `1.2`, `1` (0.x を除く), `latest`
  - プレリリース: `1.2.3-rc.1` のみ (`latest` は更新しない)
- 同じバージョンの Release が既に存在する場合はエラーになる
