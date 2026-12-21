'use strict';

const lowDataConnection = () => {
  try {
    const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    return !!(c && (c.saveData || /(^|slow-)2g/.test(c.effectiveType || '')));
  } catch { return false; }
};
const syncLowData = () => document.documentElement.classList.toggle('v2-low-data', lowDataConnection());
syncLowData();
try { navigator.connection?.addEventListener?.('change', syncLowData); } catch {}
const webpUrl = s => String(s || '').replace(/\.(png|jpe?g)(\?.*)?$/i, '.webp$2');

function v2SectionLabel(number, pl, en) {
  return `<div class="v2-section-label"><span>${number} / ${tr(pl, en)}</span><span aria-hidden="true"></span></div>`;
}

const isHomePath = () => location.pathname === '/' || location.pathname === '/index.html';
const homeHref = id => (isHomePath() ? '' : '/') + '#' + id;
const navCurrent = path => location.pathname.startsWith(path) ? ' aria-current="page"' : '';

const brandLogoSvg = '<svg class="brand-logo" viewBox="0 0 247.9 247.9" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg"><path class="brand-logo-bg" d="M122.65,2.72C189.62,2.00 244.50,55.73 245.20,122.71C245.90,189.70 192.17,244.57 125.19,245.26C58.24,245.94 3.41,192.22 2.70,125.26C2.00,58.30 55.69,3.44 122.65,2.72Z"/><path class="brand-logo-mark" d="M119.53,38.26C123.25,38.10 125.96,38.87 128.86,41.32C137.45,48.56 134.45,61.64 129.72,70.19C128.61,72.20 127.00,74.17 125.54,75.91C131.43,80.67 139.22,86.46 144.66,91.45C148.96,87.96 153.45,85.02 158.74,83.21C168.06,80.02 176.22,84.25 179.04,93.73C181.93,103.43 179.47,111.93 174.98,120.59C176.62,122.28 178.29,124.57 179.69,126.45C187.12,136.81 194.62,150.45 183.87,161.36C174.77,170.58 164.82,167.26 155.32,160.53C152.86,158.79 149.88,156.41 147.74,154.20C139.42,163.58 132.64,171.43 125.08,181.49C129.10,187.39 133.61,194.64 134.82,201.80C136.15,209.67 131.31,215.62 123.50,216.72C119.41,217.20 115.28,216.24 111.83,213.99C99.18,205.66 110.87,190.25 116.72,181.48C112.40,175.77 108.57,171.05 103.75,165.72C101.42,163.15 97.96,159.91 95.87,157.42C86.88,163.32 72.75,170.99 62.55,163.83C59.21,161.48 56.97,157.88 56.32,153.84C54.86,145.26 60.69,135.87 65.49,129.14C61.00,123.76 57.93,118.89 55.72,112.12C52.72,102.89 55.30,91.90 65.75,89.23C76.45,86.50 87.58,89.92 97.02,95.12C103.38,88.88 109.72,82.84 115.95,76.43C111.13,71.65 106.03,65.95 105.10,58.96C104.40,53.83 105.79,48.63 108.97,44.54C111.71,40.97 115.07,38.83 119.53,38.26ZM97.77,103.87C101.08,105.08 115.64,120.20 118.32,123.43C117.01,124.86 114.82,127.96 113.51,129.66C109.57,134.84 105.30,139.76 100.73,144.39C99.44,145.68 97.99,147.24 96.52,148.26C96.10,148.26 96.01,148.04 95.59,147.68C92.68,144.95 89.73,142.26 86.73,139.61C82.55,135.94 78.49,132.53 74.50,128.64C81.75,119.70 89.67,111.98 97.77,103.87ZM123.02,128.53C123.67,128.88 127.37,132.99 128.06,133.73C132.97,138.96 137.65,144.49 142.76,149.52C135.07,157.86 127.78,166.55 120.92,175.58C120.46,175.28 116.17,169.56 115.45,168.69C110.95,163.33 106.23,158.16 101.30,153.20C103.59,151.41 106.16,148.75 108.18,146.62C113.54,140.94 118.32,134.76 123.02,128.53ZM144.91,100.57C145.90,101.27 148.72,103.91 149.81,104.89C153.73,108.37 157.53,111.97 161.20,115.70C162.93,117.45 164.97,119.46 166.53,121.33C160.68,129.79 154.90,136.02 148.06,143.62L147.41,144.38C144.68,141.89 141.29,138.04 138.76,135.25C134.98,131.04 131.11,126.90 127.14,122.86C133.04,115.08 137.94,107.65 144.91,100.57ZM121.02,81.02C126.89,86.03 133.63,91.20 139.70,96.14C135.87,99.57 132.14,104.83 128.94,108.87C127.97,110.10 122.97,117.17 122.37,117.57L122.15,117.36C115.58,110.51 110.64,104.79 102.86,99.01C109.00,93.05 115.10,87.22 121.02,81.02ZM171.13,126.73C171.46,126.90 172.54,128.32 172.81,128.68C175.83,132.72 178.65,136.76 180.62,141.44C182.39,145.66 183.56,150.78 180.53,154.74C179.17,156.52 176.81,158.84 174.68,159.65C171.51,160.87 168.23,159.83 165.28,158.52C160.35,156.20 156.37,152.65 152.24,149.22C158.67,142.24 165.75,134.46 171.13,126.73ZM70.70,95.27C77.02,94.30 86.26,97.05 91.86,100.09C86.29,105.49 80.88,111.05 75.64,116.77C73.62,119.01 71.65,121.29 69.74,123.62C69.39,123.05 68.95,122.53 68.52,121.95C64.20,116.10 58.32,105.56 63.24,98.57C64.82,96.33 68.10,95.54 70.70,95.27ZM70.20,134.23C70.61,134.39 73.98,137.56 74.60,138.11L90.78,152.58C87.34,154.72 85.01,156.04 81.33,157.67C77.10,159.36 70.94,161.18 66.83,158.44C58.04,152.57 66.29,140.29 70.20,134.23ZM163.46,89.07C172.08,88.35 173.78,97.52 173.30,104.16C173.01,108.16 171.66,111.43 170.16,115.08C168.58,113.39 166.96,111.73 165.32,110.11C160.31,105.06 155.32,100.58 149.99,95.91C154.36,92.91 158.00,90.10 163.46,89.07ZM119.43,45.17C119.70,45.14 119.96,45.11 120.23,45.10C127.00,44.75 128.34,53.22 127.00,58.16C125.62,63.22 124.26,67.22 120.56,71.10L120.30,71.03C114.10,64.95 107.98,57.03 114.57,48.54C115.86,46.88 117.40,45.77 119.43,45.17ZM120.84,187.65C121.59,188.19 124.02,192.72 124.57,193.75C128.00,200.17 132.07,210.21 120.25,209.97C106.12,207.49 116.54,194.35 120.84,187.65Z" fill-rule="evenodd"/></svg>';

function headerV2() {
  return `<a class="skip" href="#main">${tr('Przejdź do treści', 'Skip to content')}</a>
  <header class="site-header v2-header">
    <a class="brand" href="/">${brandLogoSvg}<span>Agnieszka Feherpataky</span></a>
    <nav class="nav-links" aria-label="${tr('Menu główne', 'Main menu')}">
      <a href="/o-mnie/"${navCurrent('/o-mnie')}>${tr('O mnie', 'About me')}</a>
      <a href="${homeHref('sesje')}">${tr('Sesje 1:1', '1:1 sessions')}</a>
      <a href="${homeHref('joga')}">${tr('Studio Jogi', 'Studio Jogi')}</a>
      <a href="/warsztaty/"${navCurrent('/warsztaty')}>${tr('Warsztaty', 'Workshops')}</a>
      <a href="/sklep/"${navCurrent('/sklep')}>${tr('Sklep', 'Shop')}</a>
      <a href="/blog/"${navCurrent('/blog')}>Blog</a>
      <a href="${homeHref('wdziecznosc')}">${tr('Opinie', 'Testimonials')}</a>
    </nav>
    <button class="language" data-language aria-label="${tr('Zmień język na angielski', 'Switch language to Polish')}">${lang === 'pl' ? 'PL / EN' : 'EN / PL'}</button>
    <div class="nav-actions">
      <button class="button light nav-cta" data-book="session">${tr('Umów sesję', 'Book a session')}</button>
      <a class="button nav-events" href="${homeHref('najblizsze')}" data-scroll-events>${tr('Najbliższe wydarzenia', 'Upcoming events')}</a>
    </div>
    <button class="menu-toggle" aria-label="${tr('Otwórz menu', 'Open menu')}" aria-expanded="false">${menuIcon}</button>
  </header>
  <nav class="mobile-nav" aria-label="${tr('Menu mobilne', 'Mobile menu')}">
    <a href="/o-mnie/"${navCurrent('/o-mnie')}>${tr('O mnie', 'About me')}</a><a href="${homeHref('sesje')}">${tr('Sesje 1:1', '1:1 sessions')}</a>
    <a href="${homeHref('joga')}">${tr('Studio Jogi', 'Studio Jogi')}</a><a href="/warsztaty/"${navCurrent('/warsztaty')}>${tr('Warsztaty', 'Workshops')}</a>
    <a href="/sklep/"${navCurrent('/sklep')}>${tr('Sklep', 'Shop')}</a><a href="/blog/"${navCurrent('/blog')}>Blog</a><a href="${homeHref('wdziecznosc')}">${tr('Opinie', 'Testimonials')}</a><a href="${homeHref('najblizsze')}" data-scroll-events>${tr('Najbliższe wydarzenia', 'Upcoming events')}</a>
    <button class="button" data-book="session">${tr('Umów sesję', 'Book a session')}</button>
  </nav>`;
}

// Inner pages in V2: one oversized word per page, like "Bliskość" on the home page.
function v2PageHero(kind) {
  const workshops = kind === 'workshops';
  const down = '<svg class="down" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 4v15M5 13l7 7 7-7"/></svg>';
  return `<section class="v2-page-hero ${workshops ? 'is-photo' : 'is-dark'}" data-top="${workshops ? '#bbaf93' : '#303829'}" aria-labelledby="page-title">
    ${workshops ? `<img class="v2-page-hero-photo" src="/assets/workshop.webp" width="1441" height="2160" fetchpriority="high" decoding="async" alt="${tr('Swobodny ruch na plaży o zachodzie słońca', 'Free movement on the beach at sunset')}">` : ''}
    <h1 id="page-title">${workshops ? tr('Warsztaty', 'Workshops') : tr('Sklep', 'Shop')}</h1>
    <div class="v2-page-hero-row">
      <p class="v2-page-hero-lead">${workshops ? tr('Przestrzeń <br>do odkrywania.', 'Space <br>to explore.') : tr('Dobre rzeczy <br>dla siebie.', 'Good things <br>for yourself.')}</p>
      <div class="v2-page-hero-side"><p>${workshops ? tr('Praktyka, refleksja i wspólne doświadczenie. Znajdź temat, który jest Ci teraz bliski.', 'Practice, reflection and shared experience. Find a topic that speaks to you right now.') : tr('Warsztaty online i praktyki do wykonania w swoim tempie. Katalog pokazowy — zakupy online nie są jeszcze dostępne.', 'Online workshops and practices to explore at your own pace. Demo catalogue — online purchases are not yet available.')}</p>
        <a class="button light" href="${workshops ? '#programy' : '#katalog'}">${workshops ? tr('Zobacz programy', 'Explore programmes') : tr('Przejdź do katalogu', 'Browse the catalogue')}${down}</a></div>
    </div>
  </section>`;
}

function v2Label(pl, en) {
  return `<div class="v2-section-label"><span>${tr(pl, en)}</span><span aria-hidden="true"></span></div>`;
}

function v2EventRows(list) {
  return list.map(e => `<article class="v2-event-row"><div><span class="demo-caption">${tr('Przykładowa data', 'Example date')}</span><time datetime="${e.date}">${dateText(e.date)}</time></div><div><h3>${e[lang]}</h3><p>${e.format === 'online' ? tr('Spotkanie online', 'Online session') : tr('Praktyka w studio', 'Studio practice')}</p></div><span class="status">${e.status === 'soon' ? tr('Zapisy wkrótce', 'Registration opens soon') : tr('Przykład otwartego zapisu', 'Example: registration open')}</span><button class="round-link" data-book="${e.service}" data-event="${e.id}" aria-label="${esc(tr('Zapytaj o: ', 'Ask about: ') + e[lang])}">${arrow}</button></article>`).join('');
}

// 19.11.2026: the home events are three cards in a row, after the "Card" activity card by Ravi Katiyar on 21st.dev (card-25): a title, a stack of
// three overlapping photos that spreads and tilts on hover, a short list of details. The component itself is React + Tailwind and its source is
// behind an account, so the look and the hover were rebuilt from its live preview in plain CSS. There is no visible arrow: the whole card is
// clickable through an invisible button stretched over it (it keeps the accessible name and opens the same enquiry form as before). Photos are
// existing web-sized ones; the details are the example date, the format and the booking status that the old rows already showed.
const eventPhotos = {
  'demo-breath': ['/assets/v2/gallery/sesje-meditation.webp', '/assets/v2/hero-meadow-2.webp', '/assets/v2/gallery/sesje-sofa.webp'],
  // "Odkryj siebie": three illustrations (the green path through a head, hands holding a glowing sphere, a hand with a lit match). The tall ones are
  // cropped to the stack's landscape-ish box, so each carries the object-position that keeps its subject in view.
  'demo-discover': [['/assets/v2/gallery/discover-path.webp', '50% 50%'], ['/assets/v2/gallery/discover-light.webp', '50% 88%'], ['/assets/v2/gallery/discover-flame.webp', '50% 19%']],
  'demo-yoga': ['/assets/joga.webp', '/assets/v2/gallery/beach-yoga.webp', '/assets/v2/gallery/meditation.webp']
};
const eventDateParts = d => {
  const parts = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'pl-PL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Warsaw' }).formatToParts(new Date(d + 'T12:00:00+01:00'));
  const get = t => (parts.find(p => p.type === t) || {}).value || '';
  return { day: get('day'), month: get('month'), year: get('year') };
};
// 19.11.2026: card text hierarchy = the "ticket" variant chosen by the client: a numeral for the day with the month and year beside it.
function v2EventCards(list) {
  return list.map(e => {
    const photos = eventPhotos[e.id] || [`/assets/${e.img}`];
    const online = e.format === 'online', soon = e.status === 'soon';
    return `<article class="v2-event-card">
      <div class="v2-event-card-head"><h3>${e[lang]}</h3><button class="v2-event-card-go" data-book="${e.service}" data-event="${e.id}" aria-label="${esc(tr('Zapytaj o: ', 'Ask about: ') + e[lang])}"></button></div>
      <div class="v2-event-stack" aria-hidden="true">${photos.map((p, i) => { const [src, pos] = Array.isArray(p) ? p : [p, '']; return `<span class="v2-event-photo v2-event-photo--${i}"><img src="${src}" alt="" loading="lazy" decoding="async"${pos ? ` style="object-position:${pos}"` : ''}></span>`; }).join('')}</div>
      <ul class="v2-event-stats"><li class="v2-ev-date"><time datetime="${e.date}"><span class="v2-ev-day">${eventDateParts(e.date).day}</span> <span class="v2-ev-month">${eventDateParts(e.date).month}</span> <span class="v2-ev-year">${eventDateParts(e.date).year}</span></time></li><li>${online ? tr('Spotkanie online', 'Online session') : tr('Praktyka w studio', 'Studio practice')}</li><li>${soon ? tr('Zapisy wkrótce', 'Registration opens soon') : tr('Przykład otwartego zapisu', 'Example: registration open')}</li></ul>
    </article>`;
  }).join('');
}

// Vanilla port of the "TextGenerateEffect" component (motion/react): the full text stays readable for screen readers,
// and each visible piece fades in from a blur with a fixed stagger (CSS custom property --i drives the delay).
// The hero is a single word, so pieces are characters; plain inline spans keep kerning, so the logo-to-button span holds.
function textGenerate(text) {
  const pieces = Array.from(text).map((ch, i) => `<span class="v2-gen" style="--i:${i}" aria-hidden="true">${esc(ch)}</span>`).join('');
  return `<span class="visually-hidden">${esc(text)}</span>${pieces}`;
}

function homeHeroV2() {
  return `<section class="v2-hero" data-top="#191a0f" aria-labelledby="hero-title">
    <div class="v2-hero-scene">
      <picture class="v2-hero-pic"><source media="(max-width: 600px)" srcset="/assets/v2/hero-meadow-empty-960.webp" type="image/webp"><img class="v2-hero-photo" src="/assets/v2/hero-meadow-empty.webp" width="1536" height="1024" fetchpriority="high" decoding="async" alt="${tr('Agnieszka w białym stroju podczas medytacji na słonecznej łące', 'Agnieszka in white, meditating in a sunlit meadow')}"></picture>
      <picture class="v2-hero-pic"><source media="(max-width: 600px)" srcset="/assets/v2/meadow-transparent-layers/meadow-rear-transparent-960.webp" type="image/webp"><source srcset="/assets/v2/meadow-transparent-layers/meadow-rear-transparent.webp" type="image/webp"><img class="v2-hero-layer v2-hero-rear" src="/assets/v2/meadow-transparent-layers/meadow-rear-transparent.png" width="1536" height="1024" fetchpriority="high" decoding="async" alt="" aria-hidden="true"></picture>
      <picture class="v2-hero-pic"><source media="(max-width: 600px)" srcset="/assets/v2/meadow-transparent-layers/meadow-foreground-transparent-960.webp" type="image/webp"><source srcset="/assets/v2/meadow-transparent-layers/meadow-foreground-transparent.webp" type="image/webp"><img class="v2-hero-layer v2-hero-front" src="/assets/v2/meadow-transparent-layers/meadow-foreground-transparent.png" width="1536" height="1024" decoding="async" alt="" aria-hidden="true"></picture>
      <h1 id="hero-title">${textGenerate(tr('Bliskość', 'Within myself'))}</h1>
      <picture class="v2-hero-pic"><source media="(max-width: 600px)" srcset="/assets/v2/hero-subject-3-1080.webp?rev=20261211-1" type="image/webp"><source srcset="/assets/v2/hero-subject-3.webp?rev=20261211-1" type="image/webp"><img class="v2-hero-subject" src="/assets/v2/hero-subject-3.png?rev=20261211-1" width="2048" height="1365" fetchpriority="high" decoding="async" alt="" aria-hidden="true"></picture>
    </div>
    <div class="v2-hero-columns">
      <div class="v2-hero-intro">
        <p class="v2-hero-lead">${tr('Przestrzeń, w której jesteś sobą', 'A space where you are yourself')}</p>
        <p class="v2-hero-sub">${tr('Dla tych, którzy czują powołanie, by zajrzeć głębiej', 'For those who feel called to look deeper')}</p>
      </div>
      <div class="v2-hero-action">
        <p class="v2-hero-motto">${tr('Wolność opiera się na solidnych fundamentach', 'Freedom is built on solid foundations')}</p>
        <p class="v2-hero-invite">${tr('Spotkajmy się w indywidualnej transformacji świadomości', 'Let\'s meet for an individual transformation of consciousness')}</p>
        <div class="hb-actions"><button type="button" class="button light hb-cta" data-book="session"><img class="hb-cta-icon" src="/assets/v2/icons/button-mark.svg" alt="" width="20" height="20">${tr('Umów sesję', 'Book a session')}</button><a class="button hb-events" href="#najblizsze" data-scroll-events>${tr('Najbliższe wydarzenia', 'Upcoming events')}</a></div>
      </div>
    </div>  </section>`;
}

