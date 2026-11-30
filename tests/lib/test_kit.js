// Shared test helper for the Pitucas sin lucas Playwright test suite.
//
// Every test file is its own `node <file>.js` process (that's how run_all_tests.js
// invokes them), so the `results` array below starts empty each time -- no manual
// reset needed between files.
//
// Typical usage in a test file:
//
//   const { openApp, check, finish } = require('./lib/test_kit');
//   (async () => {
//     const { context, browser, page, errors } = await openApp();
//     ... page.click(...), page.evaluate(...) ...
//     check('description of what is being tested', someBooleanCondition, optionalExtraDetail);
//     await finish({ context, browser, errors });
//   })();

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const APP_DIR = path.join(__dirname, '..', '..', 'public');

// The CI sandbox comes with Chromium preinstalled at this fixed path; on a normal
// development machine it doesn't exist, so there we use the Chromium that Playwright itself
// manages (the one `npx playwright install chromium` leaves behind).
const SANDBOX_CHROMIUM = '/opt/pw-browsers/chromium';
const launchOpts = fs.existsSync(SANDBOX_CHROMIUM) ? { executablePath: SANDBOX_CHROMIUM } : {};

const results = [];

function safeJSON(x) {
  try { return JSON.stringify(x); } catch (e) { return String(x); }
}

/**
 * Records one pass/fail check and prints it immediately.
 * @param {string} label - human-readable description of what's being checked.
 * @param {*} condition - truthy/falsy; coerced with !!.
 * @param {*} [extra] - optional extra detail, printed as JSON on failure.
 * @returns {boolean} the coerced pass/fail value.
 */
function check(label, condition, extra) {
  const pass = !!condition;
  results.push({ label, pass, extra });
  if (pass) {
    console.log('[PASS] ' + label);
  } else if (extra !== undefined) {
    console.log('[FAIL] ' + label + ' ' + safeJSON(extra));
  } else {
    console.log('[FAIL] ' + label);
  }
  return pass;
}

/**
 * Launches Chromium, opens the app (test_debug.html by default, test.html when
 * debug:false), hides the auth gate, and wires up JS-error / console-error capture.
 *
 * `hideGate` and `waitAfter` default to the standard behavior every test relies on
 * (gate hidden, 300ms settle). They only exist so shot_auth_flash.js -- which
 * specifically tests the auth-gate's own initial-render timing -- can opt out and
 * inspect the page in its true just-loaded state.
 */
async function openApp({ debug = true, viewport = { width: 420, height: 950 }, colorScheme, hideGate = true, waitAfter = 300, urlSuffix = '', timezoneId, fixedNow } = {}) {
  const browser = await chromium.launch(launchOpts);
  const contextOpts = { viewport };
  if (colorScheme) contextOpts.colorScheme = colorScheme;
  // timezoneId / fixedNow: para los tests que dependen de la hora local (período contable). fixedNow
  // congela new Date()/Date.now() en ese instante (un ISO con huso, ej. '2026-11-20T02:30:00Z');
  // los timers siguen corriendo normal.
  if (timezoneId) contextOpts.timezoneId = timezoneId;
  const context = await browser.newContext(contextOpts);
  if (fixedNow) await context.clock.setFixedTime(new Date(fixedNow));
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('console', msg => {
    if (msg.type() === 'error' && !/TUNNEL/i.test(msg.text())) errors.push('console: ' + msg.text());
  });

  const file = debug ? 'test_debug.html' : 'test.html';
  // urlSuffix: for tests that need a specific #hash or ?query on first load (ej. simular el
  // link de "olvidé mi contraseña", que Supabase manda con #...type=recovery) -- initSupabaseAuth()
  // lee la URL de entrada UNA sola vez al arrancar, así que tiene que venir puesta desde el
  // primer page.goto(), no agregada después con un page.evaluate().
  await page.goto('file://' + path.join(APP_DIR, file) + urlSuffix);
  if (hideGate) {
    await page.evaluate(() => { const g = document.getElementById('auth-gate'); if (g) g.hidden = true; });
  }
  if (waitAfter) {
    await page.waitForTimeout(waitAfter);
  }

  return { browser, context, page, errors };
}

/**
 * Finalizes a test file: adds the automatic "no JS/console errors" check, closes
 * the browser/context (tolerating already-closed or missing ones), prints the
 * ##SUMMARY## line for run_all_tests.js to parse, and exits with the right code.
 */
async function finish({ context, browser, errors } = {}) {
  const errs = errors || [];
  check('sin errores de JS/consola', errs.length === 0, errs.length ? errs : undefined);

  if (context) {
    try { await context.close(); } catch (e) { /* already closed, ignore */ }
  }
  if (browser) {
    try { await browser.close(); } catch (e) { /* already closed, ignore */ }
  }

  const total = results.length;
  const passed = results.filter(r => r.pass).length;
  const failed = total - passed;
  const failLabels = results.filter(r => !r.pass).map(r => r.label);

  console.log('##SUMMARY## ' + JSON.stringify({ total, passed, failed, failLabels }));
  process.exit(failed > 0 ? 1 : 0);
}

module.exports = { openApp, check, finish, APP_DIR };
