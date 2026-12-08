# Theming

Every component reads its colors and corner radius from a theme. Without a provider they use the default theme.

```js
import { createTheme, ThemeProvider, Button } from "shakedown-demo-ui";

const theme = createTheme({ colors: { primary: "#0a7d55" }, radius: 2 });

createElement(ThemeProvider, { theme }, createElement(Button, null, "Go"));
```

- `createTheme(overrides)` returns the default theme with your overrides. `colors` is merged key by key, so you can change one color and keep the rest.
- `ThemeProvider` takes a `theme` prop and gives it to every component inside it.
- `useTheme()` returns the current theme, for your own components.

The default theme:

```js
{ colors: { primary: "#2f5bd3", danger: "#c62f3c", neutral: "#5b6170" }, radius: 6 }
```