// Three paragraphs, the copy split only at sentence boundaries: the first is the statement, the other two support it.
const aboutIntro = () => tr(['Pomagam Ci lepiej zrozumieć swoje emocje, usłyszeć potrzeby i zauważyć sygnały płynące z ciała.', 'Prowadzę w uzdrawianiu podświadomości. Wspieram Cię w pełni, łącząc naukę i świadomość jako Terapeutka Brainspotting, Nauczycielka Jogi, Medytacji i Ajurwedy.'], ['I help you better understand your emotions, listen to your needs and notice the signals from your body.', 'I guide you in healing the subconscious. I support you wholeheartedly, bridging science and consciousness as a Brainspotting Therapist and a Teacher of Yoga, Meditation and Ayurveda.']);
const aboutPortrait = (cls = '', loading = 'lazy') => `<img${cls ? ` class="${cls}"` : ''} src="/assets/v2/portrait.webp" alt="${tr('Portret Agnieszki w ciepłym świetle', 'A portrait of Agnieszka in warm light')}" width="900" height="1200" loading="${loading}" decoding="async">`;
const aboutHands = (cls = '') => `<img${cls ? ` class="${cls}"` : ''} src="/assets/v2/gallery/about-hands-frame.webp" alt="${tr('Dłonie złożone na sercu, biała lniana bluzka i mala z zielonym chwostem', 'Hands resting over the heart, a white linen blouse and mala beads with a green tassel')}" width="1299" height="1546" loading="lazy" decoding="async">`;
// 13.11.2026: the hands tile became a small auto-advancing gallery. Each pill's fill is a CSS animation;
// its animationend moves to the next photo, so hover, focus or leaving the viewport simply pause the animation.
// One markup for every auto-advancing photo slider (the About bento and the Sesje 1:1 section); the controller below is generic.
const galleryHtml = (slides, cls, label) => `<figure class="${cls} v2-gallery" data-gallery data-index="0" aria-roledescription="${tr('galeria', 'gallery')}" aria-label="${label}">
        ${slides.map(([src, w, h, key, alt], i) => { const ws = webpUrl(src); return `<img class="v2-gallery-slide v2-gallery-slide--${key}${i ? '' : ' is-active'}" ${i ? `data-src="${ws}"` : `src="${ws}"`} width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async"${i ? ' aria-hidden="true"' : ''}>`; }).join('')}
        <div class="v2-gallery-pills">${slides.map((_, i) => `<button type="button" class="v2-gallery-pill${i ? '' : ' is-active'}" data-gallery-go="${i}" aria-label="${tr('Zdjęcie', 'Photo')} ${i + 1} ${tr('z', 'of')} ${slides.length}"${i ? '' : ' aria-current="true"'}><span><i></i></span></button>`).join('')}</div>
      </figure>`;
const aboutGallery = () => {
  const slides = [
    ['/assets/v2/gallery/about-hands-frame.webp', 1299, 1546, 'hands', tr('Dłonie złożone na sercu, biała lniana bluzka i mala z zielonym chwostem', 'Hands resting over the heart, a white linen blouse and mala beads with a green tassel')],
    ['/assets/v2/gallery/meditation.webp', 900, 1125, 'meditation', tr('Agnieszka medytuje na plaży wśród drzew', 'Agnieszka meditating among trees on the beach')],
    ['/assets/v2/gallery/beach-yoga.webp', 900, 1125, 'yoga', tr('Agnieszka w pozycji jogi na piaszczystej plaży', 'Agnieszka in a yoga pose on a sandy beach')],
    ['/assets/v2/gallery/session.webp', 768, 960, 'session', tr('Rozmowa podczas sesji 1:1 w jasnym gabinecie', 'A conversation during a 1:1 session in a bright room')]
  ];
  return galleryHtml(slides, 'v2-bento-tile v2-bento-hands', tr('Zdjęcia Agnieszki', 'Photos of Agnieszka'));
};

const aboutPractices = () => `<nav class="v2-practices" aria-label="${tr('Formy pracy', 'Ways of working together')}">${[
  ['#sesje', 'sessions-1to1', tr('Sesje 1:1', '1:1 sessions'), tr('Rozmowa i praca z emocjami i ciałem', 'Conversation and work with emotions and the body')],
  ['#joga', 'yoga', tr('Joga i medytacja', 'Yoga and meditation'), tr('Kundalini, Flow i praktyka łączona', 'Kundalini, Flow and a combined option')],
  ['/warsztaty/', 'workshops', tr('Warsztaty', 'Workshops'), tr('Spotkania i praca w grupie', 'Group sessions and shared practice')]
].map(([href, icon, title, text]) => `<a class="v2-practice" href="${href}"><span class="v2-practice-icon v2-practice-icon--${icon}"><img src="/assets/v2/icons/${icon}.svg" alt="" width="96" height="80" loading="lazy"></span><span class="v2-practice-title">${title}</span><span class="v2-practice-text">${text}</span>${arrow}</a>`).join('')}</nav>`;

// 13.11.2026: "O mnie" as a bento grid (variant B, chosen by the client over the earlier three-column layout,
// a type-led and a drenched-olive variant): content split into tiles of different size and colour weight.
function v2About() {
  return `<section id="o-mnie" class="v2-section v2-container v2-about" aria-label="${tr('O mnie', 'About me')}">
    <div class="v2-bento">
      <div class="v2-bento-tile v2-bento-title"><h2>${tr('Bliżej siebie.<br>Bliżej życia.', 'Closer to yourself.<br>Closer to life.')}</h2><p>${tr('Sesje Brainspotting, Chakra Healing,<br>Ajurweda, Joga Kundalini, Medytacja i Warsztaty.<br>W jednym miejscu, w Twoim tempie.', 'Brainspotting, Chakra Healing, Ayurveda,<br>Kundalini Yoga, Meditation and Workshops.<br>In one place, at your pace.')}</p><svg class="v2-bento-title-mark" viewBox="0 0 143.9 181.1" aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M67.81,1.16C71.54,1.00 74.24,1.77 77.14,4.22C85.73,11.46 82.74,24.54 78.00,33.08C76.89,35.10 75.28,37.07 73.82,38.81C79.71,43.57 87.50,49.36 92.95,54.34C97.24,50.86 101.73,47.92 107.02,46.11C116.35,42.92 124.50,47.15 127.32,56.63C130.22,66.33 127.75,74.83 123.26,83.49C124.90,85.18 126.57,87.47 127.97,89.35C135.40,99.71 142.91,113.35 132.15,124.25C123.05,133.48 113.10,130.16 103.60,123.43C101.15,121.69 98.17,119.31 96.02,117.10C87.71,126.48 80.92,134.33 73.36,144.39C77.38,150.29 81.89,157.54 83.10,164.70C84.43,172.57 79.60,178.52 71.78,179.61C67.69,180.10 63.56,179.14 60.11,176.89C47.46,168.56 59.15,153.14 65.00,144.38C60.68,138.67 56.86,133.95 52.04,128.62C49.71,126.05 46.24,122.80 44.16,120.32C35.16,126.22 21.03,133.89 10.83,126.73C7.50,124.38 5.25,120.78 4.60,116.74C3.14,108.16 8.97,98.77 13.77,92.04C9.28,86.66 6.21,81.79 4.00,75.02C1.00,65.79 3.59,54.80 14.03,52.13C24.74,49.39 35.86,52.82 45.30,58.02C51.66,51.78 58.01,45.74 64.23,39.33C59.42,34.55 54.32,28.85 53.38,21.85C52.68,16.73 54.08,11.53 57.25,7.44C59.99,3.87 63.35,1.72 67.81,1.16ZM69.12,150.55C64.83,157.25 54.40,170.39 68.54,172.87C80.35,173.11 76.29,163.07 72.86,156.65C72.31,155.62 69.87,151.09 69.12,150.55ZM71.30,91.43C66.60,97.66 61.83,103.84 56.46,109.52C54.45,111.65 51.88,114.31 49.58,116.10C54.51,121.06 59.24,126.23 63.73,131.59C64.46,132.46 68.75,138.18 69.21,138.48C76.06,129.45 83.35,120.75 91.04,112.42C85.93,107.39 81.25,101.86 76.34,96.62C75.65,95.88 71.96,91.77 71.30,91.43ZM119.41,89.63C114.03,97.36 106.95,105.14 100.52,112.12C104.65,115.55 108.63,119.10 113.57,121.42C116.51,122.73 119.80,123.77 122.96,122.55C125.09,121.74 127.45,119.42 128.81,117.64C131.84,113.67 130.67,108.56 128.90,104.34C126.94,99.66 124.11,95.62 121.09,91.58C120.82,91.22 119.74,89.80 119.41,89.63ZM18.49,97.13C14.57,103.19 6.32,115.47 15.11,121.34C19.22,124.08 25.38,122.26 29.61,120.57C33.30,118.94 35.62,117.62 39.06,115.48L22.88,101.01C22.26,100.46 18.89,97.29 18.49,97.13ZM46.06,66.77C37.96,74.88 30.03,82.60 22.78,91.54C26.77,95.42 30.84,98.84 35.02,102.51C38.01,105.16 40.96,107.85 43.87,110.58C44.29,110.94 44.38,111.16 44.80,111.16C46.27,110.13 47.72,108.58 49.01,107.28C53.59,102.66 57.86,97.74 61.79,92.56C63.10,90.86 65.29,87.76 66.61,86.33C63.92,83.10 49.37,67.98 46.06,66.77ZM93.19,63.47C86.22,70.55 81.32,77.97 75.42,85.76C79.39,89.80 83.26,93.94 87.04,98.15C89.57,100.94 92.96,104.79 95.69,107.28L96.34,106.51C103.18,98.92 108.96,92.69 114.81,84.23C113.26,82.36 111.22,80.35 109.49,78.60C105.81,74.87 102.01,71.27 98.10,67.79C97.00,66.81 94.18,64.17 93.19,63.47ZM40.14,62.99C34.54,59.95 25.30,57.20 18.98,58.17C16.38,58.44 13.11,59.23 11.53,61.47C6.61,68.46 12.48,79.00 16.81,84.85C17.23,85.43 17.67,85.95 18.02,86.52C19.94,84.19 21.91,81.90 23.93,79.67C29.16,73.95 34.57,68.39 40.14,62.99ZM69.30,43.92C63.38,50.12 57.28,55.95 51.14,61.91C58.92,67.69 63.86,73.41 70.43,80.26L70.65,80.47C71.25,80.07 76.25,73.00 77.23,71.77C80.43,67.73 84.16,62.47 87.98,59.04C81.91,54.10 75.17,48.92 69.30,43.92ZM121.59,67.06C122.06,60.42 120.36,51.25 111.74,51.97C106.28,53.00 102.64,55.81 98.27,58.80C103.61,63.48 108.60,67.96 113.60,73.00C115.25,74.63 116.86,76.29 118.44,77.98C119.94,74.33 121.30,71.06 121.59,67.06ZM68.51,7.99C68.25,8.01 67.98,8.04 67.72,8.07C65.68,8.66 64.14,9.78 62.85,11.44C56.26,19.93 62.38,27.85 68.58,33.93L68.85,33.99C72.54,30.12 73.91,26.12 75.28,21.06C76.62,16.12 75.28,7.65 68.51,7.99Z" fill="currentColor" fill-rule="evenodd"/></svg></div>
      <figure class="v2-bento-tile v2-bento-portrait">${aboutPortrait()}</figure>
      <div class="v2-bento-tile v2-bento-intro"><div class="v2-bento-intro-head"><p class="v2-bento-lead">Agnieszka Feherpataky</p><img class="v2-bento-intro-mark" src="/assets/v2/icons/intro-mark.svg" alt="" width="57" height="64" loading="lazy"></div>${aboutIntro().map((t, i) => `<p${i ? '' : ' class="v2-bento-statement"'}>${t}</p>`).join('')}<a class="text-link v2-bento-more" href="/o-mnie/">${tr('Więcej o mojej drodze i kwalifikacjach', 'More about my path and qualifications')}${arrow}</a></div>
      ${aboutGallery()}
      <div class="v2-bento-tile v2-bento-words"><span class="v2-bento-flower" aria-hidden="true"><img src="/assets/v2/ornaments/botanical-flower.svg" alt="" width="1059" height="1054" loading="lazy"></span><p>${tr('Ciało<i>.</i><br>Emocje<i>.</i><br>Uważność<i>.</i>', 'Body<i>.</i><br>Emotions<i>.</i><br>Mindfulness<i>.</i>')}</p></div>
      <div class="v2-bento-tile v2-bento-practices">${aboutPractices()}</div>
    </div>
  </section>`;
}

function aboutPage() {
  return `<section class="container v2-about-page" aria-labelledby="about-title">
    <figure class="v2-about-page-media">${aboutPortrait('v2-about-page-photo', 'eager')}</figure>
    <div class="v2-about-page-body">
      <h1 id="about-title">Agnieszka Feherpataky</h1>
      <p class="v2-about-page-lead">${tr('Pomagam Ci lepiej zrozumieć źródło własnych emocji, usłyszeć potrzeby i poczuć sygnały płynące z Twojego ciała.', 'I help you better understand the source of your emotions, hear your needs, and feel the signals coming from your body.')}</p>
      <div class="v2-about-page-copy">
        <p>${tr('Prowadzę w uzdrawianiu podświadomości. Wspieram Cię w pełni, łącząc naukę i świadomość jako Terapeutka Brainspotting, Nauczycielka Jogi, Medytacji i Ajurwedy.', 'I guide you in healing the subconscious. I support you wholeheartedly, bridging science and consciousness as a Brainspotting Therapist and a Teacher of Yoga, Meditation and Ayurveda.')}</p>
        <p class="v2-about-page-closing">${tr('Jestem kobietą miękkiej mocy — praktykuję spójność, w pełni żywa.', 'I am a woman of soft strength — practising coherence, fully alive.')}</p>
      </div>
      <div class="v2-about-page-actions">
        <button type="button" class="button" data-book="session">${tr('Umów sesję 1:1', 'Book a 1:1 session')}<span class="arrow">${arrow}</span></button>
      </div>
    </div>
  </section>${v2Reviews()}`;
}

const blogCats = [
  { id: 'all', pl: 'Wszystko', en: 'All' },
  { id: 'therapy', pl: 'Terapia', en: 'Therapy' },
  { id: 'yoga', pl: 'Joga', en: 'Yoga' },
  { id: 'health', pl: 'Zdrowie', en: 'Health' }
];
const blogPosts = [
  {
    id: 'mozg-cialo-oddech',
    cat: 'therapy',
    date: '2025-09-12',
    readMin: 18,
    thumb: '/assets/v2/gallery/blog-mozg-cialo.webp',
    photo: { src: '/assets/v2/gallery/sesje-healing-wide.webp', w: 1400, h: 933, pos: '50% 42%', pl: 'Praca terapeutyczna w spokojnym gabinecie z misami dźwiękowymi', en: 'Therapeutic work in a calm room with singing bowls' },
    title: {
      pl: 'Mózg, ciało i oddech – integracja Brainspottingu z praktyką jogi',
      en: 'Brain, body and breath — integrating Brainspotting with yoga practice'
    },
    excerpt: {
      pl: 'Jak kierunek spojrzenia, uważny oddech i ruch pomagają uwolnić napięcia zapisane głęboko w układzie nerwowym.',
      en: 'How gaze direction, mindful breathing and movement help release tension held deep in the nervous system.'
    },
    intro: {
      pl: 'W ostatnich latach coraz częściej mówi się o podejściu holistycznym do zdrowia i dobrostanu. Psychologia, terapia somatyczna, joga czy ajurweda — wszystkie te ścieżki zwracają uwagę na głębokie powiązanie między ciałem, umysłem i emocjami. Jednym z narzędzi, które idealnie wpisuje się w tę koncepcję, jest Brainspotting. A kiedy zestawimy ją z praktyką jogi — szczególnie świadomego oddechu — otrzymujemy potężne narzędzie wspierające proces uzdrawiania i samorozwoju.',
      en: 'In recent years, holistic approaches to health and well-being have received more and more attention. Psychology, somatic therapy, yoga and Ayurveda all point to the deep connection between body, mind and emotion. Brainspotting fits naturally into this view — and when paired with yoga practice, especially conscious breathing, it creates a grounded space for healing and personal growth.'
    },
    blocks: [
      {
        h2: { pl: 'Czym jest Brainspotting?', en: 'What is Brainspotting?' },
        p: {
          pl: ['Brainspotting to metoda terapeutyczna, która zakłada, że traumy i trudne doświadczenia zapisują się nie tylko w umyśle, ale także w ciele. Nasz wzrok i kierunek spojrzenia mogą pomóc dotrzeć do tych ukrytych „punktów” w mózgu, w których przechowywane są niewyrażone emocje. Podczas sesji terapeuta pomaga klientowi znaleźć tzw. brainspot — punkt spojrzenia związany z określonym odczuciem w ciele. To właśnie tam rozpoczyna się proces uwalniania nagromadzonego napięcia i emocji.'],
          en: ['Brainspotting is a therapeutic method built on the understanding that trauma and difficult experiences are stored not only in thoughts, but also in the body. Where we look can help us reach the deeper subcortical areas where unexpressed emotions remain held. During a session, the therapist helps you find a “brainspot” — a gaze position linked to a felt sensation in the body, opening space for stored tension to unwind.']
        }
      },
      {
        h2: { pl: 'Joga jako wsparcie procesu terapeutycznego', en: 'Yoga as support for the therapeutic process' },
        p: {
          pl: ['Praktyka jogi od wieków uczy uważności na ciało, oddech i przepływ energii. Szczególnie joga kundalini, ze swoimi technikami oddechowymi (pranajama), mantrami i medytacją, otwiera przestrzeń na głębokie doświadczanie siebie.'],
          en: ['For centuries, yoga has cultivated awareness of the body, breath and inner movement. Kundalini yoga in particular — with breathwork (pranayama), mantra and meditation — opens space for a deeper, grounded connection with yourself.']
        },
        ul: {
          pl: [
            'Joga reguluje układ nerwowy, redukując napięcie i stres.',
            'Zwiększa świadomość ciała, co ułatwia zauważanie subtelnych odczuć podczas sesji Brainspottingu.',
            'Wspiera proces uwalniania emocji poprzez ruch i oddech.',
            'Buduje zasoby — spokój, stabilność i poczucie zakorzenienia.'
          ],
          en: [
            'Regulates the nervous system, easing stress and chronic tension.',
            'Deepens body awareness, making subtle sensations easier to notice during a Brainspotting session.',
            'Supports emotional release through gentle movement and conscious breath.',
            'Builds inner resources — calm, stability and a sense of grounding.'
          ]
        },
        photo: { src: '/assets/v2/gallery/sesje-talk.webp', w: 1400, h: 933, pos: '50% 38%', pl: 'Spokojna rozmowa podczas sesji 1:1 w gabinecie', en: 'A calm conversation during a 1:1 session' }
      },
      {
        h2: { pl: 'Oddech – most między mózgiem a ciałem', en: 'Breath — a bridge between brain and body' },
        p: {
          pl: ['Oddech jest jednym z najprostszych, a jednocześnie najbardziej skutecznych narzędzi do regulacji emocji. W Brainspottingu klient jest zachęcany do obserwowania tego, co dzieje się w ciele — a świadomy oddech potrafi pogłębić ten proces.'],
          en: ['Breath is one of the simplest yet most effective tools for regulating emotion. In Brainspotting, you are invited to stay curious about bodily sensations — and conscious breathing naturally supports and deepens that process.']
        },
        ul: {
          pl: [
            'Głębokie, spokojne oddychanie aktywuje nerw błędny, odpowiedzialny za poczucie bezpieczeństwa i relaksu.',
            'Techniki oddechowe z jogi (np. oddech ognia czy naprzemienny oddech) mogą przygotować ciało i umysł do pracy terapeutycznej.',
            'W połączeniu z koncentracją wzrokową, oddech staje się „kotwicą”, która pozwala klientowi zostać w kontakcie z emocjami, zamiast przed nimi uciekać.'
          ],
          en: [
            'Slow, deep breathing activates the vagus nerve, supporting safety and calm.',
            'Yogic breathwork (such as alternate-nostril breathing or breath of fire) prepares both body and mind for deeper therapeutic work.',
            'Paired with a steady gaze, the breath acts as an anchor that helps you stay present with difficult feelings instead of pulling away.'
          ]
        }
      },
      {
        h2: { pl: 'Integracja w praktyce', en: 'Integration in practice' },
        p: {
          pl: ['Wyobraź sobie, że zaczynasz sesję jogi od kilku minut uważnej obserwacji oddechu. Twoje ciało powoli się rozluźnia, a umysł wycisza. Następnie wchodzisz w prostą pozycję siedzącą, zamykasz oczy i kierujesz wzrok w określony punkt, zwracając uwagę na pojawiające się odczucia. To, co zauważasz — napięcie w gardle, ucisk w brzuchu, ciepło w klatce piersiowej — staje się bramą do głębszego procesu.', 'Dzięki takiemu połączeniu Brainspotting i joga wzajemnie się uzupełniają:'],
          en: ['Imagine beginning practice with a few quiet minutes observing your breath. Your body softens and the mind slows down. From a comfortable seated posture, you notice a subtle sensation — tightness in the throat, pressure in the belly, warmth in the chest — and let it become the doorway into deeper processing.', 'Together, Brainspotting and yoga complement each other naturally:']
        },
        ul: {
          pl: [
            'Brainspotting pomaga dotrzeć do źródła emocji.',
            'Joga i oddech pozwalają bezpiecznie przeżyć i zintegrować doświadczenie.'
          ],
          en: [
            'Brainspotting helps reach the emotional root held beneath words.',
            'Yoga and breath allow the nervous system to move through and integrate what surfaces.'
          ]
        }
      },
      {
        h2: { pl: 'Dlaczego warto łączyć te metody?', en: 'Why combine these approaches?' },
        ul: {
          pl: [
            'Skuteczne uwalnianie napięć — ciało szybciej „oddaje” to, co było zamrożone w traumie.',
            'Głębsze poczucie obecności — dzięki pracy z oddechem łatwiej pozostać w tu i teraz.',
            'Holistyczne podejście — angażujemy nie tylko umysł, ale także ciało i energię życiową.',
            'Trwałe efekty — regularna praktyka jogi i świadomego oddechu wspiera proces terapeutyczny poza gabinetem.'
          ],
          en: [
            'Gentle release of stored tension — the body lets go of what once had to stay frozen.',
            'Deeper presence — breath keeps you anchored in the here and now.',
            'A whole-person approach — engaging thought, physical sensation and vitality together.',
            'Lasting change — a regular yoga and breath routine sustains therapeutic integration between sessions.'
          ]
        }
      }
    ]
  },
  {
    id: 'medytacja-joga-terapia',
    cat: 'yoga',
    date: '2025-09-12',
    readMin: 7,
    thumb: '/assets/v2/gallery/blog-medytacja-joga.webp',
    photo: { src: '/assets/v2/gallery/warsztaty-goa-meditation.webp', w: 1400, h: 1167, pos: '50% 42%', pl: 'Agnieszka medytuje na macie wśród zieleni', en: 'Agnieszka meditating on a mat surrounded by greenery' },
    title: {
      pl: 'Medytacja, joga i terapia – trzy ścieżki do uzdrowienia emocji',
      en: 'Meditation, yoga and therapy — three paths to healing emotions'
    },
    excerpt: {
      pl: 'Dlaczego połączenie uważnego ruchu, ciszy medytacji i rozmowy terapeutycznej działa głębiej niż sama analiza.',
      en: 'Why bringing mindful movement, stillness and therapeutic support together reaches deeper than analysis alone.'
    },
    intro: {
      pl: 'Często przychodzimy do pracy nad sobą z głową pełną pytań i przekonaniem, że jeśli tylko wszystko zrozumiemy, napięcie zniknie. Tymczasem ciało pamięta historie na długo przed tym, zanim umysł potrafi je nazwać. Połączenie medytacji, jogi i pracy terapeutycznej pozwala spotykać emocje na wszystkich trzech poziomach.',
      en: 'We often arrive at personal work convinced that if we only understand everything intellectually, the tension will ease. Yet the body holds memories long before words can reach them. Bringing meditation, yoga and therapy together lets you meet emotion across body, mind and awareness.'
    },
    blocks: [
      {
        h2: { pl: 'Kiedy sama analiza przestaje wystarczać', en: 'When thinking it through is not enough' },
        p: {
          pl: ['Rozmowa porządkuje doświadczenie i przynosi ulgę, ale przewlekły stres i niewyrażone emocje często zostają w oddechu, barkach czy brzuchu. Bez włączenia ciała wracamy do tych samych schematów mimo dobrego zrozumienia sytuacji.'],
          en: ['Conversation brings clarity and relief, yet long-held stress and unspoken feelings often stay lodged in your breath, shoulders or chest. Without inviting the body into the process, familiar patterns tend to return even when you understand them well.']
        }
      },
      {
        h2: { pl: 'Ruch jako bezpieczne wyjście z napięcia', en: 'Movement as a gentle outlet for tension' },
        p: {
          pl: ['W jodze nie chodzi o idealną formę pozycji, lecz o słuchanie sygnałów płynących z wnętrza. Płynny ruch i wydłużony wydech dają ciału wyraźny komunikat, że napięcie może stopniowo ustąpić.'],
          en: ['Yoga here is never about forcing a shape — it is about listening inward. Steady movement and a softened exhale signal to your body that it is safe enough to let go bit by bit.']
        },
        ul: {
          pl: [
            'Joga uwalnia zastój energii nagromadzony po trudnych sytuacjach.',
            'Uczy rozróżniania dyskomfortu rozwojowego od przekraczania własnych granic.',
            'Buduje zaufanie do sygnałów płynących z ciała.'
          ],
          en: [
            'Releases physical stagnation left behind after stressful periods.',
            'Teaches the difference between healthy stretch and crossing personal boundaries.',
            'Rebuilds trust in the quiet feedback your body offers.'
          ]
        }
      },
      {
        h2: { pl: 'Cisza medytacji i obecność', en: 'Stillness, meditation and presence' },
        p: {
          pl: ['Medytacja nie wymaga pustego umysłu. Jest raczej życzliwym zatrzymaniem się przy tym, co akurat jest żywe — bez oceniania i pośpiechu. W takiej przestrzeni emocje nie muszą krzyczeć, żeby zostać usłyszane.'],
          en: ['Meditation does not demand an empty mind. It is a warm pause with whatever is present right now — without rushing to fix or judge it. In that quiet space, emotions no longer have to shout to be heard.']
        }
      },
      {
        h2: { pl: 'Wspólny rytm w codzienności', en: 'Finding your own rhythm' },
        p: {
          pl: ['Każdy z tych trzech filarów wspiera pozostałe. Terapia pomaga dotrzeć do źródła schematów, ruch ułatwia ich ucieleśnienie, a medytacja uczy pozostawania blisko siebie także poza gabinetem i matą.'],
          en: ['Each of these three pillars strengthens the other two: therapy illuminates old patterns, movement helps your body integrate change, and meditation anchors presence throughout everyday life.']
        }
      }
    ]
  },
  {
    id: 'odpornosc-ajurweda',
    cat: 'health',
    date: '2025-09-12',
    readMin: 8,
    thumb: '/assets/v2/gallery/blog-ajurweda.webp',
    photo: { src: '/assets/v2/gallery/joga-half-moon.webp', w: 1400, h: 1165, pos: '50% 35%', pl: 'Agnieszka w pozycji półksiężyca — równowaga i lekkość w ciele', en: 'Agnieszka in half-moon posture — balance and steadiness in the body' },
    title: {
      pl: 'Jak wspierać odporność psychiczną i fizyczną dzięki ajurwedzie',
      en: 'How to support mental and physical resilience with Ayurveda'
    },
    excerpt: {
      pl: 'Codzienne rytuały, równowaga układu nerwowego i proste sposoby regeneracji zaczerpnięte z ajurwedy.',
      en: 'Simple daily rituals, nervous-system steadiness and gentle restoration inspired by Ayurveda.'
    },
    intro: {
      pl: 'Ajurweda patrzy na odporność nie jako na walkę z objawami, lecz jako na codzienną troskę o równowagę energii życiowej — ojas. Gdy ciało dostaje ciepło, regularność i przestrzeń na regenerację, umysł naturalnie zyskuje większą klarowność i spokój.',
      en: 'Ayurveda approaches resilience not as fighting symptoms, but as tending daily to balance and vital energy — ojas. When your body receives warmth, steadiness and true rest, the mind naturally regains clarity and ease.'
    },
    blocks: [
      {
        h2: { pl: 'Odporność zaczyna się od układu nerwowego', en: 'Resilience starts in the nervous system' },
        p: {
          pl: ['Długotrwałe przeciążenie bodźcami i ciągłe tempo osłabiają zarówno sen, jak i trawienie oraz naturalną odporność organizmu. Pierwszym krokiem w stronę równowagi jest przywrócenie poczucia rytmu.'],
          en: ['Ongoing overstimulation and constant rushing quietly wear down sleep, digestion and immunity alike. The first step back toward balance is restoring a steady, predictable rhythm.']
        }
      },
      {
        h2: { pl: 'Poranny i wieczorny rytuał bez presji', en: 'Morning and evening rituals without pressure' },
        p: {
          pl: ['W ajurwedzie największą moc mają małe, powtarzalne nawyki dopasowane do pory roku i Twojej aktualnej kondycji — nie sztywna lista zasad.'],
          en: ['In Ayurveda, the deepest support comes from small, repeatable habits tuned to the season and your actual energy — never a rigid checklist.']
        },
        ul: {
          pl: [
            'Szklanka ciepłej wody rano i kilka spokojnych oddechów przed ekranami.',
            'Ciepłe, lekkostrawne posiłki o zbliżonych porach dnia.',
            'Wieczorne wyciszenie z ograniczonym światłem na godzinę przed snem.'
          ],
          en: [
            'Warm water in the morning and a few unhurried breaths before checking screens.',
            'Warm, nourishing meals taken around steady times of day.',
            'A quiet wind-down hour before sleep with softer light and slower pace.'
          ]
        }
      },
      {
        h2: { pl: 'Uważność na sygnały zmęczenia', en: 'Listening to early signs of fatigue' },
        p: {
          pl: ['Ciało zwykle wysyła delikatne sygnały dużo wcześniej, zanim pojawi się wyczerpanie: sztywność karku, płytszy oddech, rozdrażnienie. Nauka rozpoznawania ich pozwala reagować z czułością, zanim zabraknie sił.'],
          en: ['Your body rarely reaches burnout overnight; it speaks first through subtle signals like a tight neck, shallow breathing or irritability. Learning to hear those cues early lets you rest with care rather than forcing through.']
        }
      },
      {
        h2: { pl: 'Małe kroki, które zostają na długo', en: 'Small steps that stay with you' },
        p: {
          pl: ['Zamiast zmieniać wszystko naraz, wybierz jeden drobny nawyk na najbliższy tydzień. Prawdziwa równowaga buduje się w spójności i życzliwości wobec własnego tempa.'],
          en: ['Rather than changing everything overnight, choose one gentle practice for the week ahead. Real resilience grows through consistency and kindness toward your own pace.']
        }
      }
    ]
  }
];

const blogUrl = id => `/blog/?wpis=${encodeURIComponent(id)}`;
function blogFilterKey() {
  let k = 'all';
  try { k = new URLSearchParams(location.search).get('kategoria') || 'all'; } catch {}
  return blogCats.some(c => c.id === k) ? k : 'all';
}
function blogPostId() {
  try { return new URLSearchParams(location.search).get('wpis'); } catch { return null; }
}
function blogCard(p, h = 'h2') {
  const cat = blogCats.find(c => c.id === p.cat);
  return `<article class="blog-card">
    <div class="blog-media"><img class="blog-thumb" src="${p.thumb}" width="1024" height="1024" alt="${esc(p.title[lang])}" loading="lazy" decoding="async"><span class="blog-badge">${cat[lang]}</span></div>
    <div class="blog-body">
      <${h} class="blog-title"><a href="${blogUrl(p.id)}">${p.title[lang]}</a></${h}>
      <p class="blog-desc">${p.excerpt[lang]}</p>
      <div class="blog-foot"><p class="blog-meta"><span class="blog-time">${p.readMin} ${tr('min czytania', 'min read')}</span><span class="blog-date">${dateText(p.date)}</span></p></div>
    </div>
  </article>`;
}
function blogCardsHtml(filter, h = 'h2') {
  return blogPosts.filter(p => filter === 'all' || p.cat === filter).map(p => blogCard(p, h)).join('');
}
function applyBlogFilter(key) {
  $$('[data-blog-filter]').forEach(b => {
    const on = b.dataset.blogFilter === key;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  const grid = $('.blog-grid');
  if (grid) grid.innerHTML = blogCardsHtml(key);
  try {
    const url = new URL(location.href);
    key === 'all' ? url.searchParams.delete('kategoria') : url.searchParams.set('kategoria', key);
    history.replaceState(null, '', url);
  } catch {}
}
function blogPage() {
  const k = blogFilterKey();
  return `<section class="container v2-blog-head" aria-labelledby="blog-title">
      <h1 id="blog-title">Blog</h1>
    </section>
    <section id="wpisy" class="container blog-section" aria-label="${tr('Lista artykułów', 'Articles')}">
      <div class="blog-toolbar">
        <div class="filter-row" role="group" aria-label="${tr('Kategorie bloga', 'Blog categories')}">${blogCats.map(c => `<button class="filter ${c.id === k ? 'active' : ''}" data-blog-filter="${c.id}" aria-pressed="${c.id === k}">${c[lang]}</button>`).join('')}</div>
      </div>
      <div class="blog-grid">${blogCardsHtml(k)}</div>
    </section>`;
}
function blogPostPage(id) {
  const post = blogPosts.find(p => p.id === id);
  if (!post) {
    return `<section class="container product-missing">
      <h1>${tr('Nie znaleźliśmy<br>tego wpisu.', 'We couldn\'t find<br>this article.')}</h1>
      <p>${tr('Mógł zostać przeniesiony albo adres jest niepełny.', 'It may have been moved, or the link is incomplete.')}</p>
      <a class="button" href="/blog/">${tr('Wróć do bloga', 'Back to blog')}<span class="arrow">${arrow}</span></a>
    </section>`;
  }
  const cat = blogCats.find(c => c.id === post.cat);
  document.title = `${post.title[lang]} — Blog — Agnieszka Feherpataky`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', post.excerpt[lang]);
  const related = blogPosts.filter(p => p.id !== post.id);
  const body = post.blocks.map(b => `${b.h2 ? `<h2>${b.h2[lang]}</h2>` : ''}${(b.p?.[lang] || []).map(t => `<p>${t}</p>`).join('')}${b.ul ? `<ul>${b.ul[lang].map(item => `<li>${item}</li>`).join('')}</ul>` : ''}${b.photo ? `<figure class="v2-article-figure"><img src="${b.photo.src}" width="${b.photo.w}" height="${b.photo.h}" alt="${esc(b.photo[lang])}" loading="lazy" decoding="async" style="object-position:${b.photo.pos}"></figure>` : ''}`).join('');
  return `<article class="container v2-article" aria-labelledby="article-title">
      <div class="v2-article-head">
        <nav class="breadcrumbs v2-article-crumbs" aria-label="${tr('Ścieżka', 'Breadcrumb')}"><ol><li><a href="/blog/">Blog</a></li><li><a href="/blog/?kategoria=${post.cat}">${cat[lang]}</a></li></ol></nav>
        <div class="v2-article-meta"><span class="v2-article-badge">${cat[lang]}</span><span>Agnieszka Feherpataky</span><span>${post.readMin} ${tr('min czytania', 'min read')}</span></div>
        <h1 id="article-title">${post.title[lang]}</h1>
        <p class="v2-article-lead">${post.intro[lang]}</p>
      </div>
      <figure class="v2-article-hero-media"><img src="${post.photo.src}" width="${post.photo.w}" height="${post.photo.h}" alt="${esc(post.photo[lang])}" fetchpriority="high" decoding="async" style="object-position:${post.photo.pos}"></figure>
      <div class="v2-article-body">
        ${body}
        <aside class="v2-article-cta">
          <div><h3>${tr('Chcesz porozmawiać o tym podejściu?', 'Would you like to talk about this approach?')}</h3><p>${tr('Pierwszym krokiem może być spokojna rozmowa o Twoich potrzebach i formie pracy.', 'A gentle conversation about your needs and way of working can be a simple first step.')}</p></div>
          <button type="button" class="button" data-book="session">${tr('Umów sesję 1:1', 'Book a 1:1 session')}<span class="arrow">${arrow}</span></button>
        </aside>
      </div>
    </article>
    <section class="container section related" aria-label="${tr('Pozostałe wpisy', 'Other articles')}">
      <div class="section-heading"><h2>${tr('Zobacz inne wpisy', 'Explore other articles')}</h2></div>
      <div class="blog-grid">${related.map(p => blogCard(p, 'h3')).join('')}</div>
    </section>`;
}

function privacyPage() {
  const blank = (pl, en) => `<span class="v2-legal-blank">[${tr(pl, en)}]</span>`;
  return `<article class="container v2-legal" aria-labelledby="legal-title">
    <header class="v2-legal-head">
      <nav class="breadcrumbs" aria-label="${tr('Ścieżka', 'Breadcrumb')}"><ol><li><a href="/">${tr('Strona główna', 'Home')}</a></li><li aria-current="page">${tr('Polityka prywatności', 'Privacy policy')}</li></ol></nav>
      <h1 id="legal-title">${tr('Polityka prywatności', 'Privacy policy')}</h1>
      <p class="v2-legal-lead">${tr(
        'Niniejsza Polityka prywatności zawiera informacje dotyczące przetwarzania danych osobowych przez Agnieszkę Feherpataky (',
        'This Privacy Policy provides information on the processing of personal data by Agnieszka Feherpataky ('
      )}${blank('pełna nazwa działalności / firmy do uzupełnienia', 'full registered business name to be completed')}${tr(
        ') w charakterze administratora danych w rozumieniu art. 4 pkt 7 RODO (Rozporządzenia Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r.), a także zasady korzystania z plików cookies i podobnych technologii oraz przysługujące Ci prawa.',
        ') as the data controller within the meaning of Article 4(7) of the GDPR (Regulation (EU) 2016/679 of 27 April 2016), as well as rules on cookies and similar technologies and your rights.'
      )}</p>
      <p class="v2-legal-date">${tr('Ostatnia aktualizacja:', 'Last updated:')} ${blank('data publikacji do uzupełnienia', 'publication date to be completed')}</p>
    </header>

    <div class="v2-legal-body">
      <section aria-labelledby="p1">
        <h2 id="p1">${tr('1. Administrator danych', '1. Data controller')}</h2>
        <p>${tr('Administratorem Twoich danych osobowych jest Agnieszka Feherpataky', 'The controller of your personal data is Agnieszka Feherpataky')} — ${blank('pełna nazwa firmy lub jednoosobowej działalności gospodarczej', 'full registered business name')}, ${tr('z siedzibą / adresem do korespondencji:', 'with registered / correspondence address:')} ${blank('ulica i numer, kod pocztowy, miejscowość', 'street and number, postal code, city')}, NIP: ${blank('do uzupełnienia', 'to be completed')}, ${blank('REGON / KRS — jeśli dotyczy', 'REGON / KRS — if applicable')} ${tr('(dalej: „Administrator”).', '(hereinafter: the “Controller”).')}</p>
        <p>${tr('Jeśli masz jakiekolwiek pytania dotyczące przetwarzania danych osobowych lub chcesz skorzystać z przysługujących Ci na gruncie RODO praw, skontaktuj się ze mną e-mailem pod adresem', 'If you have any questions about the processing of your personal data or wish to exercise your rights under the GDPR, contact me by email at')} ${blank('adres e-mail do uzupełnienia', 'email address to be completed')}, ${tr('telefonicznie pod numerem', 'by phone at')} ${blank('numer telefonu do uzupełnienia', 'phone number to be completed')} ${tr('lub pisemnie na adres wskazany powyżej.', 'or in writing to the address above.')}</p>
        <div class="v2-legal-slot">
          <p class="v2-legal-slot-label">${tr('Opcjonalnie — do uzupełnienia przez właścicielkę strony', 'Optional — to be completed by the site owner')}</p>
          <p>${tr('Jeżeli zapisy na sesje 1:1, praktyki jogi lub warsztaty będą obsługiwane przez zewnętrzny system rezerwacji (np. kalendarz online), w tym miejscu należy wpisać jego nazwę oraz informację o zasadach przekazywania danych.', 'If bookings for 1:1 sessions, yoga classes or workshops are handled by an external scheduling tool (e.g. an online calendar), add its name and data-transfer note here.')}</p>
        </div>
      </section>

      <section aria-labelledby="p2">
        <h2 id="p2">${tr('2. Jakie dane przetwarzamy', '2. What data we process')}</h2>
        <p>${tr('Korzystanie ze strony nie wymaga zakładania konta. Dane osobowe zbierane są wtedy, gdy kontaktujesz się przez formularz zgłoszeniowy, wiadomość e-mail, telefonicznie lub zapisujesz się na sesję indywidualną (np. Brainspotting, Chakra Healing), zajęcia jogi, medytacji albo warsztaty. W zależności od sprawy mogą to być:', 'Using this website does not require creating an account. Personal data is collected when you reach out via the booking form, email, or phone, or when you register for an individual session (e.g. Brainspotting, Chakra Healing), yoga, meditation or workshops. Depending on the inquiry, this may include:')}</p>
        <ul>
          <li>${tr('dane kontaktowe: imię i nazwisko, adres e-mail oraz numer telefonu (jeśli go podasz);', 'contact details: full name, email address and phone number (if provided);')}</li>
          <li>${tr('dane dotyczące zgłoszenia: wybrana forma spotkania lub warsztatu, preferowany termin i format (online lub stacjonarnie) oraz treść wiadomości — bez wpisywania wrażliwych danych o zdrowiu w formularzu kontaktowym;', 'inquiry details: chosen session or workshop, preferred timing and format (online or in person), and your message — without entering sensitive health data in the initial contact form;')}</li>
          <li>${tr('dane rozliczeniowe (w przypadku usług płatnych, warsztatów lub produktów ze sklepu):', 'billing and settlement details (for paid services, workshops or shop items):')} ${blank('dane do rachunku / faktury do uzupełnienia zgodnie z formą rozliczeń', 'invoice / receipt details to be completed according to your billing setup')};</li>
          <li>${tr('dane techniczne zbierane automatycznie podczas wizyty na stronie: adres IP, data i czas połączenia oraz podstawowe informacje o przeglądarce i urządzeniu.', 'technical data collected automatically during visits: IP address, date and time of connection, and basic browser and device information.')}</li>
        </ul>
        <p>${tr('Podanie danych kontaktowych jest dobrowolne, lecz niezbędne do odpowiedzi na wiadomość, ustalenia szczegółów sesji czy udziału w warsztatach.', 'Providing contact details is voluntary, though necessary to reply to your message, arrange a session or join a workshop.')}</p>
      </section>

      <section aria-labelledby="p3">
        <h2 id="p3">${tr('3. Cel i podstawa przetwarzania', '3. Purpose and legal basis of processing')}</h2>
        <p>${tr('Dane osobowe są przetwarzane w następujących celach i na następujących podstawach prawnych:', 'Personal data is processed for the following purposes and on the following legal bases:')}</p>
        <ul>
          <li>${tr('odpowiedź na zapytanie, umówienie terminu oraz realizacja sesji 1:1, zajęć jogi, medytacji, warsztatów lub zamówień — jako niezbędne do podjęcia działań na Twoje żądanie przed zawarciem umowy oraz do jej wykonania (art. 6 ust. 1 lit. b RODO);', 'answering inquiries, scheduling and delivering 1:1 sessions, yoga, meditation, workshops or orders — necessary to take steps at your request prior to entering into a contract and for its performance (Art. 6(1)(b) GDPR);')}</li>
          <li>${tr('wystawienie i przechowywanie dokumentów księgowych oraz wypełnienie obowiązków podatkowych i rachunkowych (art. 6 ust. 1 lit. c RODO);', 'issuing and storing accounting documents and fulfilling tax and accounting obligations (Art. 6(1)(c) GDPR);')}</li>
          <li>${tr('kontakt organizacyjny dotyczący umówionych spotkań (w tym potwierdzenia i zmiany terminu), obsługa reklamacji oraz ustalenie, dochodzenie lub obrona przed ewentualnymi roszczeniami — w prawnie uzasadnionym interesie Administratora (art. 6 ust. 1 lit. f RODO);', 'organisational correspondence regarding scheduled sessions (including confirmations and rescheduling), handling complaints, and establishing, pursuing or defending legal claims — in the Controller\'s legitimate interest (Art. 6(1)(f) GDPR);')}</li>
          <li>${tr('zapewnienie bezpieczeństwa, ciągłości i sprawnego działania strony internetowej (art. 6 ust. 1 lit. f RODO);', 'ensuring the security, stability and proper operation of the website (Art. 6(1)(f) GDPR);')}</li>
          <li>${blank('opcjonalnie: wysyłka newslettera lub informacji o nowych warsztatach i wydarzeniach — wyłącznie na podstawie Twojej dobrowolnej zgody (art. 6 ust. 1 lit. a RODO), jeśli usługa zostanie uruchomiona', 'optional: sending a newsletter or updates on upcoming workshops and events — solely on the basis of your voluntary consent (Art. 6(1)(a) GDPR), if enabled')}.</li>
        </ul>
        <p>${tr('Wobec osób korzystających ze strony nie jest stosowane w pełni zautomatyzowane podejmowanie decyzji ani profilowanie wywołujące skutki prawne.', 'No fully automated decision-making or profiling producing legal effects is carried out with respect to visitors.')}</p>
      </section>

      <section aria-labelledby="p4">
        <h2 id="p4">${tr('4. Jak długo przechowujemy dane', '4. How long we keep your data')}</h2>
        <p>${tr('Dane osobowe przechowywane są nie dłużej, niż jest to niezbędne do realizacji wskazanych celów:', 'Personal data is stored for no longer than necessary to achieve the stated purposes:')}</p>
        <ul>
          <li>${tr('dane związane z rezerwacją i realizacją sesji, zajęć lub warsztatów (art. 6 ust. 1 lit. b RODO) — przez czas współpracy, a następnie do upływu terminu przedawnienia roszczeń wynikającego z przepisów Kodeksu cywilnego', 'data related to bookings and delivery of sessions, classes or workshops (Art. 6(1)(b) GDPR) — for the duration of cooperation and until expiry of statutory limitation periods under civil law')} ${blank('lub inny okres do uzupełnienia, jeśli dotyczy', 'or another period to be completed, if applicable')};</li>
          <li>${tr('dokumenty księgowe i rozliczeniowe (art. 6 ust. 1 lit. c RODO) — przez 5 lat, licząc od końca roku kalendarzowego, w którym upłynął termin płatności podatku;', 'accounting and billing documents (Art. 6(1)(c) GDPR) — for 5 years from the end of the calendar year in which the tax payment deadline expired;')}</li>
          <li>${tr('korespondencja i zapytania przetwarzane na podstawie prawnie uzasadnionego interesu (art. 6 ust. 1 lit. f RODO) — przez czas potrzebny do załatwienia sprawy lub do momentu wniesienia skutecznego sprzeciwu, a w razie sporu do prawomocnego zakończenia postępowania;', 'correspondence and inquiries processed under legitimate interest (Art. 6(1)(f) GDPR) — for the time needed to resolve the matter or until a valid objection is raised, and in the event of a dispute until its final conclusion;')}</li>
          <li>${tr('dane przetwarzane na podstawie zgody (np. newsletter, jeśli dotyczy) — do momentu jej wycofania.', 'data processed on the basis of consent (e.g. newsletter, if applicable) — until consent is withdrawn.')}</li>
        </ul>
      </section>

      <section aria-labelledby="p5">
        <h2 id="p5">${tr('5. Komu przekazujemy dane', '5. Who we share data with')}</h2>
        <p>${tr('Dane osobowe nie są sprzedawane ani udostępniane podmiotom trzecim do celów reklamowych. W zakresie niezbędnym do działania strony i organizacji spotkań odbiorcami danych mogą być:', 'Personal data is never sold or shared with third parties for advertising purposes. To the extent necessary to operate the website and organise sessions, recipients may include:')}</p>
        <ul>
          <li>${tr('dostawca hostingu strony internetowej i poczty elektronicznej:', 'website hosting and email service provider:')} ${blank('nazwa dostawcy do uzupełnienia', 'provider name to be completed')};</li>
          <li>${tr('zewnętrzne narzędzia wspierające zapisy, płatności online lub wysyłkę wiadomości (jeśli są używane):', 'external booking, online payment or mailing tools (if used):')} ${blank('nazwy dostawców — np. system rezerwacji, operator płatności, platforma newslettera — do uzupełnienia lub usunięcia', 'provider names — e.g. booking tool, payment operator, newsletter service — to be completed or removed')};</li>
          <li>${tr('podmioty wspierające obsługę księgową, podatkową lub prawną (jeśli dotyczy):', 'accounting, tax or legal advisors (if applicable):')} ${blank('biuro rachunkowe / doradztwo — do uzupełnienia lub usunięcia', 'accounting firm / advisors — to be completed or removed')};</li>
          <li>${tr('uprawnione organy państwowe lub sądy, gdy obowiązek przekazania danych wynika wprost z przepisów prawa.', 'authorised public authorities or courts where disclosure is required by law.')}</li>
        </ul>
        <p>${tr('Jeżeli w związku z wybranymi narzędziami IT dane byłyby przekazywane poza Europejski Obszar Gospodarczy (EOG), transfer odbywa się wyłącznie na podstawie decyzji Komisji Europejskiej stwierdzającej odpowiedni stopień ochrony albo standardowych klauzul umownych zatwierdzonych przez Komisję Europejską; masz prawo uzyskać informacje o tych zabezpieczeniach.', 'Where selected IT providers transfer data outside the European Economic Area (EEA), transfers occur solely under an EU adequacy decision or Standard Contractual Clauses approved by the European Commission; you have the right to request information on those safeguards.')}</p>
      </section>

      <section aria-labelledby="p6">
        <h2 id="p6">${tr('6. Twoje prawa', '6. Your rights')}</h2>
        <p>${tr('Zgodnie z RODO przysługuje Ci:', 'Under the GDPR, you have the right to:')}</p>
        <ul>
          <li>${tr('prawo dostępu do swoich danych osobowych (w tym informacji o celach i sposobach ich przetwarzania) oraz otrzymania ich kopii;', 'access your personal data (including information on processing purposes and methods) and receive a copy of it;')}</li>
          <li>${tr('prawo do sprostowania danych, gdy są nieprawidłowe lub niekompletne;', 'rectify your data if it is inaccurate or incomplete;')}</li>
          <li>${tr('prawo do usunięcia danych, jeżeli nie są już niezbędne do celów przetwarzania, cofnięto zgodę lub brak innej podstawy do ich dalszego przechowywania;', 'request erasure of your data when it is no longer necessary, consent has been withdrawn, or no other legal basis applies;')}</li>
          <li>${tr('prawo do ograniczenia przetwarzania danych (np. na czas weryfikacji ich prawidłowości lub oceny zasadności sprzeciwu);', 'restrict processing of your data (e.g. while verifying its accuracy or assessing an objection);')}</li>
          <li>${tr('prawo do przenoszenia danych przetwarzanych w sposób zautomatyzowany na podstawie zgody lub umowy;', 'data portability for data processed by automated means on the basis of consent or contract;')}</li>
          <li>${tr('prawo do wniesienia w dowolnym momencie sprzeciwu wobec przetwarzania danych opartego na naszym prawnie uzasadnionym interesie (art. 6 ust. 1 lit. f RODO) z przyczyn związanych z Twoją szczególną sytuacją;', 'object at any time, on grounds relating to your particular situation, to processing based on legitimate interest (Art. 6(1)(f) GDPR);')}</li>
          <li>${tr('prawo do wycofania zgody w dowolnym momencie (gdy przetwarzanie odbywa się na jej podstawie), bez wpływu na zgodność z prawem przetwarzania przed jej wycofaniem;', 'withdraw consent at any time (where processing relies on consent), without affecting the lawfulness of processing prior to withdrawal;')}</li>
          <li>${tr('prawo wniesienia skargi do organu nadzorczego — Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa).', 'lodge a complaint with the supervisory authority — the President of the Personal Data Protection Office (ul. Stawki 2, 00-193 Warsaw, Poland).')}</li>
        </ul>
      </section>

      <section aria-labelledby="p7">
        <h2 id="p7">${tr('7. Pliki cookies i usługi zewnętrzne', '7. Cookies and external services')}</h2>
        <p>${tr('W obecnej wersji strona nie używa plików cookies do analityki, statystyk ani wyświetlania reklam. W pamięci przeglądarki (localStorage) zapisywane są wyłącznie niezbędne ustawienia techniczne, takie jak wybrany język strony (PL/EN), aby ułatwić korzystanie z serwisu. Możesz je w każdej chwili usunąć lub zablokować w ustawieniach swojej przeglądarki (np. Chrome, Firefox, Opera, Safari).', 'In its current version, this website does not use cookies for analytics, statistics or advertising. Only essential technical preferences, such as your selected language (PL/EN), are stored in browser localStorage for convenience. You can clear or block these at any time in your browser settings (e.g. Chrome, Firefox, Opera, Safari).')}</p>
        <div class="v2-legal-slot">
          <p class="v2-legal-slot-label">${tr('Do uzupełnienia przed uruchomieniem wersji finalnej', 'To be completed before final launch')}</p>
          <p>${tr('Jeśli przed publikacją zostaną wdrożone narzędzia analityczne (np. Google Analytics, Meta Pixel), formularz z ochroną antyspamową, płatności online lub wtyczki mediów społecznościowych (np. Facebook, Instagram), wpisz tutaj ich nazwy, zakres zbieranych danych technicznych oraz zasady zarządzania zgodami na cookies.', 'If analytics tools (e.g. Google Analytics, Meta Pixel), anti-spam protection, online payments or social media integrations (e.g. Facebook, Instagram) are added prior to launch, describe them here along with cookie consent management details.')}</p>
        </div>
        <p>${tr('W związku ze stosowaniem plików cookies i podobnych technologii na urządzeniu końcowym przysługuje Ci także prawo wniesienia skargi do Prezesa Urzędu Komunikacji Elektronicznej.', 'With respect to cookies and similar technologies stored on your terminal device, you also have the right to lodge a complaint with the President of the Office of Electronic Communications (UKE).')}</p>
      </section>

      <section aria-labelledby="p8">
        <h2 id="p8">${tr('8. Zmiany polityki', '8. Changes to this policy')}</h2>
        <p>${tr('Niniejsza Polityka prywatności może być aktualizowana w przypadku zmian w funkcjonowaniu strony, wdrożenia systemu rezerwacji lub sklepu online albo zmian w obowiązujących przepisach prawa. Aktualna wersja dokumentu wraz z datą ostatniej aktualizacji jest zawsze dostępna na tej stronie.', 'We may update this Privacy Policy when the website features, online booking or shop setup, or applicable laws change. The current version together with the latest update date is always published on this page.')}</p>
      </section>
    </div>
  </article>`;
}

// 18.11.2026: an answer reads in two levels. The first sentence is the point (larger, ink, medium weight); the rest supports it (regular,
// olive-tinted). The copy is only cut at the end of the first sentence, nothing is rewritten. No lookbehind (older iOS Safari rejects it).
function answerHtml(text) {
  const m = text.match(/^(.+?[.!?])\s+(?=[A-ZĄĆĘŁŃÓŚŹŻА-ЯІЇЄҐ„«])([\s\S]+)$/);
  return m ? `<p class="v2-answer-lead">${m[1]}</p><p class="v2-answer-more">${m[2]}</p>` : `<p class="v2-answer-lead">${text}</p>`;
}

// 18.11.2026: the Sesje 1:1 photo is a four-slide slider like the About bento (web-sized copies in assets/v2/gallery/).
// 23.11.2026: the slides are now the client's real session shoot (conversation, hands-on work, a koshi chime, singing bowl), JPEG q78-80 (~400-500 KB each, from ~6 MB originals).
const sessionGallery = () => galleryHtml([
  ['/assets/v2/gallery/sesje-talk.webp', 1400, 933, 'talk', tr('Rozmowa podczas sesji w jasnym gabinecie', 'A conversation during a session in a bright room')],
  ['/assets/v2/gallery/sesje-healing-wide.webp', 1400, 933, 'healing-wide', tr('Praca z dłońmi przy głowie klienta, w tle misy dźwiękowe i kwiaty', 'Hands-on work at the client\'s head, with singing bowls and flowers nearby')],
  ['/assets/v2/gallery/sesje-bowl.webp', 1400, 933, 'bowl', tr('Misa dźwiękowa w dłoniach podczas sesji', 'A singing bowl in hands during a session')],
  ['/assets/v2/gallery/warsztaty-goa-session.webp', 1400, 1108, 'goa-session', tr('Rozmowa przy drewnianym stole w tropikalnym ogrodzie z użyciem wskaźnika Brainspotting', 'A 1:1 session at a wooden table in a tropical garden using a Brainspotting pointer')]
], 'v2-session-gallery', tr('Zdjęcia z sesji', 'Photos from sessions'));

function v2Sessions() {
  // 17.11.2026: four questions and answers (client copy) replace the two placeholder rows and the separate "Nie wiesz, który
  // kierunek wybrać?" note; the per-row "Zapytaj o sesję 1:1" links are gone, one general button sits with the headline (the single primary action); the four questions are a quiet reference list.
  // The Ukrainian text is a translation to be approved.
  const rows = [
    ['session-first', tr('Jak wygląda pierwszy krok?', 'How do I get started?'),
      tr('Skorzystaj z formularza i napisz krótko, z czym chcesz przyjść. Możesz opisać konkretną trudność albo po prostu zaznaczyć, że potrzebujesz rozmowy. Odezwę się do Ciebie, aby ustalić termin i odpowiedzieć na pytania przed pierwszą sesją.',
         'Use the form to share a little about what brings you here. You can describe a specific difficulty or simply say that you need someone to talk to. I\'ll get in touch to arrange a time and answer your questions before your first session.')],
    ['session-expect', tr('Czego możesz się spodziewać?', 'What can you expect?'),
      tr('Podczas spotkania przyglądamy się temu, co przeżywasz i jak wpływa to na Twoją codzienność. Rozmowa może dotyczyć emocji, relacji oraz tego, co odczuwasz w ciele. Nie musisz poruszać wszystkich tematów od razu. Jest miejsce na pytania, chwilę namysłu i przerwy, kiedy ich potrzebujesz.',
         'During a session, we explore what you are going through and how it affects your everyday life. We may talk about emotions, relationships and what you feel in your body. You don\'t have to cover everything at once. There is room for questions, time to reflect and breaks whenever you need them.')],
    ['session-format', tr('Format i szczegóły spotkania', 'Session format and details'),
      tr('Przed potwierdzeniem sesji ustalimy jej format, czas trwania i koszt. Otrzymasz też informacje organizacyjne potrzebne do udziału w spotkaniu. Wszystko będzie jasne z wyprzedzeniem, aby spokojnie zdecydować, czy proponowane warunki Ci odpowiadają.',
         'Before confirming your session, we will agree on the format, duration and cost. You will also receive the practical information you need to take part. Everything will be clear in advance, so you can take your time deciding whether the arrangements work for you.')],
    ['session-direction', tr('Nie wiesz, który kierunek wybrać?', 'Not sure where to start?'),
      tr('Nie musisz znać nazw metod ani od razu wybierać konkretnej usługi. Możesz zacząć od prostego: „Nie wiem, czego potrzebuję, ale chcę o tym porozmawiać”. Pomogę Ci przyjrzeć się dostępnym formom wsparcia i wybrać, od czego zacząć.',
         'You don\'t need to know the names of different methods or choose a specific service straight away. You can start with something as simple as: “I\'m not sure what I need, but I\'d like to talk about it.” I\'ll help you explore the available forms of support and decide where to begin.')]
  ];
  const faq = `<div class="v2-services accordion-group">${rows.map(([id, title, text], i) => detail(id, title, answerHtml(text)).replace('<details', i ? '<details' : '<details open')).join('')}</div>`;
  return `<section id="sesje" class="v2-section v2-container v2-sessions">
    <div class="v2-session-grid"><div class="v2-session-intro"><h2>${tr('Sesje 1:1', '1:1 sessions')}</h2><p>${tr('Rozmowa, uważność i miejsce na Twoje doświadczenie. W swoim tempie.', 'Conversation, mindfulness and space for your experience. At your own pace.')}</p>${bookButton(tr('Umówmy się na rozmowę', 'Let\'s arrange a chat'), 'session')}${sessionGallery()}</div>
      ${faq}</div>
  </section>`;
}

// 18.11.2026: Studio Jogi uses the same UI logic as Sesje 1:1 (header band, one button, photo slider + list side by side, soft rows
// with a plain fill hover, smooth accordion, two-level answers) on the dark olive section. The button keeps the existing wording
// "Zapytaj o praktykę" and opens the form with "I need help choosing"; the per-row buttons are gone.
// 23.11.2026: the Studio Jogi slider is the client's yoga shoot (DSC09385, 09351, 09319, 09397). Each photo is cropped on the model (body centred
// in a 1.2:1 frame) and saved at 1500 px wide, JPEG q80 (~380-500 KB each, from 5-42 MB originals), so object-position stays at the centre.
const yogaGallery = () => galleryHtml([
  ['/assets/v2/gallery/joga-gomukhasana.webp', 1400, 1167, 'gomukhasana', tr('Agnieszka w pozycji jogi, dłonie złożone przed twarzą, na fioletowej macie', 'Agnieszka in a seated yoga pose with hands joined in front of her face, on a purple mat')],
  ['/assets/v2/gallery/joga-half-moon.webp', 1400, 1167, 'half-moon', tr('Agnieszka w pozycji półksiężyca w jasnym studio', 'Agnieszka in a half-moon pose in a bright studio')],
  ['/assets/v2/gallery/joga-side-plank.webp', 1400, 1167, 'side-plank', tr('Agnieszka w pozycji bocznej deski, portret w żółtym stroju', 'Agnieszka in a side plank, a close portrait in yellow activewear')],
  ['/assets/v2/gallery/joga-boat.webp', 1400, 1167, 'boat', tr('Agnieszka w pozycji łodzi na macie, w ciepłym świetle', 'Agnieszka in boat pose on a mat in warm light')]
], 'v2-session-gallery', tr('Zdjęcia z praktyk jogi', 'Photos from yoga practices'));

function v2Yoga() {
  // Client copy (18.11.2026). The Ukrainian text is a translation to be approved.
  const answers = {
    kundalini: tr('Joga Kundalini łączy ruch, oddech i medytację. Podczas praktyki kierujemy uwagę na odczucia w ciele i to, co dzieje się w danej chwili. To propozycja dla osób, które chcą poznawać jogę także poprzez skupienie i świadomą pracę z oddechem.',
      'Kundalini yoga brings together movement, breathing and meditation. During practice, we pay attention to sensations in the body and what is happening in the present moment. It is an option for anyone who wants to explore yoga through focus and conscious breathing as well as movement.'),
    flow: tr('To płynne przechodzenie między pozycjami w rytmie oddechu. Poszczególne ruchy tworzą sekwencje, w których jest miejsce na aktywność, koncentrację i odpoczynek. Ta forma może być Ci bliska, jeśli lubisz poznawać ciało poprzez ruch.',
      'Flow yoga is a way of moving smoothly between poses in time with your breath. Individual movements form sequences with room for activity, focus and rest. This style may feel right for you if you enjoy getting to know your body through movement.'),
    combo: tr('To możliwość korzystania z obu form jogi. Możesz doświadczać płynnych sekwencji Flow oraz praktyk oddechowych i medytacyjnych Kundalini. Wybór dla osób, które chcą poznawać różne sposoby pracy z ciałem i rozwijać regularną praktykę.',
      'This option lets you take part in both forms of yoga. You can experience the flowing sequences of Flow alongside the breathing and meditation practices of Kundalini. It is a choice for anyone who wants to explore different ways of working with the body and build a regular practice.')
  };
  return `<section id="joga" class="v2-yoga"><div class="v2-container v2-section">
    <div class="v2-session-grid"><div class="v2-session-intro"><h2>${tr('Studio Jogi', 'Studio Jogi')}</h2><p>${tr('Ruch. Oddech. Obecność. Wybierz praktykę, która jest Ci bliska.', 'Movement. Breath. Presence. Choose a practice that feels right for you.')}</p>${bookButton(tr('Zapytaj o praktykę', 'Ask about classes'), 'help')}${yogaGallery()}</div>
      <div class="v2-services accordion-group">${['kundalini', 'flow', 'combo'].map((id, i) => detail('yoga-' + id, label(id), answerHtml(answers[id])).replace('<details', i ? '<details' : '<details open')).join('')}</div></div>
  </div></section>`;
}

function v2Upcoming() {
  // 19.11.2026: a full-width floral divider frames the section above and below (it sits outside the container so it runs edge to edge; the same strip, mirrored underneath so the dots face the content both times).
  const divider = pos => `<div class="v2-divider v2-divider--${pos}" aria-hidden="true"><img src="/assets/v2/ornaments/floral-divider.svg" alt="" width="1571" height="80" loading="lazy" decoding="async"></div>`;
  return `${divider('top')}<section id="najblizsze" class="v2-section v2-container v2-upcoming">
    <div class="v2-section-top"><h2>${tr('Najbliższe wydarzenia', 'Upcoming events')}</h2><p>${tr('Najbliższe wydarzenia z kalendarza.<br>W prototypie — przykładowe dane w miejscu wtyczki.', 'Upcoming events from the calendar.<br>In this prototype, example data stands in for the calendar plugin.')}</p></div>
    <div class="v2-event-cards">${v2EventCards(events.filter(e => e.status !== 'ended'))}</div>
  </section>${divider('bottom')}`;
}

// 19.11.2026: Warsztaty uses the same UI logic as Sesje 1:1 (header band, one button, photo slider + list side by side, soft rows with a
// plain fill hover, smooth accordion, two-level answers). The five programs are the rows; each opens its short description and a quiet
// link to the program on /warsztaty/ (the rows used to be plain links). The old "Odkryj siebie — cykl 12 warsztatów" caption is gone with
// the single photo; the cycle is the first row's title. Photos are existing ones (no workshop photos yet), so some repeat other sections.
// 23.11.2026: the Warsztaty slider is the client's Goa shoot (SLK59081, SLK59346, SLK59383, "sample edit-2"), each cropped on the model to ~1.2:1
// and saved at 1500 px wide, JPEG q80 (~210-510 KB, from 1-17 MB originals).
const workshopGallery = () => galleryHtml([
  ['/assets/v2/gallery/warsztaty-goa-meditation.webp', 1400, 1167, 'goa-meditation', tr('Agnieszka medytuje na macie wśród drzew nad morzem', 'Agnieszka meditating on a mat among trees by the sea')],
  ['/assets/v2/gallery/warsztaty-goa-twirl.webp', 1400, 1167, 'goa-twirl', tr('Agnieszka w białej sukience tańczy na plaży', 'Agnieszka in a white dress twirling on the beach')],
  ['/assets/v2/gallery/warsztaty-goa-warrior.webp', 1400, 1168, 'goa-warrior', tr('Agnieszka w głębokim przysiadzie na plaży o zachodzie słońca', 'Agnieszka in a deep squat on the beach at sunset')]
], 'v2-session-gallery', tr('Zdjęcia z warsztatów i praktyk', 'Photos from workshops and practices'));

function v2Workshops() {
  const list = `<div class="v2-services accordion-group">${programs.map((p, i) => detail('workshop-' + p.id, label(p.id), answerHtml(p[lang]) + `<a class="text-link" href="/warsztaty/#${p.id}">${tr('Zobacz program', 'View the programme')}</a>`).replace('<details', i ? '<details' : '<details open')).join('')}</div>`;
  return `<section id="warsztaty" class="v2-section v2-container v2-workshops">
    <div class="v2-session-grid"><div class="v2-session-intro"><h2>${tr('Warsztaty', 'Workshops')}</h2><p>${tr('Praktyka, refleksja i wspólne doświadczenie. Znajdź temat, który jest Ci teraz bliski.', 'Practice, reflection and shared experience. Find a topic that speaks to you right now.')}</p><a class="button" href="/warsztaty/">${tr('Poznaj warsztaty', 'Explore workshops')}${arrow}</a>${workshopGallery()}</div>
      ${list}</div>
  </section>`;
}

function v2School() {
  return `<section id="szkola" class="v2-school"><div class="v2-container v2-section">
    ${v2SectionLabel('05', 'Szkoła Klarowności', 'School of Clarity')}
    <div class="v2-school-grid"><div><h2>${tr('Zrób miejsce<br>na nowe.', 'Make space<br>for something new.')}</h2><p class="lead">${tr('Szkoła Klarowności', 'School of Clarity')}</p><p>${tr('Miejsce na głębszą praktykę i naukę. Napisz, jeśli chcesz otrzymać informacje o programie i kolejnych spotkaniach.', 'A space for deeper practice and learning. Get in touch if you\'d like information about the programme and upcoming sessions.')}</p>${bookButton(tr('Zapytaj o program', 'Ask about the programme'), 'school')}</div>${img('agnieszka-beach.jpg', tr('Agnieszka podczas praktyki na plaży', 'Agnieszka during a practice on the beach'))}</div>
  </div></section>`;
}

function v2EventsAndBlog() {
  return `<section id="wydarzenia" class="v2-section v2-container v2-all-events">
    ${v2SectionLabel('06', 'Wydarzenia', 'Events')}
    <div class="v2-section-top"><h2>${tr('Wspólne<br>doświadczenia.', 'Shared<br>experiences.')}</h2><p>${tr('Online, w studio i w swoim tempie.<br>Pokazane terminy są przykładowe.', 'Online, in the studio and at your own pace.<br>The dates shown are examples.')}</p></div>
    <div class="filter-row" aria-label="${tr('Filtruj wydarzenia', 'Filter events')}">${[['all', tr('Wszystkie', 'All')], ['online', 'Online'], ['studio', tr('W studio', 'In the studio')], ['ended', tr('Archiwum', 'Archive')]].map(([id, text]) => `<button class="filter ${id === 'all' ? 'active' : ''}" data-event-filter="${id}" aria-pressed="${id === 'all'}">${text}</button>`).join('')}</div>
    <div class="events-grid event-results">${events.map(e => eventCard(e)).join('')}</div>
  </section>
  <section id="blog" class="v2-section v2-container v2-blog">
    ${v2SectionLabel('07', 'Blog', 'Blog')}
    <div class="v2-section-top"><h2>${tr('Chwila na refleksję.', 'A moment for reflection.')}</h2><p>${tr('Teksty robocze.<br>Podgląd tematów z materiałów.', 'Draft texts.<br>A preview of topics from the source materials.')}</p></div>
    <div class="blog-grid">${[['joga.jpg', tr('Ruch, oddech i chwila dla siebie', 'Movement, breath and a moment for yourself')], ['brainspotting.jpg', tr('Jak przygotować się do pierwszej rozmowy', 'How to prepare for your first conversation')], ['agnieszka-meditation.jpg', tr('Uważność w codzienności', 'Mindfulness in everyday life')]].map(([photo, title], i) => `<button class="blog-card" data-info="article-${i}">${img(photo, title)}<span>${tr('Materiał w przygotowaniu', 'Content in preparation')}</span><h3>${title}</h3><span class="blog-arrow">${arrow}</span></button>`).join('')}</div>
  </section>`;
}

function v2Shop() {
  return `<section id="sklep" class="v2-section v2-container v2-shop">
    ${v2SectionLabel('05', 'Sklep', 'Shop')}
    <div class="v2-section-top"><h2>${tr('Dobre rzeczy<br>dla siebie.', 'Good things<br>for yourself.')}</h2><p>${tr('Materiały do praktyki i własnej refleksji.<br>Katalog pokazowy, bez zakupów online.', 'Materials for practice and personal reflection.<br>Demo catalogue, no online purchases.')}</p></div>
    <div class="shop-grid">${shopProducts('all', 3, 'h3')}</div>
    <a class="button v2-shop-cta" href="/sklep/">${tr('Zobacz sklep', 'Visit the shop')}${arrow}</a>
  </section>`;
}

// Single source of truth for testimonial categories (`reviewCats`).
// Each entry in `v2Testimonials` accepts `cat: 'sessions' | 'yoga' | 'workshops' | 'retreat'` (or an array of IDs).
const reviewCats = [
  { id: 'all', pl: 'Wszystkie', en: 'All' },
  { id: 'sessions', pl: 'Sesje', en: 'Sessions' },
  { id: 'yoga', pl: 'Yoga i Medytacja', en: 'Yoga & Meditation' },
  { id: 'workshops', pl: 'Warsztaty', en: 'Workshops' },
  { id: 'retreat', pl: 'Retreat Bali, India', en: 'Retreat Bali, India' }
];

const v2Testimonials = [
  {
    cat: 'sessions',
    initials: 'KM',
    author: 'Katarzyna M.',
    service: { pl: 'Brainspotting', en: 'Brainspotting' },
    lead: {
      pl: '„Po kilku sesjach poczułam ulgę w miejscach w ciele, które od lat niosły napięcie.”',
      en: '“After just a few sessions I felt a quiet release in places of my body that had carried tension for years.”'
    },
    body: {
      pl: 'Agnieszka słucha tak uważnie i spokojnie, że po raz pierwszy nie musiałam niczego udawać.',
      en: 'Agnieszka listens so calmly and attentively that, for the first time, I didn\'t have to pretend.'
    }
  },
  {
    cat: 'yoga',
    initials: 'MK',
    author: 'Michał K.',
    service: { pl: 'Studio Jogi', en: 'Studio Jogi' },
    fb: true,
    lead: {
      pl: '„Praktyka oddechu i ruchu u Agnieszki dała mi codzienny punkt oparcia.”',
      en: '“Practising breath and movement with Agnieszka gave me a steady daily anchor.”'
    },
    body: {
      pl: 'Wychodzę ze spotkań z jaśniejszą głową i spokojniejszym oddechem, nawet w najbardziej intensywnym tygodniu.',
      en: 'I walk out of every session with a clearer mind and an easier breath, even in the busiest weeks.'
    }
  },
  {
    cat: 'workshops',
    initials: 'AS',
    author: 'Anna S.',
    service: { pl: 'Warsztaty', en: 'Workshops' },
    lead: {
      pl: '„To była jedna z najważniejszych przestrzeni, w jakich byłam — bez oceniania i pośpiechu.”',
      en: '“It was one of the most supportive spaces I have ever stepped into — with no judgement and no rushing.”'
    },
    body: {
      pl: 'Z ogromnym szacunkiem do własnych granic i indywidualnego tempa każdego z nas.',
      en: 'Held with deep respect for personal boundaries and each person\'s own pace.'
    }
  },
  {
    cat: 'sessions',
    initials: 'TW',
    author: 'Tomasz W.',
    service: { pl: 'Sesje 1:1', en: '1:1 sessions' },
    fb: true,
    lead: {
      pl: '„Pierwszy raz od dawna poczułem, że nie muszę niczego naprawiać na siłę.”',
      en: '“For the first time in ages I felt I didn\'t have to force anything to get fixed.”'
    },
    body: {
      pl: 'Wystarczyło zwolnić, posłuchać ciała i pozwolić emocjom wybrzmieć w bezpiecznym tempie.',
      en: 'It was enough to slow down, listen to the body and let emotions move at a safe pace.'
    }
  },
  {
    cat: 'sessions',
    initials: 'EN',
    author: 'Ewa N.',
    service: { pl: 'Brainspotting', en: 'Brainspotting' },
    lead: {
      pl: '„Niesamowite, jak wiele można usłyszeć, kiedy ciało wreszcie dostaje bezpieczną przestrzeń.”',
      en: '“It amazed me how much becomes clear once the body is finally given a safe space.”'
    },
    body: {
      pl: 'Delikatne prowadzenie sprawiło, że trudne emocje przestały mnie przytłaczać na co dzień.',
      en: 'Gentle guidance helped me stop feeling overwhelmed by heavy emotions in everyday life.'
    }
  },
  {
    cat: 'yoga',
    initials: 'PZ',
    author: 'Piotr Z.',
    service: { pl: 'Studio Jogi', en: 'Studio Jogi' },
    fb: true,
    lead: {
      pl: '„Każde zajęcia to prawdziwy reset — wracam z nich do siebie i do spokoju.”',
      en: '“Every class feels like a real reset — I come back to myself and to steadiness.”'
    },
    body: {
      pl: 'Nawet kilkanaście minut świadomego oddechu zmienia sposób, w jaki przeżywam cały tydzień.',
      en: 'Even a brief stretch of conscious breathing shifts how I move through the whole week.'
    }
  }
];

const reviewCardHtml = (item, i) => {
  const fbLink = item.fb ? `<a class="v2-review-fb" href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer"><img src="/assets/v2/icons/facebook.png" width="16" height="16" alt="" loading="lazy">${tr('Zobacz na Facebooku', 'See on Facebook')}</a>` : '';
  return `<article class="v2-review-card">
  <span class="v2-review-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
  <blockquote class="v2-review-quote">
    <p class="v2-review-lead">${item.lead[lang]}</p>
    <p class="v2-review-support">${item.body[lang]}</p>
  </blockquote>
  <div class="v2-review-author">
    <span class="v2-review-avatar" aria-hidden="true">${item.initials}</span>
    <div class="v2-review-who">
      <p class="v2-review-name">${item.author}</p>
      <p class="v2-review-meta"><span>${item.service[lang]}</span>${fbLink}</p>
    </div>
  </div>
</article>`;
};

