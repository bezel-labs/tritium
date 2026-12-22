# Contributing to Tritium

Thanks for helping. Issues and pull requests are welcome here.

Bezel Labs develops Tritium in a private monorepo and publishes this repository from it. That
changes nothing for you: open your pull request against `main` here as usual. After review it is
merged with a merge commit, which keeps your commits and authorship in the history, and the next
release brings it into the monorepo.

## Before you open a pull request

You need Node.js 22.13 or later.

```sh
npm install
npx playwright install chromium   # once, for the story tests
npx turbo run lint typecheck test build
```

See the [README](README.md) for the layout and for how to add a component.
