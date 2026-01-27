# Licorice Memorial CRM

Next.js (App Router) + TypeScript + Tailwind CSS + Prisma + PostgreSQL のプロジェクトです。

## 必要ツール

- **Node.js** v18 以上
- **PostgreSQL** v14 以上（ローカルで起動済みであること）
- **npm**

## セットアップ

### 1. リポジトリをクローン

```bash
git clone <repository-url>
cd licorice-memorial-crm
```

### 2. .env を作成

```bash
cp .env.example .env
```

必要に応じて `DATABASE_URL` を編集してください。デフォルトは以下です:

```
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/licorice_memorial_crm?schema=public"
```

> PostgreSQL にデータベース `licorice_memorial_crm` を事前に作成してください:
>
> ```bash
> createdb licorice_memorial_crm
> ```

### 3. 依存パッケージをインストール

```bash
npm install
```

### 4. マイグレーション実行

```bash
npx prisma migrate dev --name init
```

### 5. シード実行

```bash
npx prisma db seed
```

### 6. 開発サーバー起動

```bash
npm run dev
```

## 動作確認

### API ヘルスチェック

ブラウザまたは curl で確認:

```bash
curl http://localhost:3000/api/health
```

期待レスポンス:

```json
{
  "status": "ok",
  "db": {
    "status": "ok",
    "checkedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

### トップページ

ブラウザで `http://localhost:3000` を開くと、ヘルスチェックの結果が表示されます:

- **Health: OK** — DB 疎通が正常
- **Health: NG** — DB 疎通に問題あり

## スクリプト一覧

| コマンド | 説明 |
|---|---|
| `npm run dev` | 開発サーバー起動 |
| `npm run build` | プロダクションビルド |
| `npm run start` | プロダクションサーバー起動 |
| `npm run lint` | ESLint 実行 |
| `npm run prisma:generate` | Prisma Client 生成 |
| `npm run prisma:migrate` | マイグレーション実行 |
| `npm run prisma:seed` | シードデータ投入 |
| `npm run prisma:studio` | Prisma Studio 起動 |

## 技術スタック

- [Next.js](https://nextjs.org/) v16 (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [Prisma](https://www.prisma.io/) v7
- [PostgreSQL](https://www.postgresql.org/)
