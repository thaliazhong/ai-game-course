# Third-party notices

「游戏研习室」的原创源代码、教材正文、原创图解、封面、插件图标和功能预览图由本项目制作。

## Bundled runtime code

The standalone PWA (`web/app.js`) bundles the following packages so that the page can run offline without a CDN or a network runtime:

- **React 19.3.1** — MIT License, Copyright (c) Meta Platforms, Inc. and affiliates.
- **React DOM 19.3.1** — MIT License, Copyright (c) Meta Platforms, Inc. and affiliates.

Both packages are distributed under the MIT License. The MIT permission notice below applies to them.

For the DeepSeek Harness plugin (`client.js`), React is **not** bundled: it is provided by the running DSH client module table.

## Development-only tools (not bundled into the delivered plugin or web app)

- `esbuild` — MIT License — used for bundling.
- `playwright-core` — Apache License 2.0 — used only by the local browser test scripts.

## MIT License (React / React DOM)

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
