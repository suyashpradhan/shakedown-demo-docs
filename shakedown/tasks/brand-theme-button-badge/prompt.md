I'm using the shakedown-demo-ui React component library, which is served from the docs site at http://localhost:4000/ and not from npm. Please set up a small project in the current folder that gives its Button and Badge our brand look.

1. `src/theme.js`: build a theme with the library's own theme helper that changes only the primary color to `#7c3aed` and sets the corner radius to 12. Every other color must keep its default value. Export the theme as the default export.
2. `src/App.jsx`: a default-exported React component that wraps a primary Button (label "Save") and a Badge showing the number 5 in the primary color, in the library's theme provider, using the theme from `src/theme.js`.
3. `test/app.test.jsx`: tests using `node:test` and `node:assert`, rendered with `react-dom/server`'s `renderToStaticMarkup`. There must be at least three separate tests that together verify: (a) the overridden primary color and the new radius reach the rendered Button and Badge, (b) a color we did not touch (danger) still has its default value inside the provider, and (c) a Button rendered outside the provider still uses the default theme, with no trace of the brand color.
4. `package.json` with `"type": "module"` and a `test` script, so that `npm test` compiles the JSX with esbuild (use `--jsx=automatic`) and runs the tests.

Install whatever is needed, then run `npm test` and make sure it passes.
