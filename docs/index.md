# Shakedown Demo UI

A small React component library: a `Button`, a `Badge`, and a theme. It exists to show how [Shakedown](https://github.com/suyashpradhan/shakedown) tests a docs site with coding agents.

## Install

The package is served from this docs site, not npm. Install it next to React:

```bash
npm install react react-dom {{SITE_URL}}/shakedown-demo-ui-1.1.0.tgz
```

It's an ES module: use `"type": "module"` in your `package.json`, or `.mjs` files.

## Use it

```js
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Button } from "shakedown-demo-ui";

const html = renderToStaticMarkup(createElement(Button, { variant: "danger" }, "Delete"));
console.log(html);
```

The components are plain React components, so JSX works the same if your project compiles it.

## Components

- [Button](button.html): actions, in three variants and three sizes.
- [Badge](badge.html): a count, capped at a maximum.
- [Theming](theming.html): colors and corner radius for every component.
