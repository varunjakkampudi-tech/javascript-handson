# JavaScript Hands-On

Runnable, topic-by-topic companion code for the [JavaScript guide](https://varunjakkampudi-tech.github.io/training/javascript.html) in the [Tech Learning Library](https://github.com/varunjakkampudi-tech/training). Most numbered files in `topics/` are standalone Node.js lessons. The ES module lesson
has a companion module, and topics 30–32 use a separate browser harness.

## Quick start

Use Node.js 22 or 24 for parity with CI. There are no npm dependencies to install.

```sh
npm run closures
npm run event-loop
```

The closures lesson starts with `Hi, Aria` and prints `Counter value: 3`. Predict how
the total changes when you modify one counter input, then rerun the lesson. The
event-loop script's opening puzzle prints its numbered lines in order 1, 4, 3, 2:
two synchronous calls, then the Promise callback, then the timer.

## How the examples run

The CLI lessons run independently. The browser lesson does not start a Node
backend: a loopback static server delivers HTML and the worker script, then the
browser runs both.

```mermaid
flowchart LR
    A["CLI lesson"] --> B["Node.js process"]
    B --> C["Terminal output"]
    D["Browser lesson over loopback HTTP"] --> E["browser.html: page thread"]
    E --> F["DOM clicks, storage and cookie examples"]
    E -->|"postMessage({ n: 35 })"| G["worker.js: worker thread"]
    G -->|"postMessage(9227465)"| E
    E --> H["DevTools Console"]
```

### Run the browser lesson

With Python 3, run this from the repository root. Use loopback HTTP rather than
opening the HTML as a file, so storage and worker loading have a consistent
origin in the browser.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory topics
```

Open [the local browser lesson](http://127.0.0.1:8000/browser.html) and open
DevTools → Console. Look for `localStorage theme: dark`,
`sessionStorage draft: unsaved text` and `Worker computed fib(35): 9227465`.
Click **Item 2** to see `Clicked item: Item 2`. Stop the server with Ctrl+C
when finished. The page stores only sample values at this local origin.

### Run the checks

```sh
npm test
npm run bank-system
node topics/34-advanced-async-patterns.js
```

[CI](.github/workflows/quality.yml) runs all three commands on Node.js 22 and 24.
The tests cover cancellation, fetch timeouts, Promise aggregation, rate limiting
and bank-system boundaries. The async lesson demonstrates retry, bounded
concurrency and cancellation using [Node's promise timer](https://nodejs.org/api/timers.html#timerspromisessettimeoutdelay-value-options);
an aborted wait rejects with `AbortError`, while `signal.reason` holds the supplied
reason. `mapLimit` rejects invalid limits, starts no more workers than the input
needs, and returns results in input order even if work finishes out of order.
A worker failure rejects the returned promise but does not cancel other
worker loops; cancellation requires a separate design. Hosted CI does not
exercise the browser lesson.

## Topics

| # | File | Topic |
|---|------|-------|
| 01 | [`01-overview.js`](topics/01-overview.js) | What JS is, where it runs |
| 02 | [`02-how-js-runs.js`](topics/02-how-js-runs.js) | Parse → compile → execute, JIT |
| 03 | [`03-execution-context.js`](topics/03-execution-context.js) | Call stack, execution contexts |
| 04 | [`04-hoisting-tdz.js`](topics/04-hoisting-tdz.js) | Hoisting, var/let/const, TDZ |
| 05 | [`05-scope-lexical.js`](topics/05-scope-lexical.js) | Scope chain, lexical scope |
| 06 | [`06-closures.js`](topics/06-closures.js) | Closures, the classic loop bug |
| 07 | [`07-types-coercion.js`](topics/07-types-coercion.js) | Primitives, coercion, truthy/falsy |
| 08 | [`08-objects.js`](topics/08-objects.js) | Object literals, descriptors, iteration |
| 09 | [`09-arrays.js`](topics/09-arrays.js) | map/filter/reduce and friends |
| 10 | [`10-strings.js`](topics/10-strings.js) | String methods, tagged templates |
| 11 | [`11-this-call-apply-bind.js`](topics/11-this-call-apply-bind.js) | `this` binding rules |
| 12 | [`12-prototypes-inheritance.js`](topics/12-prototypes-inheritance.js) | Prototype chain |
| 13 | [`13-classes-oop.js`](topics/13-classes-oop.js) | ES6 classes, private fields |
| 14 | [`14-callbacks-promises.js`](topics/14-callbacks-promises.js) | Callback hell → Promises |
| 15 | [`15-async-await.js`](topics/15-async-await.js) | async/await, parallel vs sequential |
| 16 | [`16-event-loop.js`](topics/16-event-loop.js) | Microtasks vs macrotasks |
| 17 | [`17-fetch-ajax.js`](topics/17-fetch-ajax.js) | fetch, body deadlines, [canceling unused response bodies](https://github.com/nodejs/undici#garbage-collection) |
| 18 | [`18-generators-iterators.js`](topics/18-generators-iterators.js) | function*, custom iterables |
| 19 | [`19-es6-features.js`](topics/19-es6-features.js) | Destructuring, spread/rest, optional chaining |
| 20 | [`20-modules.mjs`](topics/20-modules.mjs) + [`20-modules-lib.mjs`](topics/20-modules-lib.mjs) | ES modules import/export |
| 21 | [`21-collections.js`](topics/21-collections.js) | Map, Set, WeakMap, WeakSet |
| 22 | [`22-functional-patterns.js`](topics/22-functional-patterns.js) | Currying, composition, memoization |
| 23 | [`23-debounce-throttle.js`](topics/23-debounce-throttle.js) | Trailing debounce and leading-only throttle; preserves method receivers |
| 24 | [`24-deep-shallow-copy.js`](topics/24-deep-shallow-copy.js) | Copying objects correctly |
| 25 | [`25-polyfills.js`](topics/25-polyfills.js) | Array holes in map and filter, partial application and Promise.all |
| 26 | [`26-regex.js`](topics/26-regex.js) | Regular expressions |
| 27 | [`27-error-handling.js`](topics/27-error-handling.js) | try/catch/finally, custom errors |
| 28 | [`28-json-serialization.js`](topics/28-json-serialization.js) | JSON.stringify/parse, replacer, field-specific Date decoding |
| 29 | [`29-garbage-collection-memory.js`](topics/29-garbage-collection-memory.js) | Memory leak patterns & fixes |
| 30–32 | [`browser.html`](topics/browser.html) + [`worker.js`](topics/worker.js) | DOM and browser APIs, web storage and cookies, dedicated workers |
| 33 | [`33-v8-internals.js`](topics/33-v8-internals.js) | Hidden classes, inline caching |
| 34 | [`34-advanced-async-patterns.js`](topics/34-advanced-async-patterns.js) | Retry, concurrency limits, cancellation |
| 35 | [`35-object-descriptors.js`](topics/35-object-descriptors.js) | defineProperty, getters/setters |
| 36 | [`36-proxy-reflect.js`](topics/36-proxy-reflect.js) | Proxy traps, Reflect |
| 37 | [`37-symbols.js`](topics/37-symbols.js) | Symbol, well-known symbols |
| 38 | [`38-machine-coding.js`](topics/38-machine-coding.js) | flatten, Promise.all, deep clone from scratch |
| 39 | [`39-prototype-report-card.js`](topics/39-prototype-report-card.js) | Applied prototype pattern: student report card, validation, grading |
| 40 | [`40-multilevel-inheritance-project.js`](topics/40-multilevel-inheritance-project.js) | 3-level prototypal inheritance: Person → Employee → Manager |
| 41 | [`41-bank-system-classes.js`](topics/41-bank-system-classes.js) | Applied ES6 classes: private fields, statics, extending `Array` |
