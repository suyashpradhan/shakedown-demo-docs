# Button

A button for actions.

```js
import { Button } from "shakedown-demo-ui";

createElement(Button, { variant: "primary", size: "lg", onClick: save }, "Save");
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `variant` | `"primary"` | `"primary"`, `"danger"` or `"neutral"`: the button's color |
| `size` | `"md"` | `"sm"`, `"md"` or `"lg"` |
| `disabled` | `false` | Greys the button out and ignores clicks |
| `onClick` | none | Called with the click event |

The rendered element is a `<button type="button">` with `data-variant` and `data-size` attributes, so tests can find it by variant.

An unknown `variant` or `size` throws an error that lists the allowed values.

## Testing a button

Render it with `react-dom/server` and check the markup:

```js
const html = renderToStaticMarkup(createElement(Button, { size: "sm" }, "OK"));
// <button type="button" data-variant="primary" data-size="sm" ...>OK</button>
```

## Disabled buttons

A disabled button keeps its variant's color at half opacity, and never calls `onClick`. Screen readers still announce it, as "dimmed" or "unavailable":

```js
createElement(Button, { variant: "danger", disabled: true }, "Delete");
// <button type="button" disabled="" data-variant="danger" ...>Delete</button>
```
