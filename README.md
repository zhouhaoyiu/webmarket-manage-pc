# webmarket-manage-pc

## 安装

``` bash
pnpm install --frozen-lockfile
```

## Browser checks

Run `pnpm test:e2e` with Chrome installed, or run `pnpm exec playwright install chromium` first. The check renders the production bundle offline. It does not require a live API or submit credentials. The original starter fixtures under `test` or `tests` refer to the default Vue welcome page and are retained for reference.
