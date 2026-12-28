import crypto from 'node:crypto';
import { ORIGINAL_LETTER } from '../src/data/originalLetter.js';

const lines = ORIGINAL_LETTER.split('\n');
const sha256 = crypto.createHash('sha256').update(ORIGINAL_LETTER, 'utf8').digest('hex');

console.log('=== ORIGINAL LETTER INTEGRITY CHECK ===');
console.log('Character length :', ORIGINAL_LETTER.length);
console.log('Line count       :', lines.length);
console.log('Starts with      :', JSON.stringify(ORIGINAL_LETTER.slice(0, 40)));
console.log('Ends with        :', JSON.stringify(ORIGINAL_LETTER.slice(-40)));
console.log('SHA-256          :', sha256);

const requiredAnchors = [
  'hieeeeeee ! ',
  '31 tarik 2 tarik',
  'vaish**vi',
  '1.  coding my fav',
  '69.345 k dollar means almost  64,84,939.83',
  '11.55 31 st dec',
  '12.5  1 jan',
  'pura padhnaa pls',
];

let allPresent = true;
for (const anchor of requiredAnchors) {
  if (!ORIGINAL_LETTER.includes(anchor)) {
    console.error(`MISSING ANCHOR: ${JSON.stringify(anchor)}`);
    allPresent = false;
  }
}

if (!allPresent) {
  process.exit(1);
}
console.log('All anchor phrases verified verbatim.');