const reviewMatches = (item, cat) => cat === 'all' || (Array.isArray(item.cat) ? item.cat.includes(cat) : item.cat === cat);
const filteredReviews = (cat = 'all') => v2Testimonials.filter(item => reviewMatches(item, cat));

const reviewStageHtml = (cat = 'all') => {
  const items = filteredReviews(cat);
  if (!items.length) {
    const activeCat = reviewCats.find(c => c.id === cat);
    const plName = activeCat ? activeCat.pl : '';
    const enName = activeCat ? activeCat.en : '';
    return `<div class="v2-review-empty">
      <p class="v2-review-empty-lead">${tr(`Wkrótce pojawią się tu słowa uczestniczek z kategorii „${plName}”.`, `Testimonials for “${enName}” will appear here soon.`)}</p>
      <p class="v2-review-empty-sub">${tr('Zbieramy i porządkujemy historie spotkań, aby podzielić się nimi w tym miejscu.', 'Participant reflections are being curated to be shared in this space.')}</p>
    </div>`;
  }
  const chevL = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>';
  const chevR = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';
  const pages = Math.ceil(items.length / 2);
  const pageHtml = page => items.slice(page * 2, page * 2 + 2).map((item, k) => reviewCardHtml(item, page * 2 + k)).join('');
  const navHtml = pages > 1 ? `<div class="v2-review-nav">
        <button type="button" class="v2-review-btn" data-review-prev aria-label="${tr('Poprzednie opinie', 'Previous reviews')}">${chevL}</button>
        <div class="v2-review-dots" role="tablist" aria-label="${tr('Wybierz zestaw opinii', 'Choose a review set')}">
          ${Array.from({ length: pages }, (_, i) => `<button type="button" class="v2-review-dot${i ? '' : ' is-active'}" data-review-go="${i}" role="tab" aria-selected="${!i}" aria-label="${tr('Opinie', 'Reviews')} ${i + 1} ${tr('z', 'of')} ${pages}"><span class="v2-dot-ripple" aria-hidden="true"></span></button>`).join('')}
        </div>
        <button type="button" class="v2-review-btn" data-review-next aria-label="${tr('Następne opinie', 'Next reviews')}">${chevR}</button>
      </div>` : '';
  return `<div class="v2-reviews-viewport">
        <div class="v2-reviews-pages" aria-live="polite">
          ${Array.from({ length: pages }, (_, p) => `<div class="v2-review-grid${p ? '' : ' is-active'}" data-review-page="${p}"${p ? ' aria-hidden="true"' : ''}>${pageHtml(p)}</div>`).join('')}
        </div>
      </div>${navHtml}`;
};

