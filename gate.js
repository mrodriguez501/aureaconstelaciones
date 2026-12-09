// aurea — temporary pre-launch password gate
// ============================================================================
// Toggle with the helper script from a terminal in this folder:
//   ./gate.sh on       turn the gate ON
//   ./gate.sh off      turn the gate OFF (normal launched site)
//   ./gate.sh          show current status + these instructions
// That script just flips the GATE_ENABLED flag below. Everything else the
// gate needs (markup, styles, the "noindex" tag) is self-contained in this
// one file — nothing in index.html or styles.css needs to change.
//
// This is a SOFT gate, not real security: the password lives in plain text
// below and anyone who views this file can find it. It exists only to keep
// the site from being casually stumbled on before the official launch.
//
// To change the password: edit GATE_PASSWORD below and save.
// ============================================================================
const GATE_ENABLED = true;
const GATE_PASSWORD = 'feliznavidad2026';

(function () {
  if (!GATE_ENABLED) return;

  // Keep the gated site out of search results while it's not public yet.
  const robotsMeta = document.createElement('meta');
  robotsMeta.name = 'robots';
  robotsMeta.content = 'noindex, nofollow';
  document.head.appendChild(robotsMeta);

  const alreadyUnlocked = sessionStorage.getItem('aurea_unlocked') === '1';
  if (alreadyUnlocked) return; // render normally, nothing else to do

  // This <script> tag is synchronous and sits in <head>, so it runs before
  // <body> has been parsed at all — safe to hide it now with zero flash.
  const hideStyle = document.createElement('style');
  hideStyle.textContent = 'body { visibility: hidden; }';
  document.head.appendChild(hideStyle);

  const overlayStyle = document.createElement('style');
  overlayStyle.textContent = `
    .aurea-gate-overlay {
      position: fixed; inset: 0; z-index: 9999;
      display: flex; align-items: center; justify-content: center;
      background: #F9F7F2; padding: 1.5rem;
      font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    .aurea-gate-card {
      max-width: 360px; width: 100%; text-align: center;
      background: #EFECE4; border-radius: 18px; padding: 2.5rem 2rem;
      box-shadow: 0 12px 32px rgba(44,42,41,0.08);
    }
    .aurea-gate-card img { width: 56px; height: 56px; margin: 0 auto 1rem; display: block; object-fit: contain; }
    .aurea-gate-card h1 {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 1.8rem; margin: 0 0 0.5rem; color: #2C2A29; font-weight: 500;
    }
    .aurea-gate-card p { color: #4a4745; font-size: 0.92rem; margin: 0 0 1.25rem; }
    .aurea-gate-card input {
      width: 100%; padding: 0.75em 1em; margin-bottom: 1rem; box-sizing: border-box;
      border: 1px solid rgba(44,42,41,0.18); border-radius: 999px;
      background: #F9F7F2; font-family: inherit; font-size: 0.95rem;
    }
    .aurea-gate-card input:focus { outline: 2px solid #6B7F72; outline-offset: 2px; }
    .aurea-gate-card button {
      width: 100%; padding: 0.85em 1.7em; border: none; border-radius: 999px;
      background: #a3684f; color: #fff; font-family: inherit; font-weight: 600;
      font-size: 0.95rem; cursor: pointer;
    }
    .aurea-gate-card button:hover { background: #8f5842; }
    .aurea-gate-error { color: #8f5842; font-size: 0.85rem; margin: 0.9rem 0 0; }
  `;
  document.head.appendChild(overlayStyle);

  document.addEventListener('DOMContentLoaded', () => {
    // Hide the real page (everything currently in <body>) and show the
    // password overlay instead.
    const realChildren = Array.from(document.body.children);
    realChildren.forEach((el) => { el.style.display = 'none'; });
    hideStyle.remove();

    const overlay = document.createElement('div');
    overlay.className = 'aurea-gate-overlay';
    overlay.innerHTML = `
      <form class="aurea-gate-card">
        <img src="assets/aurea-mark.png" alt="aurea">
        <h1>aurea</h1>
        <p>Este sitio está en construcción. Ingresa la contraseña para verlo.</p>
        <input type="password" placeholder="Contraseña" autocomplete="off" required>
        <button type="submit">Entrar</button>
        <p class="aurea-gate-error" hidden>Contraseña incorrecta. Intenta de nuevo.</p>
      </form>
    `;
    document.body.appendChild(overlay);

    const form = overlay.querySelector('form');
    const input = overlay.querySelector('input');
    const error = overlay.querySelector('.aurea-gate-error');
    input.focus();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (input.value === GATE_PASSWORD) {
        sessionStorage.setItem('aurea_unlocked', '1');
        overlay.remove();
        realChildren.forEach((el) => { el.style.display = ''; });
      } else {
        error.hidden = false;
        input.value = '';
        input.focus();
      }
    });
  });
})();
