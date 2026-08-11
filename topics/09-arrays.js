// 09 — Arrays: map/filter/reduce and the mutating vs non-mutating split.
// Run: node topics/09-arrays.js

const nums = [1, 2, 3, 4];
console.log("map (double):", nums.map(n => n * 2));
console.log("filter (odd):", nums.filter(n => n % 2));
console.log("reduce (sum):", nums.reduce((acc, n) => acc + n, 0));
console.log("find (>2):", nums.find(n => n > 2));
console.log("some (>3):", nums.some(n => n > 3));
console.log("every (>0):", nums.every(n => n > 0));
console.log("flat(Infinity):", [1, [2, [3]]].flat(Infinity));

// sort() gotcha — default sort is lexicographic (string) order!
console.log("sort() default (WRONG for numbers):", [10, 2, 1].sort());
console.log("sort() with comparator (correct):", [10, 2, 1].sort((a, b) => a - b));

// reduce, traced step by step
console.log("reduce trace:");
let acc = 0;
for (const n of nums) { acc = acc + n; console.log(`  acc = ${acc}`); }

// reduce building an object — word frequency count
const counts = ["a", "b", "a"].reduce((acc, w) => {
  acc[w] = (acc[w] || 0) + 1;
  return acc;
}, {});
console.log("word counts:", counts);
