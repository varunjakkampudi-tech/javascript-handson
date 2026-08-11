// 23 — Debounce & Throttle: rate-limiting function calls.
// Run: node topics/23-debounce-throttle.js

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function throttle(fn, limit) {
  let waiting = false;
  return (...args) => {
    if (waiting) return;
    fn(...args);
    waiting = true;
    setTimeout(() => (waiting = false), limit);
  };
}

// Simulate rapid-fire "keystrokes" — debounce only fires once, after the burst stops
const onSearch = debounce((query) => console.log("DEBOUNCED search for:", query), 100);
["a", "ap", "app", "appl", "apple"].forEach((q, i) => setTimeout(() => onSearch(q), i * 20));
setTimeout(() => console.log("(only ONE search call should have fired, for 'apple')"), 300);

// Simulate rapid-fire "scroll events" — throttle fires at most once per window
const onScroll = throttle((pos) => console.log("THROTTLED scroll at:", pos), 100);
[0, 10, 20, 30, 40, 50].forEach((pos, i) => setTimeout(() => onScroll(pos), i * 30));
setTimeout(() => console.log("(throttle should have fired ~2 times, not 6, over 150ms)"), 400);
