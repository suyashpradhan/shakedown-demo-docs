# Badge

A small count, such as unread messages.

```js
import { Badge } from "shakedown-demo-ui";

createElement(Badge, { count: 120, max: 99, variant: "danger" }); // a red "99+"
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `count` | required | The number to show |
| `max` | `99` | Above this, the badge shows `max+` |
| `showZero` | `false` | A count of 0 renders nothing unless this is `true` |
| `variant` | `"neutral"` | `"primary"`, `"danger"` or `"neutral"`, the same as a button's |

The rendered element is a `<span role="status">` with a `data-variant` attribute, like a button.
