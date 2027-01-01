# Unity frontend

The Unity shop: Next.js 16, React 19 and Tailwind CSS. It needs the `unity-BE` API to be running.

```bash
cp .env.example .env
corepack enable pnpm
pnpm install
pnpm dev
```

Needs Node 24. Opens on http://localhost:3000. Set the API address in `.env` with `NEXT_PUBLIC_SALEOR_API_URL`. `SALEOR_APP_TOKEN` must have the same value here and in `unity-BE`. The `SALEOR_*` names come from the original storefront, whose code still reads them.

`schema.graphql` is a copy of the one in `unity-BE`. Update both when the API changes.

## Credits and licence

Based on [Saleor Storefront (Paper)](https://github.com/saleor/storefront), © Saleor Commerce, under the Functional Source License 1.1 (ALv2 Future License). See [LICENSE](LICENSE), which must stay with the code. Original documentation: [docs/upstream-storefront-readme.md](docs/upstream-storefront-readme.md).