function v2Reviews() {
  return `<section id="wdziecznosc" class="v2-section v2-container v2-reviews" aria-labelledby="reviews-title">
    <div class="v2-section-top v2-reviews-top">
      <h2 id="reviews-title">${tr('Słowa wdzięczności', 'Words of gratitude')}</h2>
      <div class="v2-reviews-toolbar">
        <div class="filter-row" role="group" aria-label="${tr('Kategorie opinii', 'Testimonial categories')}">${reviewCats.map(c => `<button type="button" class="filter ${c.id === 'all' ? 'active' : ''}" data-review-filter="${c.id}" aria-pressed="${c.id === 'all'}">${c[lang]}</button>`).join('')}</div>
      </div>
    </div>
    <div class="v2-reviews-stage" data-reviews data-review-cat="all" data-active="0" style="--review-page:0">
      ${reviewStageHtml('all')}
    </div>
  </section>`;
}

function v2Subscribe() {
  return `<section id="newsletter" class="v2-subscribe" aria-labelledby="subscribe-title">
    <img class="v2-subscribe-art v2-subscribe-art--left" src="/assets/v2/ornaments/subscribe-botanical-left.png" alt="" aria-hidden="true" loading="lazy" decoding="async">
    <img class="v2-subscribe-art v2-subscribe-art--right" src="/assets/v2/ornaments/subscribe-botanical-right.png" alt="" aria-hidden="true" loading="lazy" decoding="async">
    <div class="v2-container">
      <div class="v2-subscribe-inner">
      <h2 id="subscribe-title">${tr('Dołącz do listy Agnieszki.', 'Join Agnieszka mailing list.')}</h2>
      <p class="v2-subscribe-lead">${tr('Otrzymuj spokojne refleksje o oddechu, uważności oraz informacje o nadchodzących warsztatach — tylko wtedy, gdy naprawdę jest czym się podzielić.', 'Receive gentle reflections on breath, awareness and upcoming workshops — only when there is something meaningful to share.')}</p>
      <form class="v2-subscribe-form" id="subscribe-form" novalidate>
        <div class="v2-subscribe-field">
          <label class="visually-hidden" for="subscribe-email">${tr('Adres e-mail', 'Email address')}</label>
          <input id="subscribe-email" name="email" type="email" autocomplete="email" required maxlength="254" placeholder="${tr('Twój adres e-mail', 'Your email address')}" aria-describedby="subscribe-error">
          <button type="submit" class="button v2-subscribe-btn" disabled>${tr('Zapisz się', 'Subscribe')}<span class="arrow">${arrow}</span></button>
        </div>
        <p class="field-error v2-subscribe-error" id="subscribe-error" hidden></p>
      </form>
      <p class="v2-subscribe-status" id="subscribe-status" role="status" hidden>${tr('Dziękuję — Twój adres został zapisany. Do usłyszenia wkrótce.', 'Thank you — you’re on the list. Talk soon.')}</p>
      <p class="v2-subscribe-note">${tr('Szanujemy Twoją <a href="/polityka-prywatnosci/">prywatność</a>. Możesz wypisać się w każdej chwili.', 'We respect your <a href="/polityka-prywatnosci/">privacy</a>. Unsubscribe any time.')}</p>
      </div>
    </div>
  </section>`;
}

