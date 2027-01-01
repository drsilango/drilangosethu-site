// Google Analytics 4 for drilangosethu.com. Counts page views and taps on WhatsApp, phone and email links.
// Ad personalisation is off. No names, numbers, email addresses or message text are added to the events sent here.
(() => {
  if (!/^(www\.)?drilangosethu\.com$/.test(location.hostname)) return;
  const ID = 'G-563P56TKZ4';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('consent', 'default', { ad_personalization: 'denied', ad_user_data: 'granted', ad_storage: 'granted', analytics_storage: 'granted' });
  gtag('set', 'allow_ad_personalization_signals', false);
  gtag('js', new Date());
  gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    const method = a.protocol === 'tel:' ? 'phone' : a.protocol === 'mailto:' ? 'email' : a.hostname === 'wa.me' ? 'whatsapp' : '';
    if (method) gtag('event', 'contact_tap', { method, transport_type: 'beacon' });
  });
})();
