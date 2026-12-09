// aurea — temporary pre-launch password gate
// ============================================================================
// This is a SOFT gate, not real security: the password lives in plain text
// below and anyone who views page source can find it. It exists only to
// keep the site from being casually stumbled on before the official launch.
//
// To change the password: edit the string on the next line and save.
// To remove the gate entirely on launch day, see the comment in index.html
// right above the #password-gate div (search for "LAUNCH DAY").
// ============================================================================
const GATE_PASSWORD = 'feliznavidad2026';

document.addEventListener('DOMContentLoaded', () => {
  const gate = document.getElementById('password-gate');
  const form = document.getElementById('password-gate-form');
  const input = document.getElementById('password-gate-input');
  const error = document.getElementById('password-gate-error');
  if (!gate || !form || !input) return;

  // Already unlocked earlier this browser session — the inline script in
  // <head> already added .aurea-unlocked, so just focus for convenience.
  if (document.documentElement.classList.contains('aurea-unlocked')) {
    return;
  }

  input.focus();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value === GATE_PASSWORD) {
      sessionStorage.setItem('aurea_unlocked', '1');
      document.documentElement.classList.add('aurea-unlocked');
      error.hidden = true;
    } else {
      error.hidden = false;
      input.value = '';
      input.focus();
    }
  });
});
