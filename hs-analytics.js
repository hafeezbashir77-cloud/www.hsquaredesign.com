(() => {
  'use strict';
  const id = 'G-P77PGWB237', key = 'hs-analytics-v1', lifetime = 15552000;
  const banner = document.getElementById('hs-consent');
  const settings = document.getElementById('hs-settings');
  const canonical = document.querySelector('link[rel="canonical"]').href;
  let active = false, loaded = false;
  function preference() {
    try {
      const record = JSON.parse(localStorage.getItem(key));
      if (record && record.until > Date.now() && ['yes','no'].includes(record.choice)) return record.choice;
    } catch {}
    return null;
  }
  function gtag() { window.dataLayer.push(arguments); }
  function start() {
    if (active || location.hostname !== 'www.hsdesign.pk') return;
    active = true;
    window['ga-disable-' + id] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js', new Date());
    const page = new URL(canonical);
    const params = new URLSearchParams(location.search);
    const source = (params.get('utm_source') || '').toLowerCase();
    if (['pinterest','facebook','instagram','linkedin','behance','google'].includes(source)) {
      page.searchParams.set('utm_source',source);
      const medium = (params.get('utm_medium') || '').toLowerCase();
      if (['organic','social','referral','cpc','paid_social'].includes(medium)) page.searchParams.set('utm_medium',medium);
    }
    let referrer = '';
    try { const url = new URL(document.referrer); if (/^https?:$/.test(url.protocol)) referrer = url.origin + '/'; } catch {}
    gtag('config',id,{page_location:page.href,page_referrer:referrer,page_title:document.title,
      allow_google_signals:false,allow_ad_personalization_signals:false,allow_enhanced_conversions:false,
      cookie_expires:lifetime,cookie_update:false,cookie_flags:'SameSite=Lax;Secure'});
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'origin';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  function stop() {
    window['ga-disable-' + id] = true;
    active = false;
    for (const name of ['_ga','_ga_P77PGWB237']) {
      for (const suffix of ['','; Domain=www.hsdesign.pk','; Domain=hsdesign.pk']) {
        document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax' + suffix;
      }
    }
  }
  function apply(choice) {
    if (choice === 'yes') start(); else stop();
    banner.hidden = !!choice;
    settings.setAttribute('aria-expanded',String(!banner.hidden));
    settings.textContent = choice ? 'Analytics cookies: ' + (choice === 'yes' ? 'on' : 'off') + ' · Change' : 'Cookie settings';
  }
  function track(event) {
    if (active && preference() === 'yes') gtag('event',event,{send_to:id});
  }
  settings.addEventListener('click',()=>{
    banner.hidden = false;
    settings.setAttribute('aria-expanded','true');
    banner.querySelector('button').focus({preventScroll:true});
  });
  banner.addEventListener('click',e=>{
    const choice = e.target.dataset.choice;
    if (!['yes','no'].includes(choice)) return;
    try { localStorage.setItem(key,JSON.stringify({choice,until:Date.now()+lifetime*1000})); } catch { apply('no');return; }
    apply(choice);
  });
  window.addEventListener('storage',e=>{if (!e.key || e.key === key) apply(preference());});
  window.addEventListener('pageshow',e=>{if (e.persisted) apply(preference());});
  document.addEventListener('click',e=>{
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (link.hostname === 'wa.me' || link.hostname === 'api.whatsapp.com') track('whatsapp_click');
    else if (link.protocol === 'tel:') track('phone_click');
    else if (link.protocol === 'mailto:') track('email_click');
  },true);
  document.addEventListener('hs-consultation-sent',()=>track('generate_lead'));
  apply(preference());
})();