// Client edit 12.11.2026: Szkoła Klarowności, Wydarzenia and Blog are hidden; v2School() and v2EventsAndBlog() stay for a possible return.
function homeSectionsV2() {
  // 19.11.2026: the Sklep block is off the home page (the shop stays in the header menu and at /sklep/). v2Shop() is kept so the block can return.
  return v2About() + v2Sessions() + v2Yoga() + v2Workshops() + v2Upcoming() + v2Reviews() + v2Subscribe();
}

function contactV2() {
  // 20.11.2026: the headline "Porozmawiajmy." and the short note are replaced by one longer text (client copy) that carries the section as its
  // heading; the button stays. (The small line "Pierwszy krok może być prosty." above it was removed on 20.11.2026.) The English text is my translation, to be approved.
  return `<section id="kontakt" class="v2-contact"><div class="v2-container">
    <h2 data-magic>${tr('To miejsce dla Ciebie, jeśli chcesz lepiej zrozumieć siebie, porozmawiać o tym, co przeżywasz, albo znaleźć chwilę na oddech w codziennym pośpiechu. Pomogę Ci poznać dostępne możliwości i wyjaśnię, jak może wyglądać nasze spotkanie. Ważne są Twoje potrzeby, granice i tempo. Pierwszym krokiem może być zwykła rozmowa.',
      'This is a place for you if you want to understand yourself better, talk about what you are going through, or find a moment to breathe in the rush of everyday life. I will help you explore what is available and explain what our meeting might look like. What matters are your needs, your boundaries and your pace. The first step can simply be a conversation.')}</h2>
    ${bookButton(tr('Napisz do mnie', 'Get in touch'))}
  </div></section>`;
}

