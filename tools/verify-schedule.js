#!/usr/bin/env node
// Checks the schedule tables baked into index.html actually deliver what the README claims.
// Run: node tools/verify-schedule.js
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const m = html.match(/var PERFECT = (\{[\s\S]*?\n\});/);
if (!m) { console.error('Could not find the PERFECT table in index.html'); process.exit(1); }
const PERFECT = eval('(' + m[1] + ')');

const EXPECT = {
  4:  { rounds: 3,  partner: [1, 1], opp: [2, 2] },
  8:  { rounds: 7,  partner: [1, 1], opp: [2, 2] },
  12: { rounds: 11, partner: [1, 1], opp: [1, 3] }
};

let failed = 0;
for (const n of Object.keys(EXPECT).map(Number)) {
  const table = PERFECT[n];
  const exp = EXPECT[n];
  const partner = Array.from({ length: n }, () => new Array(n).fill(0));
  const opp     = Array.from({ length: n }, () => new Array(n).fill(0));
  const problems = [];

  if (!table) { console.log(`n=${n}: MISSING from index.html`); failed++; continue; }
  if (table.length !== exp.rounds) problems.push(`expected ${exp.rounds} rounds, got ${table.length}`);

  table.forEach((round, r) => {
    const seen = new Set();
    round.forEach(([A, B]) => {
      [...A, ...B].forEach(p => {
        if (seen.has(p)) problems.push(`round ${r + 1}: player ${p} appears twice`);
        seen.add(p);
      });
      partner[A[0]][A[1]]++; partner[A[1]][A[0]]++;
      partner[B[0]][B[1]]++; partner[B[1]][B[0]]++;
      A.forEach(x => B.forEach(y => { opp[x][y]++; opp[y][x]++; }));
    });
    if (seen.size !== n) problems.push(`round ${r + 1}: covers ${seen.size}/${n} players`);
  });

  const pv = [], ov = [];
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { pv.push(partner[a][b]); ov.push(opp[a][b]); }
  const pMin = Math.min(...pv), pMax = Math.max(...pv);
  const oMin = Math.min(...ov), oMax = Math.max(...ov);
  if (pMin !== exp.partner[0] || pMax !== exp.partner[1])
    problems.push(`partners ${pMin}..${pMax}, expected ${exp.partner[0]}..${exp.partner[1]}`);
  if (oMin !== exp.opp[0] || oMax !== exp.opp[1])
    problems.push(`opponents ${oMin}..${oMax}, expected ${exp.opp[0]}..${exp.opp[1]}`);

  if (problems.length) { failed++; console.log(`n=${n}: FAIL\n  - ${problems.join('\n  - ')}`); }
  else console.log(`n=${n}: OK  ${exp.rounds} rounds, partners ${pMin}..${pMax}, opponents ${oMin}..${oMax}`);
}

console.log(failed ? `\n${failed} table(s) failed` : '\nAll schedule tables verified.');
process.exit(failed ? 1 : 0);
