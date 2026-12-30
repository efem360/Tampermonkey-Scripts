import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const sourceURL = new URL('../Instagram/efem360_Remove_Bold_Font/efem360-Instagram-Remove-Bold-Font.js', import.meta.url);
const source = readFileSync(sourceURL, 'utf8');
const metadata = Object.fromEntries([...source.matchAll(/^\/\/ @(\S+)\s+(.+)$/gm)].filter(m => m[1] !== 'match').map(m => [m[1], m[2]]));

function fixture(readyState = 'loading', useGM = true, useHead = true) {
  const styles = [], listeners = new Map(), managerCSS = [];
  const root = { appendChild(node) { styles.push(node); return node; } };
  const document = {
    readyState, head: useHead ? root : null, documentElement: root,
    createElement(tag) { assert.equal(tag, 'style'); return { tagName: tag }; },
    getElementById(id) { return styles.find(s => s.id === id) || null; },
    addEventListener(type, listener, options) { assert.equal(type, 'DOMContentLoaded'); assert.equal(options.once, true); listeners.set(type, listener); }
  };
  const sandbox = { document };
  if (useGM) sandbox.GM_addStyle = css => managerCSS.push(css);
  return { styles, managerCSS, listeners, run() { runInNewContext(source, sandbox); }, ready() {
    const listener = listeners.get('DOMContentLoaded'); listeners.delete('DOMContentLoaded'); listener?.();
  } };
}
const assertStyle = css => {
  assert.match(css, /article\s*\*,\s*main\s*\*,\s*\[role="dialog"\]\s*\*,\s*b,\s*strong\s*\{\s*font-weight:\s*400\s*!important;\s*\}/);
};

test('metadata identifies version, license, localized fields, narrow matches and single style grant', () => {
  assert.equal(metadata.version, '1.0.1'); assert.equal(metadata.license, 'GPL-3.0');
  assert.equal(metadata['name:en'], 'efem360 Instagram Remove Bold Font');
  assert.ok(metadata['description:en']); assert.equal(metadata.grant, 'GM_addStyle');
  assert.equal(metadata['run-at'], 'document-start');
  assert.deepEqual([...source.matchAll(/^\/\/ @match\s+(.+)$/gm)].map(m => m[1]), ['https://www.instagram.com/*', 'https://instagram.com/*']);
  assert.match(source, /^\/\/ @noframes$/m);
  assert.doesNotMatch(source, /^\/\/ @(?:require|resource|connect)\s+/m);
  assert.doesNotMatch(source, /\b(?:fetch|XMLHttpRequest|localStorage|sessionStorage|cookie|GM_xmlhttpRequest)\b/);
});

test('userscript-manager GM_addStyle contract receives only expected CSS', () => {
  const f = fixture(); f.run(); assert.equal(f.managerCSS.length, 1); assertStyle(f.managerCSS[0]);
  assert.equal(f.listeners.size, 0); assert.equal(f.styles.length, 0);
});

test('fallback defers at document-start, then injects once and retains existing style', () => {
  const f = fixture('loading', false); f.run(); assert.equal(f.styles.length, 0); assert.equal(f.listeners.size, 1);
  f.ready(); assert.equal(f.styles.length, 1); assert.equal(f.styles[0].id, 'ig_remove_bold_style'); assertStyle(f.styles[0].textContent);
  f.run(); f.ready(); assert.equal(f.styles.length, 1);
});

test('fallback immediately injects when document is ready, with documentElement when no head', () => {
  for (const head of [true, false]) { const f = fixture('complete', false, head); f.run(); f.run(); assert.equal(f.styles.length, 1); assertStyle(f.styles[0].textContent); assert.equal(f.listeners.size, 0); }
});
