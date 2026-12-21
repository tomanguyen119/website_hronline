// Hides product screenshots whose file is missing, before React hydrates (hydration is deferred).
// Error events do not bubble, so listen in the capture phase. Loaded as a classic script in <head> (CSP: 'self').
document.addEventListener('error', function (e) {
  var t = e.target;
  if (t && t.tagName === 'IMG' && t.hasAttribute('data-shot')) t.style.visibility = 'hidden';
}, true);
