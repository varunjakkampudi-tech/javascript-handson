// 23 - Debounce & Throttle: rate-limiting function calls.
// Run: node topics/23-debounce-throttle.js

// Trailing debounce: only the last call in each burst runs.
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

// Leading-only throttle: no trailing replay. An accepted call uses its window
// even if its callback throws, and a synchronous reentrant call is suppressed.
function throttle(fn, limit) {
  let waiting = false;
  return function (...args) {
    if (waiting) return;
    waiting = true;
    setTimeout(() => (waiting = false), limit);
    return fn.apply(this, args);
  };
}

if (require.main === module) {
  const onSearch = debounce((query) => console.log("DEBOUNCED search for:", query), 100);
  ["a", "ap", "app", "appl", "apple"].forEach((q, i) => setTimeout(() => onSearch(q), i * 20));
  setTimeout(() => console.log("(only ONE search call should have fired, for 'apple')"), 300);

  const onScroll = throttle((pos) => console.log("THROTTLED scroll at:", pos), 100);
  [0, 10, 20, 30, 40, 50].forEach((pos, i) => setTimeout(() => onScroll(pos), i * 30));
  setTimeout(() => console.log("(throttle should have fired ~2 times, not 6, over 150ms)"), 400);
}

module.exports = { debounce, throttle };