// 13.11.2026: light parallax for the V2 hero background. The meadow moves at 20% of the scroll speed,
// the grass and the cut-out scroll normally, while the word and texts drift slightly upward. One rAF per scroll burst; nothing runs when the hero is off-screen,
// on other pages, or when the visitor prefers reduced motion.
// Phone hero variants (14.11.2026). 17.11.2026: B is the live phone hero (cut-out on the right, plain header + subheader
// on the left); A (both texts on the photo in frosted boxes) stays in the code as a fallback, reachable only with ?hero=a.
// The A/B switch shows only when the URL already carries ?hero=, so visitors never see it. Only phones (≤600px) change;
// switching is CSS-only (a class on <html>).
let heroVariant = 'b';
let heroSwitchShown = false;
try { const q = new URLSearchParams(location.search); heroSwitchShown = q.has('hero'); heroVariant = q.get('hero') || 'b'; } catch {}
if (!['a', 'b'].includes(heroVariant)) heroVariant = 'b';
document.documentElement.classList.toggle('hero-b', heroVariant === 'b');
function heroSwitcher() {
  if (!heroSwitchShown) return '';
  return `<nav class="hero-switch" aria-label="${tr('Wariant nagłówka na telefonie', 'Mobile hero headline variant')}"><span>Hero</span>${['a', 'b'].map(v => `<a href="?v=2&lang=${lang}&hero=${v}" data-hero-variant="${v}"${heroVariant === v ? ' aria-current="true"' : ''} aria-label="${tr('Wariant ', 'Variant ')}${v.toUpperCase()}">${v.toUpperCase()}</a>`).join('')}</nav>`;
}
document.addEventListener('click', e => {
  const link = e.target.closest('[data-hero-variant]');
  if (!link) return;
  e.preventDefault();
  heroVariant = link.dataset.heroVariant;
  document.documentElement.classList.toggle('hero-b', heroVariant === 'b');
  document.querySelectorAll('[data-hero-variant]').forEach(a => a.toggleAttribute('aria-current', a.dataset.heroVariant === heroVariant));
  try { const url = new URL(location.href); url.searchParams.set('hero', heroVariant); history.replaceState(null, '', url); } catch {}
  dispatchEvent(new Event('resize'));
});

// 17.11.2026: browser chrome tint. On phones the status bar and the strip revealed by pull-to-refresh take the colour of
// whatever sits under the top edge: the hero's top-edge colour (data-top on the hero; measured from the rendered photo with
// its gradient: home #191a0f, Warsztaty #bbaf93, Sklep #303829) while the hero is there, the page paper once it has scrolled away.
// Two channels, because browsers differ: <meta name="theme-color"> (Safari up to 18, Chrome on Android, in-app browsers)
// and the page background, which paints the overscroll area and is what Safari 26 reads — from <body>, not from the root,
// as a real iPhone showed. Each HTML file carries the same colour statically (meta + inline root and body backgrounds),
// so a reload starts in the right colour before this script runs.
(function chromeTint() {
  const PAPER = { v2: '#faf7f2', v1: '#fefffa' };
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) { meta = Object.assign(document.createElement('meta'), { name: 'theme-color' }); document.head.appendChild(meta); }
  // The strip that owns the top edge (see .chrome-tint in v2.css); it carries the same colour as the page background and the meta tag.
  const strip = Object.assign(document.createElement('div'), { className: 'chrome-tint' });
  strip.setAttribute('aria-hidden', 'true');
  document.body.appendChild(strip);
  let current = null, queued = false, heroTopColour = '', heroBottomDoc = 0;
  const measure = () => {
    const v2 = document.body.classList.contains('version-two');
    const hero = v2 && document.querySelector('[data-top]');
    heroTopColour = hero ? hero.dataset.top : '';
    heroBottomDoc = hero ? hero.getBoundingClientRect().bottom + scrollY : 0;
  };
  const sync = () => {
    queued = false;
    const v2 = document.body.classList.contains('version-two');
    const top = v2 && heroTopColour && scrollY < heroBottomDoc - 1 ? heroTopColour : '';
    const colour = top || (v2 ? PAPER.v2 : PAPER.v1);
    if (colour === current) return;
    current = colour;
    meta.content = colour;
    strip.style.backgroundColor = colour;
    // Inline so it wins over the stylesheet; cleared when the page paper is already the right colour. <body> is the one
    // WebKit reads (an opaque body background hides the root's), the root covers the other engines. #app paints the paper.
    document.documentElement.style.backgroundColor = top;
    document.body.style.backgroundColor = top;
  };
  const refresh = () => { measure(); sync(); };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(sync); } };
  const app = document.getElementById('app');
  // The first sync waits for the first render: before it the body has no version class and the static colour must stay.
  if (app) new MutationObserver(refresh).observe(app, { childList: true });
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', () => { measure(); queue(); });
  addEventListener('pageshow', () => { if (app && app.firstChild) refresh(); });
})();

// 17.11.2026: phone hero B — keeps the cut-out clear of the text on every phone. The photo is scaled by the hero's height
// while the text is sized by its width, so one fixed offset cannot work: on shorter viewports (in-app browsers, Safari with
// both bars) the head lands beside the header. This places the figure just right of the widest text line it shares a row with,
// and, when that would push the head off-screen, steps the text size down a little instead.
(function heroBFit() {
  const phone = matchMedia('(max-width: 600px)');
  // Left outline of /assets/v2/hero-subject-3.png: leftmost opaque pixel per 1% of its height, as a fraction of its width
  // (1 = empty row). Rows 31-47 are the head, 48-73 shoulders and arms, 74-87 knees and blanket. Regenerate if the PNG changes.
  const HB_LEFT = [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,.486,.477,.469,.465,.462,.456,.454,.451,.449,.445,.445,.442,.443,.441,.438,.441,.441,.432,.431,.437,.425,.419,.415,.412,.41,.408,.406,.404,.403,.401,.4,.397,.395,.393,.39,.387,.386,.387,.389,.391,.394,.396,.402,.353,.344,.339,.335,.332,.164,.156,.148,.141,.135,.127,.117,.158,.262,1,1,1,1,1,1,1,1,1,1,1,1];
  const HEAD_RIGHT = 0.0859; // the hair's right edge from the image centre, in hero heights
  const GAP = 6;           // clear space between text lines and the figure
  const EDGE = 12;         // clear space between the hair and the right screen edge
  const DRIFT = 0.05;      // the texts rise on scroll (parallax), so each line also clears the rows just above it
  // Tried in order: full-size text with the whole head on screen first, then smaller text, then letting the hair touch the edge.
  const STEPS = [[1, 0], [.96, 0], [.92, 0], [.88, 0], [.92, 1], [.88, 1], [.84, 1], [.8, 1]];
  const offsetInHero = (el, hero) => {
    let x = 0, y = 0;
    for (let cur = el; cur && cur !== hero; cur = cur.offsetParent) { x += cur.offsetLeft; y += cur.offsetTop; }
    return [x, y];
  };
  const needed = (hero, H) => {
    let need = -Infinity;
    for (const sel of ['.v2-hero-intro', '.v2-hero-action']) {
      const box = hero.querySelector(sel);
      if (!box || !box.offsetParent) continue;
      for (const p of box.querySelectorAll('p')) {
        // Positions come from layout offsets plus rect differences, so the entrance and parallax transforms don't skew them.
        const pr = p.getBoundingClientRect(), range = document.createRange();
        range.selectNodeContents(p);
        const [x0, y0] = offsetInHero(p, hero);
        for (const r of range.getClientRects()) {
          if (r.width < 2) continue;
          const a = Math.max(0, Math.floor(((y0 + r.top - pr.top) / H - DRIFT) * 100));
          const b = Math.min(99, Math.floor((y0 + r.bottom - pr.top) / H * 100));
          let left = 1;
          for (let i = a; i <= b; i++) left = Math.min(left, HB_LEFT[i]);
          if (left < 1) need = Math.max(need, x0 + r.right - pr.left + GAP + (0.5 - left) * 1.5 * H);
        }
      }
    }
    return need;
  };
  const fit = () => {
    const hero = document.querySelector('.version-two .v2-hero');
    if (!hero) return;
    const W = hero.clientWidth, H = hero.clientHeight;
    if (!phone.matches || !document.documentElement.classList.contains('hero-b') || W > H * 1.5) {
      hero.style.removeProperty('--hb-fig');
      hero.style.removeProperty('--hb-scale');
      return;
    }
    const limits = [W - HEAD_RIGHT * H - EDGE, W - HEAD_RIGHT * H * .55];
    let x = limits[1];
    for (const [scale, relaxed] of STEPS) {
      hero.style.setProperty('--hb-scale', scale);
      const need = needed(hero, H);
      if (need <= limits[relaxed]) { x = need; break; }
    }
    hero.style.setProperty('--hb-fig', `${Math.max(W * .56, x - 8).toFixed(1)}px`);
  };
  let queued = false;
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; fit(); }); } };
  const app = document.getElementById('app');
  // render() swaps #app's children (language / version switch): refit before the next paint, and again once the web font
  // has replaced the fallback (the fallback is wider, so the first pass alone would shrink the text more than needed).
  const refit = () => { fit(); document.fonts?.ready.then(fit); };
  if (app) new MutationObserver(refit).observe(app, { childList: true });
  addEventListener('resize', queue);
  phone.addEventListener?.('change', queue);
  document.fonts?.addEventListener?.('loadingdone', fit);
})();

// 18.11.2026: smooth accordion. In V2 a <details> opens and closes with an animated height (and a soft fade of its text) instead of
// snapping. The click on <summary> is taken over (preventDefault) and the open attribute is managed by hand: opening sets it first and
// animates 0 -> full height; closing animates back and removes it at the end. Inside an .accordion-group only one item stays open, and the
// others close with the same animation (the generic instant "close the others" handler in app.js is skipped for V2 while animating).
// Reduced motion keeps the native behaviour.
(function smoothAccordion() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const EASE = 'cubic-bezier(.16,1,.3,1)';
  const bodyOf = d => d.querySelector(':scope > .detail-body');
  // 24.11.2026: on phones (narrow or touch-only screens) the accordion is slower and softer, and opening and closing share ONE duration and ONE
  // easing. With different timings (420 ms open / 320 ms close) the row being tapped first rose and then sank again whenever it opened while another
  // row closed above it, which read as a jump under the finger. The text also holds back (opening: stays invisible for the first 30%) or fades out
  // early (closing: gone by 55%), so it never shows squashed inside a half-open box.
  const gentle = matchMedia('(max-width: 600px), (hover: none)');
  const timing = closing => gentle.matches ? { ms: 520, ease: 'cubic-bezier(.32,.72,0,1)', soft: true } : { ms: closing ? 320 : 420, ease: EASE, soft: false };
  const run = (d, from, to, t, done) => {
    const body = bodyOf(d);
    if (!body) { done && done(); return; }
    if (d._anim) d._anim.cancel();
    body.style.overflow = 'hidden';
    const frames = [{ height: from.h + 'px', paddingBottom: from.p + 'px', opacity: from.o }, { height: to.h + 'px', paddingBottom: to.p + 'px', opacity: to.o }];
    if (t.soft) frames.splice(1, 0, to.o > from.o ? { opacity: from.o, offset: 0.3 } : { opacity: to.o, offset: 0.55 });
    const a = body.animate(frames, { duration: t.ms, easing: t.ease });
    d._anim = a;
    const end = () => { if (d._anim === a) { d._anim = null; body.style.overflow = ''; done && done(); } };
    a.onfinish = end;
    a.oncancel = () => { if (d._anim === a) { d._anim = null; body.style.overflow = ''; } };
  };
  const openIt = d => {
    d.classList.remove('is-closing');
    const body = bodyOf(d);
    const from = { h: d._anim && body ? body.getBoundingClientRect().height : 0, p: 0, o: d._anim ? +getComputedStyle(body).opacity : 0 };
    d.open = true;
    if (!body) return;
    const full = body.scrollHeight, pad = parseFloat(getComputedStyle(body).paddingBottom) || 0;
    run(d, from, { h: full, p: pad, o: 1 }, timing(false));
    const group = d.closest('.accordion-group');
    if (group) group.querySelectorAll(':scope > details').forEach(o => { if (o !== d && o.open && !o.classList.contains('is-closing')) closeIt(o); });
  };
  const closeIt = d => {
    const body = bodyOf(d);
    if (!body) { d.open = false; return; }
    d.classList.add('is-closing');
    const h = body.getBoundingClientRect().height, pad = parseFloat(getComputedStyle(body).paddingBottom) || 0;
    run(d, { h, p: Math.min(pad, h), o: +getComputedStyle(body).opacity }, { h: 0, p: 0, o: 0 }, timing(true), () => { d.open = false; d.classList.remove('is-closing'); });
  };
  document.addEventListener('click', e => {
    const sum = e.target.closest('.version-two details > summary');
    if (!sum || reduce.matches) return;
    const d = sum.parentElement;
    e.preventDefault();
    (d.open && !d.classList.contains('is-closing')) ? closeIt(d) : openIt(d);
  }, true);
  // v2.js loads before app.js, so this listener runs first on the same target and phase.
  document.addEventListener('toggle', e => {
    if (!reduce.matches && e.target.matches && e.target.matches('.version-two details')) e.stopImmediatePropagation();
  }, true);
})();

