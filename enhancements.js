(() => {
  'use strict';
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const langSelect = $('#languageSelect');

  // Scroll progress and return-to-top
  const progress = $('.scroll-progress span');
  const topButton = $('#backToTop');
  let ticking = false;
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
    topButton?.classList.toggle('visible', scrollY > 420);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateScroll); ticking = true; } }, {passive:true});
  updateScroll();
  topButton?.addEventListener('click', () => scrollTo({top:0,behavior:'smooth'}));

  // Browser network state indicator (not a server health check).
  const connection = $('#connectionStatus');
  const paintConnection = () => {
    if (!connection) return;
    const online = navigator.onLine;
    connection.classList.toggle('is-online', online);
    connection.classList.toggle('is-offline', !online);
    const label = $('span',connection);
    if (label) label.textContent = online ? (window.siteTranslate?.('connection_online') || 'Online') : (window.siteTranslate?.('connection_offline') || 'Offline');
    connection.title = 'این وضعیت از navigator.onLine خوانده می‌شود و دسترسی به سرور شرکت را تضمین نمی‌کند.';
  };
  addEventListener('online',paintConnection); addEventListener('offline',paintConnection); paintConnection();
  document.addEventListener('siteLanguageChanged', paintConnection);

  // Accessible font scaling.
  let fontScale = Number(localStorage.getItem('ptd-font-scale') || 1);
  const applyFont = () => { fontScale = Math.min(1.2,Math.max(.9,fontScale)); root.style.setProperty('--user-font-scale',fontScale); localStorage.setItem('ptd-font-scale',String(fontScale)); };
  applyFont(); $('#fontUp')?.addEventListener('click',()=>{fontScale+=.05;applyFont()}); $('#fontDown')?.addEventListener('click',()=>{fontScale-=.05;applyFont()});
  $('#printPage')?.addEventListener('click',()=>print());
  $('#sharePage')?.addEventListener('click',async()=>{
    const data={title:document.title,text:'Pouya Tejarat Darya',url:location.href};
    try { if(navigator.share) await navigator.share(data); else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(location.href); alert(window.siteTranslate?.('copy_success') || 'Copied.');} else {prompt('لینک صفحه را کپی کنید:',location.href);} }
    catch(e){ if(e.name!=='AbortError') alert(window.siteTranslate?.('share_error') || 'Sharing is unavailable.'); }
  });

  // Copy visible company contact details.
  $$('footer .footer-col li').forEach(li=>{
    const raw=li.textContent.trim();
    if(/\+98|@/.test(raw)){
      li.classList.add('copyable-contact'); li.tabIndex=0; li.setAttribute('role','button'); li.title='برای کپی کلیک کنید';
      const copy=async()=>{const value=raw.replace(/^.*?(?=\+98|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,})/,'').trim();try{await navigator.clipboard.writeText(value);li.dataset.copied=window.siteTranslate?.('copy_success') || 'Copied';setTimeout(()=>delete li.dataset.copied,1600)}catch{alert(window.siteTranslate?.('copy_error') || 'Automatic copying is unavailable.')}};
      li.addEventListener('click',copy); li.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();copy()}});
    }
  });

  // Contact form: create an email draft; no false claim that a server received it.
  const form=$('#contactForm');
  form?.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.reportValidity()) return;
    const fd=new FormData(form);
    const subject=String(fd.get('subject')||window.siteTranslate?.('contact_title')||'Website enquiry').trim();
    const body=[`${window.siteTranslate?.('form_email_name')||'Name'}: ${fd.get('name')}`,`${window.siteTranslate?.('form_email_address')||'Email'}: ${fd.get('email')}`,`${window.siteTranslate?.('form_email_phone')||'Phone'}: ${fd.get('phone')||window.siteTranslate?.('form_email_na')||'—'}`,'',String(fd.get('message')||'')].join('\n');
    location.href=`mailto:info@pouyatdr.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const status=$('.form-status',form) || document.createElement('p'); status.className='form-status'; status.textContent=window.siteTranslate?.('form_mail_draft') || 'Email draft ready.'; if(!status.parentNode)form.append(status);
  });

  // Responsive nav enhancement and active section marker.
  const nav=$('.nav-links'), menu=$('.menu-toggle');
  menu?.setAttribute('aria-expanded','false');
  menu?.addEventListener('click',()=>{const open=nav?.classList.toggle('mobile-open');menu.setAttribute('aria-expanded',String(!!open));});
  $$('.nav-links a').forEach(a=>a.addEventListener('click',()=>{nav?.classList.remove('mobile-open');menu?.setAttribute('aria-expanded','false')}));
  if('IntersectionObserver' in window){
    const sections=$$('main section[id], body > section[id]');
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){$$('.nav-links a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${entry.target.id}`));}}),{rootMargin:'-35% 0px -55% 0px'});
    sections.forEach(s=>observer.observe(s));
  }

  // Subtle pointer follower only on fine-pointer devices.
  const cursor=$('.custom-cursor');
  if(cursor && matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
    addEventListener('pointermove',e=>{cursor.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`},{passive:true});
    $$('a,button,summary').forEach(el=>{el.addEventListener('pointerenter',()=>cursor.classList.add('cursor-hover'));el.addEventListener('pointerleave',()=>cursor.classList.remove('cursor-hover'));});
  } else cursor?.remove();


    // Fast product gallery: build cards once, then only toggle visibility.
  const productGalleryItems = [
    { id:'date-01', src:'P1.webp', titleKey:'p_date01_title', descKey:'p_date01_desc', filter:'dates', link:'#contact' },
    { id:'date-02', src:'P4.webp', titleKey:'p_date02_title', descKey:'p_date02_desc', filter:'dates', link:'#contact' },
    { id:'date-03', src:'P5.webp', titleKey:'p_date03_title', descKey:'p_date03_desc', filter:'dates', link:'#contact' },
    { id:'date-05', src:'خرما3.webp', titleKey:'p_date04_title', descKey:'p_date04_desc', filter:'dates', link:'#contact' },

    { id:'agri-01', src:'P2.webp', titleKey:'p_agri01_title', descKey:'p_agri01_desc', filter:'agriculture', link:'#contact' },
    { id:'agri-02', src:'P3.webp', titleKey:'p_agri02_title', descKey:'p_agri02_desc', filter:'agriculture', link:'#contact' },
    { id:'agri-03', src:'محصول 1.webp', titleKey:'p_agri03_title', descKey:'p_agri03_desc', filter:'agriculture', link:'#contact' },
    { id:'agri-04', src:'محصول 2.webp', titleKey:'p_agri04_title', descKey:'p_agri04_desc', filter:'agriculture', link:'#contact' },
    { id:'agri-05', src:'محصول 3.webp', titleKey:'p_agri05_title', descKey:'p_agri05_desc', filter:'agriculture', link:'#contact' },

    { id:'stone-01', src:'عکس1.webp', titleKey:'p_stone01_title', descKey:'p_stone01_desc', filter:'stone', link:'#contact' },
    { id:'stone-02', src:'عکس2.webp', titleKey:'p_stone02_title', descKey:'p_stone02_desc', filter:'stone', link:'#contact' },
    { id:'stone-03', src:'عکس3.webp', titleKey:'p_stone03_title', descKey:'p_stone03_desc', filter:'stone', link:'#contact' },
    { id:'stone-04', src:'gallery-assets/stone-marble-veins.webp', titleKey:'p_stone04_title', descKey:'p_stone04_desc', filter:'stone', link:'#contact' },
    { id:'stone-05', src:'gallery-assets/stone-slabs.webp', titleKey:'p_stone05_title', descKey:'p_stone05_desc', filter:'stone', link:'#contact' },
    { id:'stone-06', src:'gallery-assets/stone-surfaces.webp', titleKey:'p_stone06_title', descKey:'p_stone06_desc', filter:'stone', link:'#contact' },
    { id:'stone-07', src:'gallery-assets/stone-materials.webp', titleKey:'p_stone07_title', descKey:'p_stone07_desc', filter:'stone', link:'#contact' },
    { id:'stone-08', src:'gallery-assets/stone-collection.webp', titleKey:'p_stone08_title', descKey:'p_stone08_desc', filter:'stone', link:'#contact' },

    { id:'bath-01', src:'gallery-assets/stone-basin.webp', titleKey:'p_bath01_title', descKey:'p_bath01_desc', filter:'bath', link:'#contact' },
    { id:'bath-02', src:'gallery-assets/stone-pedestal-basin.webp', titleKey:'p_bath02_title', descKey:'p_bath02_desc', filter:'bath', link:'#contact' }
  ];

  const galleryGrid = $('#productGalleryGrid');
  const galleryChips = $$('.gallery-chip');
  const gallerySearch = $('#gallerySearch');
  const resultCount = $('#galleryResultCount');
  const resultCategory = $('#galleryResultCategory');
  const lightbox = $('#galleryLightbox');
  const lightboxImage = $('#galleryLightboxImage');
  const lightboxTitle = $('#galleryLightboxTitle');
  const lightboxDesc = $('#galleryLightboxDesc');
  const lightboxCategory = $('#galleryLightboxCategory');
  const lightboxLink = $('#galleryLightboxLink');
  const spotlightImage = $('#spotlightImage');
  const spotlightTitle = $('#spotlightTitle');
  const spotlightDesc = $('#spotlightDesc');
  const spotlightCategory = $('#spotlightCategory');
  const spotlightLink = $('#spotlightLink');
  const spotlightThumbs = $('#spotlightThumbs');
  const spotlightOpen = $('#spotlightOpen');
  const spotlightPrev = $('#spotlightPrev');
  const spotlightNext = $('#spotlightNext');
  const translate = key => window.siteTranslate ? window.siteTranslate(key) : key;
  const categoryKeys = {
    all:'filter_all', dates:'filter_dates', agriculture:'filter_agriculture',
    stone:'filter_stone', bath:'filter_bath'
  };
  const categoryNames = Object.fromEntries(Object.entries(categoryKeys).map(([key, value]) => [key, translate(value)]));
  const itemTitle = item => translate(item.titleKey);
  const itemDesc = item => translate(item.descKey);
  const itemTag = item => translate(categoryKeys[item.filter] || 'filter_all');
  const numberLocale = () => window.siteNumberLocale ? window.siteNumberLocale() : 'fa-IR';
  galleryChips.forEach(chip => {
    const key = chip.dataset.filter || 'all';
    const count = key === 'all' ? productGalleryItems.length : productGalleryItems.filter(item => item.filter === key).length;
    const counter = $(`[data-count="${key}"]`, chip);
    if (counter) counter.textContent = count.toLocaleString(numberLocale());
  });
  let activeFilter = 'all';
  let activeItems = productGalleryItems.slice();
  let spotlightIndex = 0;
  const cardById = new Map();

  const makeCard = item => {
    const card = document.createElement('article');
    card.className = 'gallery-card';
    card.dataset.filter = item.filter;
    card.dataset.search = `${itemTitle(item)} ${itemDesc(item)} ${itemTag(item)}`.toLocaleLowerCase();
    card.innerHTML = `
      <img src="${item.src}" alt="${itemTitle(item)}" loading="lazy" decoding="async" width="800" height="1000">
      <div class="gallery-card-actions">
        <button type="button" class="gallery-card-btn gallery-expand" aria-label="${translate('gallery_expand')}"><i class="fas fa-expand" aria-hidden="true"></i></button>
        <a class="gallery-card-btn gallery-related" href="${item.link}" aria-label="${translate('gallery_related')}"><i class="fas fa-arrow-up-left-from-circle" aria-hidden="true"></i></a>
      </div>
      <div class="gallery-card-overlay">
        <div class="gallery-card-meta"><span class="gallery-card-tag">${itemTag(item)}</span></div>
        <h4>${itemTitle(item)}</h4>
        <p>${itemDesc(item)}</p>
      </div>`;
    const img = $('img', card);
    img.addEventListener('click', () => openLightbox(item));
    $('.gallery-expand', card)?.addEventListener('click', () => openLightbox(item));
    const related = $('.gallery-related', card);
    return card;
  };

  let currentLightboxItem = null;
  const openLightbox = item => {
    if (!lightbox || !lightboxImage) return;
    currentLightboxItem = item;
    lightboxImage.src = item.src;
    lightboxImage.alt = itemTitle(item);
    lightboxTitle.textContent = itemTitle(item);
    lightboxDesc.textContent = itemDesc(item);
    lightboxCategory.textContent = itemTag(item);
    lightboxLink.href = item.link;
    lightboxLink.textContent = translate('lightbox_section');
    lightboxLink.href = '#contact';
    lightboxLink.removeAttribute('target');
    lightboxLink.removeAttribute('rel');
    lightbox.hidden = false;
    document.body.classList.add('gallery-modal-open');
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    currentLightboxItem = null;
    document.body.classList.remove('gallery-modal-open');
  };

  const paintSpotlight = index => {
    if (!activeItems.length || !spotlightImage) return;
    spotlightIndex = (index + activeItems.length) % activeItems.length;
    const item = activeItems[spotlightIndex];
    spotlightImage.src = item.src;
    spotlightImage.alt = itemTitle(item);
    spotlightTitle.textContent = itemTitle(item);
    spotlightDesc.textContent = itemDesc(item);
    spotlightCategory.textContent = itemTag(item);
    spotlightLink.href = item.link;
    spotlightLink.textContent = translate('spotlight_related_section');
    spotlightLink.href = '#contact';
    spotlightLink.removeAttribute('target');
    spotlightLink.removeAttribute('rel');
    if (spotlightThumbs) {
      $$('.spotlight-thumb', spotlightThumbs).forEach((thumb, i) => {
        thumb.classList.toggle('is-active', i === spotlightIndex);
        thumb.setAttribute('aria-pressed', String(i === spotlightIndex));
      });
    }
  };

  const renderSpotlightThumbs = () => {
    if (!spotlightThumbs) return;
    spotlightThumbs.replaceChildren();
    activeItems.slice(0, 4).forEach((item, index) => {
      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.className = 'spotlight-thumb';
      thumb.setAttribute('aria-label', itemTitle(item));
      thumb.setAttribute('aria-pressed', String(index === spotlightIndex));
      thumb.innerHTML = `<img src="${item.src}" alt="" loading="lazy" decoding="async"><span>${itemTitle(item)}</span>`;
      thumb.addEventListener('click', () => paintSpotlight(index));
      spotlightThumbs.append(thumb);
    });
  };

  const applyGalleryFilters = ({resetSpotlight=true} = {}) => {
    const query = (gallerySearch?.value || '').trim().toLocaleLowerCase();
    activeItems = productGalleryItems.filter(item => {
      const matchesCategory = activeFilter === 'all' || item.filter === activeFilter;
      const haystack = `${itemTitle(item)} ${itemDesc(item)} ${itemTag(item)}`.toLocaleLowerCase();
      return matchesCategory && (!query || haystack.includes(query));
    });

    productGalleryItems.forEach(item => {
      const card = cardById.get(item.id);
      if (!card) return;
      card.dataset.search = `${itemTitle(item)} ${itemDesc(item)} ${itemTag(item)}`.toLocaleLowerCase();
      const queryMatches = !query || card.dataset.search.includes(query);
      const categoryMatches = activeFilter === 'all' || item.filter === activeFilter;
      card.hidden = !(queryMatches && categoryMatches);
    });

    const countText = activeItems.length.toLocaleString(numberLocale());
    if (resultCount) resultCount.textContent = `${countText} ${translate('gallery_products')}`;
    if (resultCategory) resultCategory.textContent = query
      ? `${translate('gallery_search_prefix')} ${categoryNames[activeFilter]}`
      : (activeFilter === 'all' ? translate('gallery_result_all') : `${translate('gallery_result_prefix')} ${categoryNames[activeFilter]}`);
    spotlightPrev.disabled = activeItems.length < 2;
    spotlightNext.disabled = activeItems.length < 2;

    if (resetSpotlight || spotlightIndex >= activeItems.length) spotlightIndex = 0;
    renderSpotlightThumbs();
    if (activeItems.length) {
      paintSpotlight(spotlightIndex);
      spotlightOpen.disabled = false;
    } else {
      spotlightTitle.textContent = translate('gallery_no_result_title');
      spotlightDesc.textContent = translate('gallery_no_result_desc');
      spotlightCategory.textContent = translate('gallery_no_result_category');
      spotlightThumbs.replaceChildren();
      spotlightOpen.disabled = true;
    }

  };

  if (galleryGrid) {
    productGalleryItems.forEach(item => {
      const card = makeCard(item);
      cardById.set(item.id, card);
      galleryGrid.append(card);
    });
  }

  galleryChips.forEach(chip => chip.addEventListener('click', () => {
    activeFilter = chip.dataset.filter || 'all';
    galleryChips.forEach(button => {
      const active = button === chip;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    applyGalleryFilters({resetSpotlight:true});
  }));

  gallerySearch?.addEventListener('input', () => applyGalleryFilters({resetSpotlight:true}));
  spotlightPrev?.addEventListener('click', () => paintSpotlight(spotlightIndex - 1));
  spotlightNext?.addEventListener('click', () => paintSpotlight(spotlightIndex + 1));
  spotlightOpen?.addEventListener('click', () => { if (activeItems.length) openLightbox(activeItems[spotlightIndex]); });
  $('#galleryLightboxClose')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });
  applyGalleryFilters();

  document.addEventListener('siteLanguageChanged', () => {
    Object.entries(categoryKeys).forEach(([category, key]) => { categoryNames[category] = translate(key); });
    productGalleryItems.forEach(item => {
      const card = cardById.get(item.id);
      if (!card) return;
      $('.gallery-card-tag', card).textContent = itemTag(item);
      $('h4', card).textContent = itemTitle(item);
      $('p', card).textContent = itemDesc(item);
      $('img', card).alt = itemTitle(item);
      $('.gallery-expand', card).setAttribute('aria-label', translate('gallery_expand'));
      $('.gallery-related', card).setAttribute('aria-label', translate('gallery_related'));
    });
    applyGalleryFilters({resetSpotlight:false});
    if (currentLightboxItem && lightbox && !lightbox.hidden) openLightbox(currentLightboxItem);
  });

// Language flag mirrors the selected language.
  const languageFlag = $('#selectedLanguageFlag');
  const updateLanguageFlag = () => {
    const option = langSelect?.selectedOptions?.[0];
    if (languageFlag && option) languageFlag.textContent = option.dataset.flag || '🌐';
  };
  langSelect?.addEventListener('change', updateLanguageFlag);
  updateLanguageFlag();

  // Social links popover.
  const socialContact = $('.social-contact');
  const socialTrigger = $('.social-trigger');
  socialTrigger?.addEventListener('click', () => {
    const opened = socialContact?.classList.toggle('open');
    socialTrigger.setAttribute('aria-expanded', String(!!opened));
  });
  document.addEventListener('click', event => {
    if (socialContact && !socialContact.contains(event.target)) {
      socialContact.classList.remove('open');
      socialTrigger?.setAttribute('aria-expanded', 'false');
    }
  });
// Respect reduced motion for AOS if present.
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('reduce-motion');}
})();
