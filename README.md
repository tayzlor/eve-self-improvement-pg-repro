# `@eve/self-improvement` eval fails without `pg`

Minimal app for https://github.com/vercel/eve/issues.

`@eve/self-improvement@0.1.2` lists `pg` in `eve.extension.externalDependencies`, but `pg` is only an optional peer. The default Blob backend does not use it. `eve eval` still refuses to mount the extension.

`@vercel/blob` is also an optional peer. It is not in `externalDependencies`; `scripts/bundle-blob.mjs` inlines it, so a missing Blob package does not cause this failure.

`minimumReleaseAge: 0` is only there so pnpm can install these recent releases. It does not change which dependencies are installed.

## Reproduce

```sh
pnpm install
pnpm exec eve build --skip-sandbox-prewarm
pnpm exec eve eval --tag fast --strict
```

`eve build` exits 0. It warns `could not resolve traceInclude entry "pg"` and continues.

`eve eval` exits 1 before the eval runs:

```text
Cannot resolve extension external dependency "pg" from its mounted extension package.
```

Neither `pg` nor `@vercel/blob` is installed. `@vercel/sandbox` resolves because it is a real dependency.

Verified with eve 1.6.1, `@eve/self-improvement` 0.1.2, Node v24.22.1, and pnpm 12.18.0 on macOS arm64. The same manifest is on [vercel/eve `f96304c`](https://github.com/vercel/eve/blob/f96304c724dc9a86b0f3eeffe7ad97bfb17901c4/packages/eve-self-improvement/package.json).