// 24.11.2026: the header follows the scroll one to one (desktop and phones). It is fixed; scrolling DOWN pushes it up by exactly the distance scrolled
// until it is fully out, scrolling UP pulls it back down by exactly the distance scrolled, so it leaves and returns at the speed of the finger or the
// wheel (no timer, no snap). Back at the very top it is whole again. While the phone menu is open it stays put. Once the page has moved away from the
// top the header gets a frosted light bar behind it (class is-stuck) so the white logo and links stay readable over light sections; over the hero
// it stays transparent as before.
(function headerOnScroll() {
  let offset = 0, lastY = null, queued = false, hideBy = 0, maxScroll = 0, headerEl = null, stuck = false;
  const measure = () => {
    headerEl = document.querySelector('.version-two .v2-header');
    maxScroll = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    if (!headerEl) { hideBy = 0; return; }
    const was = headerEl.style.transform;
    headerEl.style.transform = '';
    hideBy = Math.ceil(headerEl.getBoundingClientRect().bottom) + 14;   // the header's bottom edge plus room for the bar around it
    if (was) headerEl.style.transform = was;
  };
  const update = () => {
    queued = false;
    if (!headerEl || !headerEl.isConnected) { measure(); if (!headerEl) { lastY = null; return; } }
    const y = Math.min(Math.max(scrollY, 0), maxScroll);          // ignore rubber-band overscroll at both ends
    if (lastY === null) lastY = y;
    const open = !!document.querySelector('.mobile-nav.open');
    if (!hideBy) measure();
    const nextOffset = open || y <= 0 ? 0 : Math.min(hideBy, Math.max(0, offset + (y - lastY)));
    lastY = y;
    if (nextOffset !== offset) {
      offset = nextOffset;
      headerEl.style.transform = offset ? `translate3d(0, ${(-offset).toFixed(1)}px, 0)` : '';
    }
    const nextStuck = y > 24;
    if (nextStuck !== stuck) { stuck = nextStuck; headerEl.classList.toggle('is-stuck', stuck); }
  };
  let settle = 0;
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  // a last pass shortly after the scrolling stops, so the header can never be left half-hidden at the very top by a missed frame
  addEventListener('scroll', () => { queue(); clearTimeout(settle); settle = setTimeout(update, 140); }, { passive: true });
  addEventListener('resize', () => { hideBy = 0; measure(); queue(); });
  addEventListener('click', e => { if (e.target.closest && e.target.closest('.menu-toggle')) queue(); });
  if ('ResizeObserver' in window) new ResizeObserver(() => { maxScroll = Math.max(0, document.documentElement.scrollHeight - innerHeight); }).observe(document.documentElement);
  new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: false });
  const app = document.getElementById('app');
  if (app) new MutationObserver(() => { hideBy = 0; headerEl = null; stuck = false; queue(); }).observe(app, { childList: true });
  addEventListener('DOMContentLoaded', () => { measure(); queue(); });
  measure();
  queue();
})();

(function heroParallax() {
  // Native CSS scroll-timeline handles parallax on the GPU compositor thread when supported; on touch devices without it,
  // skipping JS scroll-linked transforms prevents the 1-2 frame iOS Safari compositor desync (flicker).
  if (typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timeline: scroll()')) return;
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 601px)');
  const specs = [
    ['.v2-hero-rear', 0.2],
    ['.v2-hero h1', -0.12],
    ['.v2-hero-intro', -0.06, -0.08],
    ['.v2-hero-action', -0.06, -0.08, -0.16]
  ];
  let hero = null, heroTop = 0, heroH = 0, nodes = [], queued = false, heroB = false;
  const measure = () => {
    hero = document.querySelector('.version-two .v2-hero');
    heroB = document.documentElement.classList.contains('hero-b');
    if (!hero) { nodes = []; return; }
    const rect = hero.getBoundingClientRect();
    heroTop = rect.top + scrollY;
    heroH = hero.offsetHeight;
    nodes = specs.map(([sel, k, kPhoneB = k, kPhoneA = kPhoneB]) => ({
      el: hero.querySelector(sel),
      k,
      kPhoneB,
      kPhoneA,
      last: null
    })).filter(n => n.el);
  };
  const update = () => {
    queued = false;
    if (!hero || !hero.isConnected) { measure(); if (!hero) return; }
    const offMode = reduce.matches || !fine.matches;
    const y = Math.max(0, scrollY - heroTop);
    if (!offMode && y > heroH) return;
    const isWide = wide.matches;
    for (const item of nodes) {
      const k = isWide ? item.k : (heroB ? item.kPhoneB : item.kPhoneA);
      const off = offMode ? 0 : Math.round(y * k * 10) / 10;
      if (item.last === off) continue;
      item.last = off;
      item.el.style.transform = off ? `translate3d(0, ${off}px, 0)` : '';
    }
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  const app = document.getElementById('app');
  if (app) new MutationObserver(() => { measure(); queue(); }).observe(app, { childList: true });
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', () => { measure(); queue(); });
  fine.addEventListener?.('change', queue);
  reduce.addEventListener?.('change', queue);
  wide.addEventListener?.('change', () => { measure(); queue(); });
  addEventListener('DOMContentLoaded', () => { measure(); queue(); });
  measure();
})();

// 24.11.2026: parallax in the Warsztaty hero, the same depth logic as the home hero. The photo drifts slower than the page (it moves down by
// 20% of the scroll on desktop, 12% on phones), the huge "Warsztaty" word drifts up faster (-12% / -6%) and the lead row a little (-6% / -4%),
// so the word slides over the photo. The photo only moves down, so the strip it uncovers at the top lies above the viewport and needs no extra height. The texts use the `translate`
// property and the photo `transform`. Reduced motion keeps everything still.
(function pageHeroParallax() {
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 601px)');
  const layers = [
    ['.v2-page-hero-photo', 0.2, 'transform', 0.12],
    ['h1', -0.12, 'translate', -0.06],
    ['.v2-page-hero-row', -0.06, 'translate', -0.04]
  ];
  let queued = false;
  const update = () => {
    queued = false;
    const hero = document.querySelector('.version-two .v2-page-hero.is-photo');
    if (!hero) return;
    const offMode = reduce.matches || !fine.matches;
    const y = Math.max(0, -hero.getBoundingClientRect().top);
    if (!offMode && y > hero.offsetHeight) return;
    for (const [sel, k, prop, kPhone] of layers) {
      const el = hero.querySelector(sel);
      if (!el) continue;
      const off = offMode ? 0 : y * (wide.matches ? k : kPhone);
      el.style[prop] = !off ? '' : prop === 'transform' ? `translate3d(0, ${off.toFixed(1)}px, 0)` : `0 ${off.toFixed(1)}px`;
    }
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  fine.addEventListener?.('change', queue);
  reduce.addEventListener?.('change', queue);
  wide.addEventListener?.('change', queue);
})();

(function aboutGalleryControl() {
  const hydrate = el => {
    if (el && !el.getAttribute('src') && el.dataset.src) {
      el.src = el.dataset.src;
      delete el.dataset.src;
    }
  };
  const show = (g, n) => {
    const slides = g.querySelectorAll('.v2-gallery-slide'), pills = g.querySelectorAll('.v2-gallery-pill');
    const i = (n + slides.length) % slides.length;
    hydrate(slides[i]);
    if (!lowDataConnection()) hydrate(slides[(i + 1) % slides.length]);
    slides.forEach((el, k) => { el.classList.toggle('is-active', k === i); k === i ? el.removeAttribute('aria-hidden') : el.setAttribute('aria-hidden', 'true'); });
    pills.forEach((el, k) => { el.classList.toggle('is-active', k === i); k === i ? el.setAttribute('aria-current', 'true') : el.removeAttribute('aria-current'); });
    g.dataset.index = i;
  };
  document.addEventListener('animationend', e => {
    if (e.animationName !== 'v2-gallery-progress') return;
    // A late event from a pill that is no longer the active one (the visitor already picked another photo) must not advance again.
    const pill = e.target.closest('.v2-gallery-pill');
    if (pill && !pill.classList.contains('is-active')) return;
    const g = e.target.closest('[data-gallery]');
    if (g) show(g, +g.dataset.index + 1);
  });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-gallery-go]');
    if (!b) return;
    const g = b.closest('[data-gallery]');
    if (+b.dataset.galleryGo !== +g.dataset.index) show(g, +b.dataset.galleryGo);
  });
  // Pause while the gallery is off-screen; galleries are observed the first time their progress animation starts.
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(list => list.forEach(en => {
    en.target.classList.toggle('is-offscreen', !en.isIntersecting);
    if (en.isIntersecting && !lowDataConnection()) {
      const slides = en.target.querySelectorAll('.v2-gallery-slide');
      const idx = Number(en.target.dataset.index || 0);
      hydrate(slides[(idx + 1) % slides.length]);
    }
  }), { threshold: 0.2 }) : null;
  const seen = new WeakSet();
  document.addEventListener('animationstart', e => {
    if (e.animationName !== 'v2-gallery-progress' || !io) return;
    const g = e.target.closest('[data-gallery]');
    if (g && !seen.has(g)) { seen.add(g); io.observe(g); }
  });
})();

// 19.11.2026: the floral dividers are revealed by a noise dissolve (a paper-coloured veil tears away along a noise threshold, opening
// from the middle outward) the first time they scroll into view. Same technique as the "noise dissolve reveal" reference component, ported
// to plain WebGL2 (this site is static, no React). Without WebGL2 the strip fades in; with reduced motion, or without IntersectionObserver,
// it simply shows. Until the tear starts the veil covers the strip; once it has finished the canvas and its GL context are released.
(function dividerReveal() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const VS = `#version 300 es
in vec2 a_position; out vec2 v_uv;
void main(){ v_uv=(a_position+1.0)*0.5; gl_Position=vec4(a_position,0.0,1.0); }`;
  const FS = `#version 300 es
precision highp float;
in vec2 v_uv; out vec4 fragColor;
uniform vec2 u_res; uniform vec3 u_color; uniform float u_progress, u_scale, u_soft, u_bias, u_seed;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)+u_seed); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p), u=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),u.x), mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),u.x), u.y); }
float fbm(vec2 p){ float s=0.0,a=0.5,n=0.0; for(int i=0;i<5;i++){ s+=a*noise(p); n+=a; p*=2.03; a*=0.5; } return s/n; }
void main(){
  vec2 p = (v_uv*u_res)/u_res.y;                       // height-normalised: islands stay round on a wide, thin strip
  float n = smoothstep(0.28,0.72,fbm(p*u_scale));      // pull the mid-range apart so the cut has defined islands
  float d = abs(v_uv.x-0.5)*2.0;                       // 0 at the middle, 1 at the ends
  float t = mix(-u_soft-0.02, 1.0+u_soft+0.02, u_progress);
  float thr = t*(1.0+u_bias) - u_bias*d;
  fragColor = vec4(u_color, smoothstep(thr-u_soft, thr+u_soft, n));
}`;
  const ease = t => { const p = Math.min(1, Math.max(0, t)); return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 2.4) / 2; };
  const paper = () => {
    const m = (getComputedStyle(document.getElementById('app') || document.body).backgroundColor || '').match(/\d+(\.\d+)?/g);
    return m && m.length >= 3 ? m.slice(0, 3).map(v => +v / 255) : [250 / 255, 247 / 255, 242 / 255];
  };
  const DELAY = 120, DURATION = 1800;

  function veil(box) {
    const canvas = document.createElement('canvas');
    canvas.className = 'v2-divider-veil';
    canvas.setAttribute('aria-hidden', 'true');
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: false, antialias: true });
    if (!gl) return null;
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; };
    const vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS), prog = gl.createProgram();
    if (!vs || !fs) return null;
    gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    const buf = gl.createBuffer(), pos = gl.getAttribLocation(prog, 'a_position');
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const U = n => gl.getUniformLocation(prog, n), seed = Math.random() * 100, color = paper();
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    box.appendChild(canvas);
    const draw = progress => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2), w = Math.max(1, Math.round(canvas.clientWidth * dpr)), h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h); gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.enableVertexAttribArray(pos); gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(U('u_res'), w, h); gl.uniform3f(U('u_color'), color[0], color[1], color[2]);
      gl.uniform1f(U('u_progress'), progress); gl.uniform1f(U('u_scale'), 1.3); gl.uniform1f(U('u_soft'), 0.03);
      gl.uniform1f(U('u_bias'), 0.45); gl.uniform1f(U('u_seed'), seed);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    const release = () => { canvas.remove(); const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); };
    return { draw, release };
  }

  function play(box, v) {
    if (!v) { box.classList.add('is-in'); box.dataset.reveal = 'done'; return; }
    box.dataset.reveal = 'running';
    const t0 = performance.now() + DELAY;
    const frame = now => {
      if (!box.isConnected) { v.release(); return; }
      const t = (now - t0) / DURATION;
      v.draw(t <= 0 ? 0 : ease(t));
      if (t >= 1) { v.release(); box.dataset.reveal = 'done'; } else requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  const io = 'IntersectionObserver' in window ? new IntersectionObserver(list => list.forEach(en => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    play(en.target, en.target._veil);
  }), { threshold: 0.6 }) : null;

  function prepare(box) {
    box.dataset.reveal = 'pending';
    // Hidden by CSS (the strips are switched off for now): no veil, no GL context, no observer.
    if (reduce.matches || !io || getComputedStyle(box).display === 'none') { box.dataset.reveal = 'done'; return; }
    const v = veil(box);
    if (v) { box._veil = v; requestAnimationFrame(() => v.draw(0)); } else box.classList.add('is-fade');
    io.observe(box);
  }
  const scan = () => document.querySelectorAll('.v2-divider:not([data-reveal])').forEach(prepare);
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();

// 20.11.2026: "Magic Text" (Preet Suthar, HextaUI, MIT; on 21st.dev) for the contact text, in plain JS: every word has a faint base layer (20%) and a
// fill layer whose opacity follows the scroll, word after word (softened: a word fades over several words' worth of scroll, with easing and a smoothed progress), so the text "reads itself in" as the block rises through the screen. The original
// is React + motion (useScroll, offset "start 0.9" to "start 0.25"); here the progress is the same: 0 when the block's top is at 90% of the viewport
// height, 1 when it reaches 25%. If the page cannot scroll that far (the block sits above a tall footer) the end point is the lowest the block can get,
// so the text always finishes. Screen readers get the plain sentence once (the word layers are aria-hidden); no JS or reduced motion shows the plain text.
(function magicText() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const items = new Set();
  let ticking = false;
  const clamp = v => Math.min(1, Math.max(0, v));
  // Softer reveal (20.11.2026): a word fades over a window of SOFT words instead of one, so the edge of the text is a soft gradient of several words
  // rather than a hard line; the opacity is eased (smoothstep) and the progress itself is smoothed (it chases the scroll position a little late),
  // so quick scrolling never makes words pop.
  const SOFT = 7, TAU = 130;   // TAU: ms for the progress to cover about 63% of the gap to the scroll position (frame-rate independent)
  let lastT = null;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(list => list.forEach(en => {
    const it = [...items].find(x => x.el === en.target);
    if (it) { it.inView = en.isIntersecting; if (en.isIntersecting) request(); }
  }), { rootMargin: '250px 0px' }) : null;
  function update(now) {
    ticking = false;
    const dt = lastT === null ? 16 : Math.min(400, now - lastT);
    const chase = 1 - Math.exp(-dt / TAU);
    lastT = now;
    const vh = innerHeight;
    let moving = false;
    items.forEach(it => {
      if (!it.el.isConnected) { items.delete(it); return; }
      if (io && !it.inView && it.drawn !== undefined) return;
      const top = it.el.getBoundingClientRect().top;
      const docTop = top + scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      const start = vh * 0.9;
      const end = Math.max(vh * 0.25, docTop - maxScroll + 24);   // lowest reachable position, if the page ends first
      const target = clamp((start - top) / Math.max(1, start - Math.min(end, start - 1)));
      if (it.cur === undefined) it.cur = target;
      const diff = target - it.cur;
      it.cur = Math.abs(diff) < 0.0008 ? target : it.cur + diff * chase;
      if (it.cur !== target) moving = true;
      if (it.drawn === it.cur) return;
      it.drawn = it.cur;
      const n = it.words.length, head = it.cur * (n + SOFT);
      it.words.forEach((w, i) => { const o = clamp((head - i) / SOFT); w.style.setProperty('--o', (o * o * (3 - 2 * o)).toFixed(3)); });
    });
    if (moving) request(); else lastT = null;
  }
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  function prepare(el) {
    el.dataset.magic = 'ready';
    if (reduce.matches) return;
    const text = el.textContent.trim().replace(/\s+/g, ' ');
    const plain = document.createElement('span');
    plain.className = 'visually-hidden';
    plain.textContent = text;
    const frag = document.createDocumentFragment();
    frag.appendChild(plain);
    const words = [];
    text.split(' ').forEach((word, i, all) => {
      const w = document.createElement('span');
      w.className = 'v2-magic-word';
      w.setAttribute('aria-hidden', 'true');
      w.style.setProperty('--o', '0');
      w.innerHTML = '<span class="v2-magic-base"></span><span class="v2-magic-fill"></span>';
      w.firstChild.textContent = word; w.lastChild.textContent = word;
      frag.appendChild(w);
      if (i < all.length - 1) frag.appendChild(document.createTextNode(' '));
      words.push(w);
    });
    el.textContent = '';
    el.appendChild(frag);
    const item = { el, words, inView: !io };
    items.add(item);
    if (io) io.observe(el);
    request();
  }
  const scan = () => document.querySelectorAll('[data-magic]:not([data-magic="ready"])').forEach(prepare);
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();

// 20.11.2026: the turning flower in the top-right corner of the footer (the one from the "O mnie" tile) fades in when the footer comes into view.
// The hidden starting state is only applied by this script, so without JS or with reduced motion the flower just shows.
(function footerFlower() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(list => list.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold: 0.2 }) : null;
  const scan = () => document.querySelectorAll('.footer-flower:not([data-fade])').forEach(el => {
    el.dataset.fade = '1';
    if (reduce.matches || !io) return;
    el.classList.add('is-armed');
    io.observe(el);
  });
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();

// 20.11.2026: a minimal appearing animation for the home-page blocks while scrolling: each block fades in and rises 18px (0.9s, soft ease-out) the
// first time it comes into view. Blocks that enter together (a row of cards, a list) follow each other 70ms apart. Only blocks that are still below
// the visible area when the page is built are touched, so nothing flashes on load or on a language switch; the hidden starting state is applied by
// this script only, so without JS or with reduced motion everything is simply visible. The animation is a keyframe animation (fill "backwards"), so
// it leaves no transform behind and hover effects (card lift, soft rows) keep working.
(function revealOnScroll() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const SELECTOR = [
    '.v2-bento > .v2-bento-tile',
    '.v2-sessions .v2-session-intro > h2', '.v2-sessions .v2-session-intro > p', '.v2-sessions .v2-session-intro > .button', '.v2-sessions .v2-session-gallery', '.v2-sessions .v2-services > details',
    '.v2-yoga .v2-session-intro > h2', '.v2-yoga .v2-session-intro > p', '.v2-yoga .v2-session-intro > .button', '.v2-yoga .v2-session-gallery', '.v2-yoga .v2-services > details',
    '.v2-workshops .v2-session-intro > h2', '.v2-workshops .v2-session-intro > p', '.v2-workshops .v2-session-intro > .button', '.v2-workshops .v2-session-gallery', '.v2-workshops .v2-services > details',
    '.v2-upcoming .v2-section-top', '.v2-upcoming .v2-event-card',
    '.v2-subscribe-inner > h2', '.v2-subscribe-lead', '.v2-subscribe-form', '.v2-subscribe-note',
    '.v2-contact .button',
    // 24.11.2026: /warsztaty/ — the programme list rows (staggered) and each programme band come in like the home blocks do
    '.version-two .program-jumps a', '.version-two .program-section'
  ].join(',');
  if (reduce.matches || !('IntersectionObserver' in window)) return;
  // Fix 20.11.2026 (events block): blocks start as soon as their top edge enters the screen (threshold 0, not 12% of a tall card), and the event
  // cards wait (at most 700ms) until their photos are decoded, so the photos never pop in after the card. The photos are lazy images, so a second
  // observer switches them to eager loading when the cards are still ~1.6 screens away.
  const decoded = el => {
    const imgs = [...el.querySelectorAll('img')];
    if (!imgs.length) return Promise.resolve();
    return Promise.race([Promise.all(imgs.map(i => (i.decode ? i.decode() : Promise.resolve()).catch(() => {}))), new Promise(r => setTimeout(r, 700))]);
  };
  const io = new IntersectionObserver(list => {
    // Blocks the visitor has already scrolled past without them ever being seen (an anchor jump, a fast flick) are shown at once, so scrolling back up
    // never meets an empty gap.
    list.filter(en => !en.isIntersecting && en.boundingClientRect.bottom < 0).forEach(en => { en.target.classList.remove('rv-armed'); io.unobserve(en.target); });
    const entering = list.filter(en => en.isIntersecting).sort((a, b) => (a.target.compareDocumentPosition(b.target) & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1);
    entering.forEach((en, i) => {
      const el = en.target;
      io.unobserve(el);
      el.style.setProperty('--rv-d', Math.min(i, 6) * 0.1 + 's');
      const go = () => {
        el.classList.add('rv-in');
        const done = e => { if (e.target !== el) return; el.removeEventListener('animationend', done); el.classList.remove('rv-armed', 'rv-in'); el.style.removeProperty('--rv-d'); };
        el.addEventListener('animationend', done);
      };
      el.matches('.v2-event-card, .program-section') ? decoded(el).then(go) : go();
    });
  }, { threshold: 0, rootMargin: '0px 0px -3% 0px' });
  const preload = 'IntersectionObserver' in window ? new IntersectionObserver(list => list.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.querySelectorAll('img[loading="lazy"]').forEach(i => { i.loading = 'eager'; });
    preload.unobserve(en.target);
  }), { rootMargin: '0px 0px 160% 0px' }) : null;
  const scan = () => {
    const vh = innerHeight;
    document.querySelectorAll(SELECTOR).forEach(el => {
      if (el.dataset.rv) return;
      el.dataset.rv = '1';
      if (el.getBoundingClientRect().top < vh * 0.94) return;   // already in view (or above): leave it alone
      el.classList.add('rv-armed');
      io.observe(el);
    });
    document.querySelectorAll('.v2-event-cards:not([data-preload]), .programs:not([data-preload])').forEach(el => { el.dataset.preload = '1'; preload && preload.observe(el); });
  };
  // IntersectionObserver is silent for a block that goes from below the screen to above it between two frames, so a light scroll sweep shows such
  // blocks (never seen, now above the viewport) without animation.
  let sweeping = false;
  addEventListener('scroll', () => {
    if (sweeping) return;
    sweeping = true;
    requestAnimationFrame(() => {
      sweeping = false;
      document.querySelectorAll('.rv-armed:not(.rv-in)').forEach(el => { if (el.getBoundingClientRect().bottom < 0) { el.classList.remove('rv-armed'); io.unobserve(el); } });
    });
  }, { passive: true });
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();

// 20.11.2026: "Vertical Cut Reveal" (Daniel Petho, 21st.dev) on the footer statement, in plain JS. The text is split by characters, but the characters of
// a word stay in one non-breaking word container (so a wrapping line never breaks a word). Every character sits in an overflow:hidden mask and its inner
// span slides up from below (translateY 115% -> 0) with a spring ease (the demo's stiffness 200 / damping 21, sampled into a CSS linear() curve), each
// character 25ms after the previous one (staggerFrom "first"); the second line starts 0.45s after the first. It plays once, when the footer text
// comes into view. Without JS or with reduced motion the plain text shows; the masks are padded so diacritics and descenders are never clipped.
(function verticalCutReveal() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const STAGGER = 0.025, LINE_DELAY = 0.45;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(list => list.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('vcr-in'); io.unobserve(en.target); }
  }), { threshold: 0.35 }) : null;
  function prepare(el) {
    el.dataset.vcr = 'ready';
    if (reduce.matches || !io) return;
    const lines = el.innerHTML.split(/<br\s*\/?>/i).map(s => s.replace(/<[^>]*>/g, '').trim()).filter(Boolean);
    el.textContent = '';
    lines.forEach((line, li) => {
      const row = document.createElement('span');
      row.className = 'vcr-line';
      let n = 0;
      line.split(' ').forEach((word, wi, all) => {
        const w = document.createElement('span');
        w.className = 'vcr-word';
        Array.from(word).forEach(ch => {
          const outer = document.createElement('span'), inner = document.createElement('span');
          outer.className = 'vcr-char';
          inner.textContent = ch;
          inner.style.animationDelay = (li * LINE_DELAY + n * STAGGER).toFixed(3) + 's';
          n++;
          outer.appendChild(inner);
          w.appendChild(outer);
        });
        row.appendChild(w);
        if (wi < all.length - 1) row.appendChild(document.createTextNode(' '));
      });
      el.appendChild(row);
    });
    el.classList.add('vcr-armed');
    io.observe(el);
  }
  const scan = () => document.querySelectorAll('.footer-statement:not([data-vcr])').forEach(prepare);
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();

