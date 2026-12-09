# JavaScript Hands-On

Runnable, topic-by-topic companion code for the [JavaScript guide](https://varunjakkampudi-tech.github.io/training/javascript.html) in the [Tech Learning Library](https://github.com/varunjakkampudi-tech/training). Every file in `topics/` is a standalone, runnable example of one topic — read the code, run it, tweak it.

## Quick start

Use a current Node.js LTS release. These examples have no dependencies to install.

```sh
node topics/06-closures.js
npm run event-loop
```

The closures example starts with `Hi, Aria` and prints `Counter value: 3`. Change the counter inputs, predict the result, and rerun the example. The [package scripts](package.json) also cover prototypes, classes, and the small applied exercises at the end of the list.

Browser APIs do not run in Node. The repository ships [the worker script](topics/worker.js), but no browser harness; use the linked JavaScript guide for the surrounding browser exercises. The applied bank-system example also has boundary tests using Node's built-in test runner:

```sh
npm test
npm run bank-system
```

The CI workflow runs both commands plus the standalone advanced async lesson
on Node.js 22 and 24. Run `node topics/34-advanced-async-patterns.js` locally
to see retry, concurrency limits and cancellation. The cancellation example
uses [Node's promise timer](https://nodejs.org/api/timers.html#timerspromisessettimeoutdelay-value-options):
an aborted wait rejects with `AbortError`, and the original signal reason
is available as `signal.reason`.

## Topics

| # | File | Topic |
|---|------|-------|
| 01 | `overview.js` | What JS is, where it runs |
| 02 | `how-js-runs.js` | Parse → compile → execute, JIT |
| 03 | `execution-context.js` | Call stack, execution contexts |
| 04 | `hoisting-tdz.js` | Hoisting, var/let/const, TDZ |
| 05 | `scope-lexical.js` | Scope chain, lexical scope |
| 06 | `closures.js` | Closures, the classic loop bug |
| 07 | `types-coercion.js` | Primitives, coercion, truthy/falsy |
| 08 | `objects.js` | Object literals, descriptors, iteration |
| 09 | `arrays.js` | map/filter/reduce and friends |
| 10 | `strings.js` | String methods, tagged templates |
| 11 | `this-call-apply-bind.js` | `this` binding rules |
| 12 | `prototypes-inheritance.js` | Prototype chain |
| 13 | `classes-oop.js` | ES6 classes, private fields |
| 14 | `callbacks-promises.js` | Callback hell → Promises |
| 15 | `async-await.js` | async/await, parallel vs sequential |
| 16 | `event-loop.js` | Microtasks vs macrotasks |
| 17 | `fetch-ajax.js` | fetch, AbortController |
| 18 | `generators-iterators.js` | function*, custom iterables |
| 19 | `es6-features.js` | Destructuring, spread/rest, optional chaining |
| 20 | `modules.mjs` + `modules-lib.mjs` | ES modules import/export |
| 21 | `collections.js` | Map, Set, WeakMap, WeakSet |
| 22 | `functional-patterns.js` | Currying, composition, memoization |
| 23 | `debounce-throttle.js` | Trailing debounce and leading-only throttle; preserves method receivers |
| 24 | `deep-shallow-copy.js` | Copying objects correctly |
| 25 | `polyfills.js` | Implementing map/bind/Promise.all yourself |
| 26 | `regex.js` | Regular expressions |
| 27 | `error-handling.js` | try/catch/finally, custom errors |
| 28 | `json-serialization.js` | JSON.stringify/parse, replacer/reviver |
| 29 | `garbage-collection-memory.js` | Memory leak patterns & fixes |
| 30–32 | [`worker.js`](topics/worker.js) | Browser topics; use the guide for DOM and storage setup |
| 33 | `v8-internals.js` | Hidden classes, inline caching |
| 34 | `advanced-async-patterns.js` | Retry, concurrency limits, cancellation |
| 35 | `object-descriptors.js` | defineProperty, getters/setters |
| 36 | `proxy-reflect.js` | Proxy traps, Reflect |
| 37 | `symbols.js` | Symbol, well-known symbols |
| 38 | `machine-coding.js` | flatten, Promise.all, deep clone from scratch |
| 39 | `prototype-report-card.js` | Applied prototype pattern: student report card, validation, grading |
| 40 | `multilevel-inheritance-project.js` | 3-level prototypal inheritance: Person → Employee → Manager |
| 41 | `bank-system-classes.js` | Applied ES6 classes: private fields, statics, extending `Array` |
