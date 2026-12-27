document.addEventListener('DOMContentLoaded', () => {


    // ----------------------------------------------------
    // 2. دیکشنری ترجمه‌ها (چهار زبان فعال در منوی سایت)
    // ----------------------------------------------------
    const translations = {
        fa: {
            nav_home: "خانه", nav_services: "خدمات", nav_gallery: "گالری", nav_about: "درباره ما", nav_contact: "تماس", nav_team: "اعضای تیم", nav_catalogs: "کاتالوگ‌ها", social_instagram: "اینستاگرام", social_telegram: "تلگرام", social_whatsapp: "واتساپ", social_linkedin: "لینکدین", catalog_placement: "کاتالوگ‌های PDF را برای دانلود در این بخش قرار دهید", social_menu: "شبکه‌های اجتماعی",
            hero_title_1: "از تجربه تا", hero_title_2: "تجارت جهانی",
            hero_desc: "پویا تجارت دریا، شریک مطمئن شما در تأمین، واردات و صادرات کالا.",
            btn_consult: "درخواست مشاوره", btn_products: "مشاهده محصولات",
            services_sub: "حوزه‌های فعالیت", services_title: "تأمین، واردات و صادرات",
            export_title: "صادرات", export_desc: "رب گوجه‌فرنگی، خرما، سنگ ساختمانی، کاشی و سرامیک.",
            import_title: "واردات", import_desc: "تلفن همراه و چوب.",
            consult_title: "مشاوره بازرگانی", consult_desc: "راهنمایی کامل در امور گمرکی و بازارشناسی.",
            gallery_sub: "گالری محصولات", gallery_title: "محصولات صادراتی و وارداتی",
            cat1_title: "سبزیجات تازه", cat2_title: "سنگ و مصالح",
            g_item1_title: "برداشت تازه", g_item1: "محصول ۰۱", g_item2_title: "مزرعه و کشت", g_item2: "محصول ۰۲", g_item3_title: "کیفیت محصول", g_item3: "محصول ۰۳",
            g_stone1_title: "مرمریت", g_stone1: "نمونه ۰۱", g_stone2_title: "گرانیت", g_stone2: "نمونه ۰۲", g_stone3_title: "تراورتن", g_stone3: "نمونه ۰۳",
            about_sub: "درباره پویا تجارت دریا", about_title: "همراه تجاری شما در مسیر تأمین تا تجارت جهانی",
            feat1_title: "امنیت تعاملات", feat1_desc: "شفافیت در مشخصات کالا، مراحل سفارش و هماهنگی‌های اجرایی.",
            feat2_title: "شبکه تأمین قوی", feat2_desc: "بررسی گزینه‌های تأمین و توجه به نیاز بازار مقصد.",
            feat3_title: "راهکارهای اقتصادی", feat3_desc: "بررسی نیاز سفارش و ارائه مسیر مناسب برای پیگیری درخواست.",
            contact_sub: "با ما در ارتباط باشید", contact_title: "برای شروع یک همکاری خوب، با ما صحبت کنید.",
            form_name: "نام و نام خانوادگی", form_email: "ایمیل", form_phone: "شماره تماس", form_subject: "موضوع", form_msg: "پیام شما", form_submit: "ارسال درخواست",
            footer_desc: "همراه مطمئن شما در مسیر توسعه و تجارت بین‌الملل.", footer_links: "لینک‌های سریع", footer_contact: "اطلاعات تماس", footer_address: "تهران، بزرگراه چمران...", footer_copy: "© ۲۰۲۶ پویا تجارت دریا. تمامی حقوق محفوظ است."
        },
        en: {
            nav_home: "Home", nav_services: "Services", nav_gallery: "Gallery", nav_about: "About Us", nav_contact: "Contact", nav_team: "Our Team", nav_catalogs: "Catalogs", social_instagram: "Instagram", social_telegram: "Telegram", social_whatsapp: "WhatsApp", social_linkedin: "LinkedIn", catalog_placement: "Place downloadable PDF catalogues in this section", social_menu: "Social media",
            hero_title_1: "From Experience to", hero_title_2: "Global Trade",
            hero_desc: "Pouya Tejarat Darya, your reliable partner in supply, import, and export.",
            btn_consult: "Request Consultation", btn_products: "View Products",
            services_sub: "Fields of Activity", services_title: "Supply, Import & Export",
            export_title: "Export", export_desc: "Tomato paste, dates, building stones, tiles.",
            import_title: "Import", import_desc: "Mobile phones and wood.",
            consult_title: "Trade Consulting", consult_desc: "Full guidance in customs and market research.",
            gallery_sub: "Product Gallery", gallery_title: "Import & Export Products",
            cat1_title: "Fresh Vegetables", cat2_title: "Stones & Materials",
            g_item1_title: "Fresh Harvest", g_item1: "Product 01", g_item2_title: "Farm & Cultivation", g_item2: "Product 02", g_item3_title: "Product Quality", g_item3: "Product 03",
            g_stone1_title: "Marble", g_stone1: "Sample 01", g_stone2_title: "Granite", g_stone2: "Sample 02", g_stone3_title: "Travertine", g_stone3: "Sample 03",
            about_sub: "About Pouya Tejarat Darya", about_title: "Your Trade Partner from Sourcing to Global Commerce",
            feat1_title: "Secure Transactions", feat1_desc: "Clear product details, order steps, and operational coordination.",
            feat2_title: "Strong Supply Network", feat2_desc: "Reviewing sourcing options and considering destination-market needs.",
            feat3_title: "Economic Solutions", feat3_desc: "Reviewing order requirements and defining a clear follow-up path.",
            contact_sub: "Get in Touch", contact_title: "Let's talk to start a great collaboration.",
            form_name: "Full Name", form_email: "Email", form_phone: "Phone", form_subject: "Subject", form_msg: "Your Message", form_submit: "Submit Request",
            footer_desc: "Your reliable partner in international trade development.", footer_links: "Quick Links", footer_contact: "Contact Info", footer_address: "Tehran, Chamran Highway...", footer_copy: "© 2026 Pouya Tejarat Darya. All rights reserved."
        },
        ar: {
            nav_home: "الرئيسية", nav_services: "الخدمات", nav_gallery: "معرض المنتجات", nav_about: "من نحن", nav_contact: "اتصل بنا", nav_team: "فريق العمل", nav_catalogs: "الكتالوجات", social_instagram: "إنستغرام", social_telegram: "تيليجرام", social_whatsapp: "واتساب", social_linkedin: "لينكدإن", catalog_placement: "ضع كتالوجات PDF القابلة للتنزيل في هذا القسم", social_menu: "وسائل التواصل الاجتماعي",
            hero_title_1: "من الخبرة إلى", hero_title_2: "التجارة العالمية",
            hero_desc: "بوييا تجارت داريا، شريكك الموثوق في التوريد والاستيراد والتصدير.",
            btn_consult: "طلب استشارة", btn_products: "عرض المنتجات",
            services_sub: "مجالات النشاط", services_title: "التوريد والاستيراد والتصدير",
            export_title: "التصدير", export_desc: "معجون الطماطم، التمور، أحجار البناء، البلاط.",
            import_title: "الاستيراد", import_desc: "الهواتف المحمولة والأخشاب.",
            consult_title: "الاستشارات التجارية", consult_desc: "إرشاد كامل في الجمارك وأبحاث السوق.",
            gallery_sub: "معرض المنتجات", gallery_title: "منتجات الاستيراد والتصدير",
            cat1_title: "خضروات طازجة", cat2_title: "أحجار ومواد",
            g_item1_title: "حصاد طازج", g_item1: "منتج 01", g_item2_title: "المزرعة والزراعة", g_item2: "منتج 02", g_item3_title: "جودة المنتج", g_item3: "منتج 03",
            g_stone1_title: "رخام", g_stone1: "عينة 01", g_stone2_title: "جرانيت", g_stone2: "عينة 02", g_stone3_title: "ترافرتين", g_stone3: "عينة 03",
            about_sub: "عن بويا تجارت داريا", about_title: "شريككم التجاري من التوريد إلى التجارة العالمية",
            feat1_title: "معاملات آمنة", feat1_desc: "وضوح مواصفات المنتجات وخطوات الطلب والتنسيق التنفيذي.",
            feat2_title: "شبكة توريد قوية", feat2_desc: "دراسة خيارات التوريد ومراعاة احتياجات سوق الوجهة.",
            feat3_title: "حلول اقتصادية", feat3_desc: "مراجعة متطلبات الطلب وتحديد مسار واضح للمتابعة.",
            contact_sub: "تواصل معنا", contact_title: "دعنا نتحدث لبدء تعاون رائع.",
            form_name: "الاسم الكامل", form_email: "البريد الإلكتروني", form_phone: "الهاتف", form_subject: "الموضوع", form_msg: "رسالتك", form_submit: "إرسال الطلب",
            footer_desc: "شريكك الموثوق في تطوير التجارة الدولية.", footer_links: "روابط سريعة", footer_contact: "معلومات الاتصال", footer_address: "طهران، طريق تشمران...", footer_copy: "© 2026 بوييا تجارت داريا. جميع الحقوق محفوظة."
        },
        tr: {
            nav_home: "Ana Sayfa", nav_services: "Hizmetler", nav_gallery: "Galeri", nav_about: "Hakkımızda", nav_contact: "İletişim",
            hero_title_1: "Deneyimden", hero_title_2: "Küresel Ticarete",
            hero_desc: "Pouya Tejarat Darya, tedarik, ithalat ve ihracatta güvenilir ortağınız.",
            btn_consult: "Danışmanlık İste", btn_products: "Ürünleri Gör",
            services_sub: "Faaliyet Alanları", services_title: "Tedarik, İthalat ve İhracat",
            export_title: "İhracat", export_desc: "Salça, hurma, inşaat taşları, fayans.",
            import_title: "İthalat", import_desc: "Cep telefonları ve ahşap.",
            consult_title: "Ticari Danışmanlık", consult_desc: "Gümrük ve pazar araştırmasında tam rehberlik.",
            gallery_sub: "Ürün Galerisi", gallery_title: "İthalat ve İhracat Ürünleri",
            cat1_title: "Taze Sebzeler", cat2_title: "Taşlar ve Malzemeler",
            g_item1_title: "Taze Hasat", g_item1: "Ürün 01", g_item2_title: "Çiftlik ve Ekim", g_item2: "Ürün 02", g_item3_title: "Ürün Kalitesi", g_item3: "Ürün 03",
            g_stone1_title: "Mermer", g_stone1: "Örnek 01", g_stone2_title: "Granit", g_stone2: "Örnek 02", g_stone3_title: "Traverten", g_stone3: "Örnek 03",
            about_sub: "Pouya Tejarat Darya Hakkında", about_title: "Tedarikten Küresel Ticarete İş Ortağınız",
            feat1_title: "Güvenli İşlemler", feat1_desc: "Ürün bilgileri, sipariş adımları ve operasyonel koordinasyonda açıklık.",
            feat2_title: "Güçlü Tedarik Ağı", feat2_desc: "Tedarik seçeneklerinin ve hedef pazar ihtiyaçlarının değerlendirilmesi.",
            feat3_title: "Ekonomik Çözümler", feat3_desc: "Sipariş gereksinimlerinin değerlendirilmesi ve açık takip süreci.",
            contact_sub: "Bize Ulaşın", contact_title: "Harika bir işbirliğine başlamak için konuşalım.",
            form_name: "Ad Soyad", form_email: "E-posta", form_phone: "Telefon", form_subject: "Konu", form_msg: "Mesajınız", form_submit: "Talep Gönder",
            footer_desc: "Uluslararası ticaret gelişiminde güvenilir ortağınız.", footer_links: "Hızlı Bağlantılar", footer_contact: "İletişim Bilgileri", footer_address: "Tahran, Çemran Yolu...", footer_copy: "© 2026 Pouya Tejarat Darya. Tüm hakları saklıdır."
        },
        ru: {
            nav_home: "Главная", nav_services: "Услуги", nav_gallery: "Галерея", nav_about: "О нас", nav_contact: "Контакты", nav_team: "Наша команда", nav_catalogs: "Каталоги", social_instagram: "Instagram", social_telegram: "Telegram", social_whatsapp: "WhatsApp", social_linkedin: "LinkedIn", catalog_placement: "Разместите здесь PDF-каталоги для скачивания", social_menu: "Социальные сети",
            hero_title_1: "От опыта к", hero_title_2: "Глобальной торговле",
            hero_desc: "Pouya Tejarat Darya — ваш надежный партнер в поставках, импорте и экспорте.",
            btn_consult: "Запросить консультацию", btn_products: "Посмотреть продукты",
            services_sub: "Сферы деятельности", services_title: "Поставки, Импорт и Экспорт",
            export_title: "Экспорт", export_desc: "Томатная паста, финики, строительный камень, плитка.",
            import_title: "Импорт", import_desc: "Мобильные телефоны и древесина.",
            consult_title: "Торговый консалтинг", consult_desc: "Полное руководство по таможне и исследованию рынка.",
            gallery_sub: "Галерея продуктов", gallery_title: "Импортные и экспортные продукты",
            cat1_title: "Свежие овощи", cat2_title: "Камни и материалы",
            g_item1_title: "Свежий урожай", g_item1: "Продукт 01", g_item2_title: "Ферма и выращивание", g_item2: "Продукт 02", g_item3_title: "Качество продукта", g_item3: "Продукт 03",
            g_stone1_title: "Мрамор", g_stone1: "Образец 01", g_stone2_title: "Гранит", g_stone2: "Образец 02", g_stone3_title: "Травертин", g_stone3: "Образец 03",
            about_sub: "О компании Pouya Tejarat Darya", about_title: "Ваш торговый партнёр от поставок до международной торговли",
            feat1_title: "Безопасные сделки", feat1_desc: "Понятная информация о товаре, этапах заказа и рабочей координации.",
            feat2_title: "Сильная сеть поставок", feat2_desc: "Оценка вариантов поставок с учётом потребностей целевого рынка.",
            feat3_title: "Экономические решения", feat3_desc: "Анализ требований заказа и понятный порядок дальнейшей работы.",
            contact_sub: "Свяжитесь с нами", contact_title: "Давайте обсудим начало отличного сотрудничества.",
            form_name: "Полное имя", form_email: "Эл. почта", form_phone: "Телефон", form_subject: "Тема", form_msg: "Ваше сообщение", form_submit: "Отправить запрос",
            footer_desc: "Ваш надежный партнер в развитии международной торговли.", footer_links: "Быстрые ссылки", footer_contact: "Контактная информация", footer_address: "Тегеран, шоссе Чамран...", footer_copy: "© 2026 Pouya Tejarat Darya. Все права защищены."
        },
        es: {
            nav_home: "Inicio", nav_services: "Servicios", nav_gallery: "Galería", nav_about: "Nosotros", nav_contact: "Contacto",
            hero_title_1: "De la Experiencia al", hero_title_2: "Comercio Global",
            hero_desc: "Pouya Tejarat Darya, su socio confiable en suministro, importación y exportación.",
            btn_consult: "Solicitar Consulta", btn_products: "Ver Productos",
            services_sub: "Áreas de Actividad", services_title: "Suministro, Importación y Exportación",
            export_title: "Exportación", export_desc: "Pasta de tomate, dátiles, piedras de construcción, azulejos.",
            import_title: "Importación", import_desc: "Teléfonos móviles y madera.",
            consult_title: "Consultoría Comercial", consult_desc: "Orientación completa en aduanas e investigación de mercado.",
            gallery_sub: "Galería de Productos", gallery_title: "Productos de Importación y Exportación",
            cat1_title: "Verduras Frescas", cat2_title: "Piedras y Materiales",
            g_item1_title: "Cosecha Fresca", g_item1: "Producto 01", g_item2_title: "Granja y Cultivo", g_item2: "Producto 02", g_item3_title: "Calidad del Producto", g_item3: "Producto 03",
            g_stone1_title: "Mármol", g_stone1: "Muestra 01", g_stone2_title: "Granito", g_stone2: "Muestra 02", g_stone3_title: "Travertino", g_stone3: "Muestra 03",
            about_sub: "Sobre Pouya Tejarat Darya", about_title: "Su socio comercial desde el suministro hasta el comercio global",
            feat1_title: "Transacciones Seguras", feat1_desc: "Claridad en los detalles del producto, los pasos del pedido y la coordinación.",
            feat2_title: "Fuerte Red de Suministro", feat2_desc: "Evaluación de opciones de suministro según las necesidades del mercado destino.",
            feat3_title: "Soluciones Económicas", feat3_desc: "Revisión de los requisitos del pedido y un proceso claro de seguimiento.",
            contact_sub: "Ponte en Contacto", contact_title: "Hablemos para iniciar una gran colaboración.",
            form_name: "Nombre Completo", form_email: "Correo Electrónico", form_phone: "Teléfono", form_subject: "Asunto", form_msg: "Su Mensaje", form_submit: "Enviar Solicitud",
            footer_desc: "Su socio confiable en el desarrollo del comercio internacional.", footer_links: "Enlaces Rápidos", footer_contact: "Información de Contacto", footer_address: "Teherán, Autopista Chamran...", footer_copy: "© 2026 Pouya Tejarat Darya. Todos los derechos reservados."
        }
    };

    // Merge the complete translations for the sections and gallery content added later.
    if (window.siteTranslationsExtra) {
        Object.entries(window.siteTranslationsExtra).forEach(([language, extra]) => {
            translations[language] = Object.assign(translations[language] || {}, extra);
        });
    }

    // Team member names: keep the original Persian spelling in Persian and
    // use consistent transliterations in the other site languages.
    const teamNameTranslations = {
        fa: { team_name_shirin: "شیرین لک", team_name_amin: "امین کریمی", team_name_hassan: "حسن ناصری" },
        en: { team_name_shirin: "Shirin Lak", team_name_amin: "Amin Karimi", team_name_hassan: "Hassan Naseri" },
        ar: { team_name_shirin: "شيرين لك", team_name_amin: "أمين كريمي", team_name_hassan: "حسن ناصري" },
        ru: { team_name_shirin: "Ширин Лак", team_name_amin: "Амин Карими", team_name_hassan: "Хасан Насери" },
        tr: { team_name_shirin: "Şirin Lak", team_name_amin: "Amin Karimi", team_name_hassan: "Hasan Naseri" },
        es: { team_name_shirin: "Shirin Lak", team_name_amin: "Amin Karimi", team_name_hassan: "Hassan Naseri" }
    };
    Object.entries(teamNameTranslations).forEach(([language, names]) => {
        translations[language] = Object.assign(translations[language] || {}, names);
    });

    // ----------------------------------------------------
    // 3. منطق تغییر زبان و جهت (RTL/LTR)
    // ----------------------------------------------------
    const langSelect = document.getElementById('languageSelect');
    const htmlTag = document.documentElement;

    let currentLanguage = 'fa';
    const numberLocales = { fa: 'fa-IR', en: 'en-US', ar: 'ar', ru: 'ru-RU' };
    const translate = key => {
        const dict = translations[currentLanguage] || translations.fa;
        return (dict && dict[key]) || (translations.en && translations.en[key]) || key;
    };

    function setLanguage(lang, persist = true) {
        const availableLanguages = langSelect ? [...langSelect.options].map(option => option.value) : ['fa'];
        const dict = translations[lang];
        if (!dict || !availableLanguages.includes(lang)) lang = 'fa';
        currentLanguage = lang;

        const selectedFlag = document.getElementById('selectedLanguageFlag');
        if (langSelect) {
            const option = [...langSelect.options].find(item => item.value === lang);
            if (option) {
                langSelect.value = lang;
                if (selectedFlag) selectedFlag.textContent = option.dataset.flag || '';
            }
        }

        htmlTag.setAttribute('dir', (lang === 'fa' || lang === 'ar') ? 'rtl' : 'ltr');
        htmlTag.setAttribute('lang', lang);

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            const value = translate(key);
            if (value !== key) el.textContent = value;
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            el.placeholder = translate(el.dataset.i18nPlaceholder);
        });
        document.querySelectorAll('[data-i18n-aria]').forEach(el => {
            el.setAttribute('aria-label', translate(el.dataset.i18nAria));
        });
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            el.title = translate(el.dataset.i18nTitle);
        });
        document.querySelectorAll('[data-i18n-alt]').forEach(el => {
            el.alt = translate(el.dataset.i18nAlt);
        });

        document.title = translate('page_title');
        const description = document.querySelector('meta[name="description"]');
        if (description) description.content = translate('hero_desc');
        if (persist) {
            try { localStorage.setItem('ptd-language', lang); } catch (_) {}
        }
        document.dispatchEvent(new CustomEvent('siteLanguageChanged', { detail: { language: lang } }));
    }

    window.siteTranslate = translate;
    window.getSiteLanguage = () => currentLanguage;
    window.siteNumberLocale = () => numberLocales[currentLanguage] || 'en-US';
    window.setSiteLanguage = setLanguage;

    langSelect?.addEventListener('change', (e) => setLanguage(e.target.value));

    // ----------------------------------------------------
    // 4. افکت هدر چسبنده (Sticky Header)
    // ----------------------------------------------------
    const header = document.getElementById('header');
    let scrollTicking = false;
    const updateHeaderOnScroll = () => {
        if (header) header.classList.toggle('scrolled', window.scrollY > 50);
        scrollTicking = false;
    };
    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            requestAnimationFrame(updateHeaderOnScroll);
            scrollTicking = true;
        }
    }, { passive: true });
    updateHeaderOnScroll();

    // Parallax and the legacy slider were removed: they caused extra scroll work
    // and targeted the previous gallery markup, which is no longer used.

    // ارسال فرم توسط enhancements.js به شکل پیش‌نویس ایمیل مدیریت می‌شود.

    // Responsive navigation is handled once in enhancements.js.

    // Restore the last selected language; Persian is the safe default.
    let savedLanguage = 'fa';
    try {
        const saved = localStorage.getItem('ptd-language');
        if (saved && translations[saved]) savedLanguage = saved;
    } catch (_) {}
    setLanguage(savedLanguage, false);
});