// Newsletter botanical ornaments: fade opacity from 0 when #newsletter enters the viewport.
(function subscribeArtReveal() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(list => {
    list.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  const seen = new WeakSet();
  const scan = () => document.querySelectorAll('.v2-subscribe').forEach(el => {
    if (seen.has(el)) return;
    seen.add(el);
    el.classList.add('is-armed');
    io.observe(el);
  });
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();

// 21.11.2026: pause the Studio Jogi gradient while the band is off screen (it repaints a large area every frame while it turns).
(function jogiGradientPause() {
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(list => list.forEach(en => en.target.classList.toggle('is-offscreen', !en.isIntersecting)), { rootMargin: '100px 0px' });
  const seen = new WeakSet();
  const scan = () => document.querySelectorAll('.v2-yoga, .version-two .program-section').forEach(el => { if (!seen.has(el)) { seen.add(el); io.observe(el); } });
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
  scan();
})();

// Smooth scroll for the prominent header Upcoming Events button when the section is on the current page.
document.addEventListener('click', e => {
  const link = e.target.closest('[data-scroll-events]');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  if (!href.startsWith('#')) return;
  const target = document.getElementById(href.slice(1));
  if (!target) return;
  e.preventDefault();
  document.querySelector('.mobile-nav')?.classList.remove('open');
  document.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  try { history.replaceState(null, '', href); } catch {}
});

// Editorial testimonials ("Słowa wdzięczności"): endless wraparound carousel with mobile horizontal track slide + touch swipe.
(function reviewsControl() {
  let sx = 0, sy = 0, swiping = null;
  const go = (stage, next) => {
    const pageEls = stage.querySelectorAll('[data-review-page]');
    const pages = pageEls.length;
    if (!pages) return;
    const idx = ((next % pages) + pages) % pages;
    const cur = Number(stage.dataset.active || 0);
    if (idx === cur) return;
    stage.dataset.active = String(idx);
    stage.style.setProperty('--review-page', String(idx));
    pageEls.forEach((el, i) => {
      const on = i === idx;
      el.classList.toggle('is-active', on);
      el.toggleAttribute('aria-hidden', !on);
    });
    stage.querySelectorAll('[data-review-go]').forEach((btn, i) => {
      const on = i === idx;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });
  };
  document.addEventListener('click', e => {
    const filterBtn = e.target.closest('[data-review-filter]');
    if (filterBtn) {
      const section = filterBtn.closest('.v2-reviews');
      const stage = section?.querySelector('[data-reviews]');
      if (!section || !stage) return;
      const cat = filterBtn.dataset.reviewFilter || 'all';
      if (stage.dataset.reviewCat === cat) return;
      section.querySelectorAll('[data-review-filter]').forEach(b => {
        const on = b === filterBtn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      stage.dataset.reviewCat = cat;
      stage.dataset.active = '0';
      stage.style.setProperty('--review-page', '0');
      stage.innerHTML = reviewStageHtml(cat);
      return;
    }
    const btn = e.target.closest('[data-review-go], [data-review-prev], [data-review-next]');
    if (!btn) return;
    const stage = btn.closest('[data-reviews]');
    if (!stage) return;
    const cur = Number(stage.dataset.active || 0);
    if (btn.hasAttribute('data-review-prev')) go(stage, cur - 1);
    else if (btn.hasAttribute('data-review-next')) go(stage, cur + 1);
    else go(stage, Number(btn.dataset.reviewGo));
  });
  document.addEventListener('touchstart', e => {
    const stage = e.target.closest && e.target.closest('[data-reviews]');
    if (!stage || e.touches.length !== 1) { swiping = null; return; }
    swiping = stage;
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', e => {
    if (!swiping || !e.changedTouches.length) return;
    const stage = swiping;
    swiping = null;
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    const cur = Number(stage.dataset.active || 0);
    go(stage, dx < 0 ? cur + 1 : cur - 1);
  }, { passive: true });
})();

document.addEventListener('submit', e => {
  const form = e.target.closest('#subscribe-form');
  if (!form) return;
  e.preventDefault();
  const input = form.querySelector('#subscribe-email');
  const err = form.querySelector('#subscribe-error');
  const status = document.getElementById('subscribe-status');
  const valid = !!(input && input.value.trim() && input.validity.valid);
  if (!valid) {
    input?.setAttribute('aria-invalid', 'true');
    if (err) {
      err.textContent = tr('Wpisz poprawny adres e-mail.', 'Please enter a valid email address.');
      err.hidden = false;
    }
    input?.focus();
    return;
  }
  input.setAttribute('aria-invalid', 'false');
  if (err) err.hidden = true;
  form.hidden = true;
  if (status) status.hidden = false;
});
document.addEventListener('input', e => {
  if (e.target.id !== 'subscribe-email') return;
  const val = e.target.value.trim();
  const btn = e.target.closest('#subscribe-form')?.querySelector('.v2-subscribe-btn');
  if (btn) btn.disabled = !val;
  if (e.target.getAttribute('aria-invalid') === 'true' && val && e.target.validity.valid) {
    e.target.setAttribute('aria-invalid', 'false');
    const err = document.getElementById('subscribe-error');
    if (err) err.hidden = true;
  }
});

// Calendar20-style Date & Time overlaid pop-up picker for #booking-form
(function datetimePickerModule() {
  const pad = n => String(n).padStart(2, '0');
  const toIso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parseIso = iso => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
  };
  const capFirst = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  const slots = Array.from({ length: 19 }, (_, i) => {
    const mins = i * 30;
    return `${pad(Math.floor(mins / 60) + 9)}:${pad(mins % 60)}`;
  });

  window.shortDateText = iso => {
    const d = parseIso(iso);
    if (!d) return '';
    return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'pl-PL', { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
  };

  let st = { date: '', time: '', y: 2026, m: 11, trigger: null, onConfirm: null };

  const monthHtml = () => {
    const today = new Date();
    const todayIso = toIso(today);
    const first = new Date(st.y, st.m, 1);
    const daysInMonth = new Date(st.y, st.m + 1, 0).getDate();
    const startOffset = (first.getDay() + 6) % 7; // Monday-first
    const weekdays = lang === 'en' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'So', 'Nd'];
    const title = capFirst(new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'pl-PL', { month: 'long', year: 'numeric' }).format(first));
    const minMonth = st.y < today.getFullYear() || (st.y === today.getFullYear() && st.m <= today.getMonth());
    const chevL = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>';
    const chevR = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>';

    const cells = [];
    for (let i = 0; i < startOffset; i++) cells.push('<span class="v2-cal-empty" aria-hidden="true"></span>');
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = `${st.y}-${pad(st.m + 1)}-${pad(day)}`;
      const dow = new Date(st.y, st.m, day).getDay();
      const isWeekend = dow === 0 || dow === 6;
      const isPast = iso < todayIso;
      const isDisabled = isPast || isWeekend;
      const isSelected = st.date === iso;
      const isToday = iso === todayIso;
      const cls = ['v2-cal-day', isSelected ? 'is-selected' : '', isToday ? 'is-today' : ''].filter(Boolean).join(' ');
      cells.push(`<button type="button" class="${cls}" data-cal-day="${iso}" ${isDisabled ? 'disabled' : ''} aria-pressed="${isSelected}" aria-label="${esc(window.shortDateText(iso))}">${day}</button>`);
    }

    return `<div class="v2-cal">
      <div class="v2-cal-head">
        <button type="button" class="v2-cal-nav" data-cal-prev aria-label="${tr('Poprzedni miesiąc', 'Previous month')}" ${minMonth ? 'disabled' : ''}>${chevL}</button>
        <p class="v2-cal-title">${esc(title)}</p>
        <button type="button" class="v2-cal-nav" data-cal-next aria-label="${tr('Następny miesiąc', 'Next month')}">${chevR}</button>
      </div>
      <div class="v2-cal-weekdays" aria-hidden="true">${weekdays.map(w => `<span>${w}</span>`).join('')}</div>
      <div class="v2-cal-grid">${cells.join('')}</div>
    </div>`;
  };

  const summaryHtml = () => {
    const d = parseIso(st.date);
    if (d && st.time) {
      const fmt = new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'pl-PL', { weekday: 'long', day: 'numeric', month: 'long' }).format(d);
      return `${tr('Wybrany termin:', 'Your appointment is set for')} <strong>${esc(fmt)}</strong> ${tr('o', 'at')} <strong>${esc(st.time)}</strong>.`;
    }
    return tr('Wybierz datę i godzinę spotkania.', 'Select a date and time for your appointment.');
  };

  const renderCard = keepSlots => {
    const dlg = document.getElementById('datetime-picker');
    if (!dlg) return;
    const prevSlots = dlg.querySelector('.v2-picker-slots');
    const scrollTop = keepSlots && prevSlots ? prevSlots.scrollTop : 0;
    const scrollLeft = keepSlots && prevSlots ? prevSlots.scrollLeft : 0;
    const closeIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m6 6 12 12M18 6 6 18"/></svg>';
    dlg.innerHTML = `<div class="v2-picker-card">
      <div class="v2-picker-top">
        <p class="v2-picker-heading">${tr('Wybierz dzień i godzinę', 'Choose date and time')}</p>
        <button type="button" class="close v2-picker-close" data-picker-close aria-label="${tr('Zamknij wybór terminu', 'Close date and time picker')}">${closeIcon}</button>
      </div>
      <div class="v2-picker-main">
        <div class="v2-picker-cal-wrap">${monthHtml()}</div>
        <div class="v2-picker-slots" role="group" aria-label="${tr('Dostępne godziny', 'Available times')}">
          <div class="v2-picker-slots-grid">${slots.map(t => `<button type="button" class="v2-slot-btn ${st.time === t ? 'is-selected' : ''}" data-cal-slot="${t}" aria-pressed="${st.time === t}">${t}</button>`).join('')}</div>
        </div>
      </div>
      <div class="v2-picker-foot">
        <p class="v2-picker-summary">${summaryHtml()}</p>
        <button type="button" class="button v2-picker-continue" data-picker-confirm ${!st.date || !st.time ? 'disabled' : ''}>${tr('Zatwierdź', 'Continue')}</button>
      </div>
    </div>`;
    const nextSlots = dlg.querySelector('.v2-picker-slots');
    if (nextSlots) {
      if (keepSlots) {
        nextSlots.scrollTop = scrollTop;
        nextSlots.scrollLeft = scrollLeft;
      } else {
        nextSlots.querySelector('.v2-slot-btn.is-selected')?.scrollIntoView({ block: 'center', inline: 'center' });
      }
    }
  };

  const closePicker = () => {
    const dlg = document.getElementById('datetime-picker');
    if (!dlg) return;
    if (dlg.open) dlg.close();
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('dialog-open');
    if (st.trigger && st.trigger.isConnected) st.trigger.focus();
  };

  window.openDatetimePicker = (trigger, initial, onConfirm) => {
    const parsed = parseIso(initial.date);
    const now = new Date();
    const base = parsed && initial.date >= toIso(now) ? parsed : now;
    st = {
      date: initial.date || '',
      time: initial.time || '',
      y: base.getFullYear(),
      m: base.getMonth(),
      trigger,
      onConfirm
    };
    let dlg = document.getElementById('datetime-picker');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'datetime-picker';
      dlg.setAttribute('aria-label', tr('Wybór daty i godziny', 'Date and time selection'));
      document.body.appendChild(dlg);
    } else if (!dlg.isConnected) {
      document.body.appendChild(dlg);
    }
    renderCard(false);
    dlg.showModal();
    document.body.classList.add('dialog-open');
  };

  document.addEventListener('click', e => {
    const dlg = document.getElementById('datetime-picker');
    if (!dlg || !dlg.open) return;
    if (e.target === dlg || e.target.closest('[data-picker-close]')) {
      closePicker();
      return;
    }
    if (e.target.closest('[data-cal-prev]')) {
      if (st.m === 0) { st.m = 11; st.y -= 1; } else st.m -= 1;
      renderCard(true);
      return;
    }
    if (e.target.closest('[data-cal-next]')) {
      if (st.m === 11) { st.m = 0; st.y += 1; } else st.m += 1;
      renderCard(true);
      return;
    }
    const dayBtn = e.target.closest('[data-cal-day]');
    if (dayBtn && !dayBtn.disabled) {
      st.date = dayBtn.dataset.calDay;
      renderCard(true);
      return;
    }
    const slotBtn = e.target.closest('[data-cal-slot]');
    if (slotBtn) {
      st.time = slotBtn.dataset.calSlot;
      renderCard(true);
      return;
    }
    if (e.target.closest('[data-picker-confirm]') && st.date && st.time) {
      if (typeof st.onConfirm === 'function') st.onConfirm({ date: st.date, time: st.time });
      closePicker();
    }
  });
})();

