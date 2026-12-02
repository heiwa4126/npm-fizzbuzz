# npm-fizzbuzz (@heiwa4126/fizzbuzz)

npm パッケージの練習。最初は CommonJS のみで始める。

[Fizz Buzz](https://ja.wikipedia.org/wiki/Fizz_Buzz)のジェネレーター。

## インストール

```sh
npm install @heiwa4126/fizzbuzz
```

CLI として`heiwa4126-fizzbuzz`がインストールされる。

## 使用例

```javascript
const { fizzbuzz } = require("@heiwa4126/fizzbuzz");

for (const i of fizzbuzz(15)) {
	console.log(i);
}
```

output:

```text
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
```

または

```sh
npx @heiwa4126/fizzbuzz 15
# or
heiwa4126-fizzbuzz 15
```

## 開発メモ

ソースには run-scripts に

- `npm test` - Node.js 組み込みの [`node:test`](https://nodejs.org/api/test.html) によるテスト
- `npm run lint` - [biome](https://www.npmjs.com/package/@biomejs/biome) による lint
- `npm run fix` - biome による [安全な修正(Safe fixes)](https://biomejs.dev/ja/linter/#%E5%AE%89%E5%85%A8%E3%81%AA%E4%BF%AE%E6%AD%A3safe-fixes)
- `npm run lint:package` - [npm-package-json-lint](https://www.npmjs.com/package/npm-package-json-lint) による package.json の lint
- `npm run linklocal` - 自分自身のリンクを node_modules の下に作る。Python の editable mode (`pip install -e`) に相当する。多分 Linux でしか動かない

が書いてあります。

レポジトリからクローンしたら

```sh
npm i
npm run linklocal  # オプション
```

で始めて作業してください。

また数字のみの git タグ(例:"v1.0.0","v1.0.0-0"など)をつけて、
GitHub に`git push --tags`すると
GitHub Packages が生成される
GitHub Actions が書いてあります
([release-package.yml](.github/workflows/release-package.yml))。

GitHub Packages については
[GitHub Packages のクイックスタート - GitHub Docs](https://docs.github.com/ja/packages/quickstart)
を参照してください。
