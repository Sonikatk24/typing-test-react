# Typing Test

> Check typing accuracy.

## About

A small React app. The logic is in `src/logic.js` and the interface in `src/App.jsx`. Data resets when the page reloads.

## Features

- Check typing accuracy
- React function components and `useState`
- Unit test for the core logic

## Tech stack

React 18, Vite, JavaScript, Node test runner

## Project structure

```text
typing-test-react/
├── index.html
├── package.json
├── src/
├── tests/
└── results/
```

## How to run

```bash
npm install
npm run dev
npm test
```

## Results

![Program output - screenshot](results/output-screenshot.png)

<details>
<summary>Test output</summary>

```text
TAP version 13
# Subtest: accuracy
ok 1 - accuracy
  ---
  duration_ms: 0.902255
  type: 'test'
  ...
1..1
# tests 1
# suites 0
# pass 1
# fail 0
# cancelled 0
# skipped 0
# todo 0
# duration_ms 78.097776
```

</details>

## License

MIT
