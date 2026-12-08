# Shakedown demo docs

The docs of a small React component library, **Shakedown Demo UI**, checked on every pull request by [Shakedown](https://github.com/suyashpradhan/shakedown).

- `package/`: the library (`Button`, `Badge`, a theme), plain JavaScript.
- `docs/`: its docs, in Markdown. `node scripts/build.mjs` builds them into `site/`, with the package as a tarball the install instructions point to.
- `shakedown/tasks/`: tasks for coding agents, written from these docs by `shakedown generate` and committed, so they run like tests.
- `.github/workflows/docs-check.yml`: on each pull request, builds the docs, runs agents on the tasks with [Shakedown's GitHub Action](https://github.com/suyashpradhan/shakedown/blob/main/docs/github-action.md), and comments with the score, why agents failed, and fixes it tested.

Run it yourself:

```bash
node scripts/build.mjs
python3 -m http.server 4000 --directory site &
npx @shakedownhq/shakedown check http://localhost:4000/ --tasks-dir
```

You need Docker and an `OPENROUTER_API_KEY` in `.env`.

This library exists only for the demo. It isn't on npm.
