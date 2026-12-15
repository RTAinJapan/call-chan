# call-chan

Discord webhook で対象のメンション宛に通知を飛ばすだけのWebアプリです。

[React Router](https://reactrouter.com/) (フレームワークモード) + [Tailwind CSS](https://tailwindcss.com/) で作られています。

## 環境変数

| 名前               | 説明                                           |
| ------------------ | ---------------------------------------------- |
| `DISCORD_WEBHOOK`  | 通知先の Discord webhook URL (必須)            |
| `DISCORD_MENTION`  | 通知に含めるメンション (例: `<@ユーザーのID>`) |
| `DISCORD_USERNAME` | webhook の送信者名を上書きする場合に指定       |
| `PORT`             | 待ち受けポート (デフォルト: `3000`)            |

ローカルで開発する場合は `.env.example` を `.env` にコピーして設定する。

## 開発

- Node.js 26 系
- TypeScript 7 系
- Lint: [oxlint](https://oxc.rs/docs/guide/usage/linter) (型情報を使うルールは `oxlint-tsgolint` で実行)
- フォーマッタ: [oxfmt](https://oxc.rs/docs/guide/usage/formatter)
- 改行コードは LF に統一 (`.gitattributes` / `.editorconfig`)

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
```

## リリース

GitHub Actions の `Release` ワークフローで、タグ・GitHub Release の作成と Docker イメージの push を行う。

- 以下のどちらかで実行する
  - semver のタグ (`1.2.3` / `v1.2.3` / `1.2.3-rc.1`) を push する
  - Actions の `Release` を `workflow_dispatch` で実行し、バージョンを入力する (実行したブランチの最新コミットにタグを作成する)
- Docker イメージは `linux/amd64` と `linux/arm64` の両方をビルドし、`ghcr.io/rtainjapan/<リポジトリ名>` に以下のタグで push する
  - 正式版: `1.2.3`, `1.2`, `1` (0.x を除く), `latest`
  - プレリリース: `1.2.3-rc.1` のみ (`latest` は更新しない)
- 同じバージョンの Release が既に存在する場合はエラーになる

## Docker で起動

`compose.yaml` の環境変数を設定して起動する。

```bash
docker compose up -d
```
