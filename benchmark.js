const native = require('./index');
const fs = require('fs');

// Create a massive "Project" (5,000 files worth of code)
const massiveCode = `
import { a } from 'module-a';
export { d } from 'module-d';
`.repeat(5000); 

console.log(`--- Real World Test: 1 Massive Scan (${(massiveCode.length / 1024).toFixed(2)} KB) ---`);

console.time('JS-Regex-Single-Pass');
const jsDeps = new Set();
const JEST_RE = /\b(?:import|export)\s+(?!type(?:of)?\s+)(?:[^\'"]+\\s+from\\s+)?(['"])([^'"\`]*?)(?:\1)/g;
let match;
while ((match = JEST_RE.exec(massiveCode)) !== null) jsDeps.add(match[2]);
console.timeEnd('JS-Regex-Single-Pass');

console.time('Rust-Native-Single-Pass');
native.fastExtract(massiveCode);
console.timeEnd('Rust-Native-Single-Pass');