// Adds French wording from i18n/fr/additions/*.json to i18n/fr/code.json.
// Run from the project folder:  node scripts/merge-fr.mjs
// Existing entries are left as they are, so French you have corrected is never overwritten.
import {readFileSync, writeFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';

const codeFile = join('i18n', 'fr', 'code.json');
const addDir = join('i18n', 'fr', 'additions');

const code = JSON.parse(readFileSync(codeFile, 'utf8'));
let added = 0;
let kept = 0;

for (const file of readdirSync(addDir).filter((f) => f.endsWith('.json'))) {
  const extra = JSON.parse(readFileSync(join(addDir, file), 'utf8'));
  for (const [id, entry] of Object.entries(extra)) {
    if (id in code) {
      kept += 1;
    } else {
      code[id] = entry;
      added += 1;
    }
  }
}

writeFileSync(codeFile, JSON.stringify(code, null, 2) + '\n', 'utf8');
console.log(`French wording: ${added} added, ${kept} already there and left alone.`);
