I have an empty folder. Set up a small React project in it that uses the Shakedown Demo UI package (docs at http://localhost:4000/). Install it next to react and react-dom using the install method the docs site describes, and make it work with ES modules.

Write src/unread.jsx exporting a component `UnreadBadge` that takes `count` and an optional `alwaysShow`, and renders the library's Badge for an unread count, in the library's danger color. By default a count of 0 shows nothing; with `alwaysShow` it shows the 0.

Then write tests/unread.test.jsx, a test that renders UnreadBadge in jsdom (no browser here) and checks the results. `npm test` must run it, compiling the JSX if needed, and exit non-zero if any check fails. When it passes, the test must print exactly these lines, each on its own line:

150: <the text shown for count 150>
0: [empty]   (printed when count 0 renders nothing)
0 shown: <the text shown for count 0 with alwaysShow>
color: <the value of the attribute the rendered badge element uses to say which color it is, for count 150>

For example the first line starts with `150: ` followed by whatever the badge shows. Run `npm test` before you finish.
