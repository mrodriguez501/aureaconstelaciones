// aurea — small interactions: mobile nav, footer year, social placeholders

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Mobile nav toggle ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu after tapping a link (mobile)
    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Social links ----------
     Fill YouTube in once the channel exists. */
  const PLACEHOLDER_LINKS = {
    instagram: 'https://instagram.com/aurea_constelacionesfamiliares',
    youtube: '#',   // e.g. 'https://youtube.com/@aurea'
  };
  const igLink = document.getElementById('instagram-link');
  const ytLink = document.getElementById('footer-youtube-link');
  if (igLink && PLACEHOLDER_LINKS.instagram !== '#') igLink.href = PLACEHOLDER_LINKS.instagram;
  if (ytLink && PLACEHOLDER_LINKS.youtube !== '#') ytLink.href = PLACEHOLDER_LINKS.youtube;

  /* ---------- Frase del día (Quote of the Day) ----------
     Quotes themselves live in quotes.js (AUREA_QUOTES) so they can be
     edited without touching this file. A new quote is picked once per
     calendar day (changes at local midnight) and wraps back to the start
     once every quote in the list has been used. */
  const quoteEl = document.getElementById('daily-quote');
  if (quoteEl && typeof AUREA_QUOTES !== 'undefined' && AUREA_QUOTES.length) {
    const now = new Date();
    const daysSinceEpoch = Math.floor(
      Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
    );
    const todaysQuote = AUREA_QUOTES[daysSinceEpoch % AUREA_QUOTES.length];

    const textEl = quoteEl.querySelector('.quote-text');
    const authorEl = quoteEl.querySelector('.quote-author');
    if (textEl) textEl.textContent = `“${todaysQuote.text}”`;
    if (authorEl) authorEl.textContent = todaysQuote.author ? `— ${todaysQuote.author}` : '';
  }

  /* ---------- Session video: clear the calm overlay once playing ---------- */
  const circleVideo = document.querySelector('.circle-media video');
  const circleVideoWrap = circleVideo ? circleVideo.closest('.circle-media') : null;
  if (circleVideo && circleVideoWrap) {
    circleVideo.addEventListener('play', () => circleVideoWrap.classList.add('is-playing'));
    circleVideo.addEventListener('pause', () => circleVideoWrap.classList.remove('is-playing'));
    circleVideo.addEventListener('ended', () => circleVideoWrap.classList.remove('is-playing'));
  }
});
