# Badge

A small count, such as unread messages.

```js
import { Badge } from "shakedown-demo-ui";

createElement(Badge, { count: 120, max: 99 }); // shows "99+"
```

## Props

| Prop | Default | Meaning |
|---|---|---|
| `count` | required | The number to show |
| `max` | `99` | Above this, the badge shows `max+` |
| `showZero` | `false` | A count of 0 renders nothing unless this is `true` |
| `tone` | `"neutral"` | `"primary"`, `"danger"` or `"neutral"`, like a button's variant |

The rendered element is a `<span role="status">` with a `data-tone` attribute.
