/* ==========================================================================
   A to Z Travels & Umrah Service — Shared App Script (Phase 2)
   Handles: EN/தமிழ் i18n merging, mobile drawer, backdrop, Escape key,
            "More Services" dropdown, and smooth accordions.
   ========================================================================== */

(function () {
    const SHARED_TRANSLATIONS = {
        en: {
            top_address: '📍 Main Road, Kadayanallur – 627 751',
            nav_home: 'Home',
            brand_tagline: 'Umrah & Gulf Services',
            brand_sub_hajj: 'Hajj and Umrah Services',
            brand_sub_travels: 'Travels',
            brand_sub_online: 'Online Services',
            f_address: '445/9, First Floor, Mohideen Pallivasal Complex, Main Road, Kadayanallur – 627 751.',
            nav_hajj: 'Hajj & Umrah',
            nav_services: 'Flights & Visas',
            nav_about: 'About',
            nav_more: 'More Services',
            nav_eservices: 'e-Services',
            nav_eservices_sub: 'TN Govt & Certificates',
            nav_social: 'Social Media',
            nav_social_sub: 'Local Marketing Plans',
            nav_contact: 'Contact',
            m_travel: 'Travel & Pilgrimage',
            m_local: 'Local Digital Services',
            f_desc: 'Serving Kadayanallur since 2021 with trusted Gulf air tickets, guided Hajj & Umrah packages, visit visas, and government e-services.',
            f_travel: 'Travel Services',
            f_company: 'Explore',
            f_touch: 'Connect With Us',
            f_office: 'Main Office',
            f_phone: 'Phone & WhatsApp',
            f_email: 'Email Enquiries',
            f_hours: 'Business Hours',
            f_hours_val: 'Mon – Sat: 9:00 AM – 7:30 PM',
            svc_t1: 'Air Ticket Booking',
            svc_t3: 'Gulf Visit Visas',
            svc_t4_p: 'Passport Services',
            footer_copy: '© 2026 A to Z Travels & Umrah Service. All rights reserved.',
            footer_tag: 'Kadayanallur, Tenkasi District, Tamil Nadu'
        },
        ta: {
            top_address: '📍 மெயின் ரோடு, கடையநல்லூர் – 627 751',
            nav_home: 'முகப்பு',
            brand_tagline: 'உம்ரா & வெளிநாடு சேவைகள்',
            brand_sub_hajj: 'ஹஜ் & உம்ரா சேவைகள்',
            brand_sub_travels: 'டிராவல்ஸ்',
            brand_sub_online: 'ஆன்லைன் சேவைகள்',
            f_address: '445/9, முதல் தளம், முகைதீன் பள்ளிவாசல் காம்ப்ளக்ஸ், மெயின் ரோடு, கடையநல்லூர் – 627751',
            nav_hajj: 'ஹஜ் & உம்ரா',
            nav_services: 'விமானம் & விசா',
            nav_about: 'எங்களைப் பற்றி',
            nav_more: 'மேலும் சேவைகள்',
            nav_eservices: 'இ-சேவைகள்',
            nav_eservices_sub: 'அரசு சான்றிதழ்கள்',
            nav_social: 'சமூக ஊடகம்',
            nav_social_sub: 'டிஜிட்டல் மார்க்கெட்டிங்',
            nav_contact: 'தொடர்பு கொள்ள',
            m_travel: 'பயணம் & புனித யாத்திரை',
            m_local: 'உள்ளூர் டிஜிட்டல் சேவைகள்',
            f_desc: '2021 முதல் கடையநல்லூரில் நம்பகமான வளைகுடா விமான டிக்கெட், ஹஜ் & உம்ரா, விசிட் விசா மற்றும் இ-சேவைகள்.',
            f_travel: 'பயணச் சேவைகள்',
            f_company: 'பக்கங்கள்',
            f_touch: 'தொடர்பு கொள்ள',
            f_office: 'தலைமை அலுவலகம்',
            f_phone: 'தொலைபேசி & வாட்ஸ்அப்',
            f_email: 'மின்னஞ்சல்',
            f_hours: 'வேலை நேரம்',
            f_hours_val: 'திங்கள் – சனி: காலை 9:00 – இரவு 7:30',
            svc_t1: 'விமான டிக்கெட்',
            svc_t3: 'வளைகுடா விசா',
            svc_t4_p: 'பாஸ்போர்ட் சேவை',
            footer_copy: '© 2026 A to Z Travels & Umrah Service. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
            footer_tag: 'கடையநல்லூர், தென்காசி மாவட்டம், தமிழ்நாடு'
        }
    };

    function getDict(lang) {
        const pageDict = (window.PAGE_TRANSLATIONS && window.PAGE_TRANSLATIONS[lang]) || {};
        return Object.assign({}, SHARED_TRANSLATIONS[lang] || SHARED_TRANSLATIONS.en, pageDict);
    }

    window.switchLanguage = function (lang) {
        if (lang !== 'en' && lang !== 'ta') lang = 'en';
        const dict = getDict(lang);
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            const key = el.getAttribute('data-i18n');
            if (Object.prototype.hasOwnProperty.call(dict, key)) {
                el.textContent = dict[key];
            }
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            const key = el.getAttribute('data-i18n-placeholder');
            if (Object.prototype.hasOwnProperty.call(dict, key)) {
                el.setAttribute('placeholder', dict[key]);
            }
        });
        document.documentElement.lang = lang;
        document.body.classList.toggle('lang-ta', lang === 'ta');
        document.body.classList.toggle('lang-en', lang === 'en');
        document.querySelectorAll('.lang-btn').forEach(function (btn) {
            const isTarget = btn.id === 'btn-' + lang;
            btn.classList.toggle('active', isTarget);
            btn.setAttribute('aria-pressed', String(isTarget));
        });
        if (typeof window.onLanguageChange === 'function') {
            window.onLanguageChange(lang);
        }
        try { localStorage.setItem('preferredLang', lang); } catch (e) {}
    };

    window.toggleMenu = function () {
        const menu = document.getElementById('mobileMenu');
        const btn = document.getElementById('menuToggle');
        const backdrop = document.getElementById('mobileBackdrop');
        if (!menu) return;
        const willOpen = !menu.classList.contains('active');
        menu.classList.toggle('active', willOpen);
        if (btn) {
            btn.classList.toggle('active', willOpen);
            btn.setAttribute('aria-expanded', String(willOpen));
        }
        if (backdrop) backdrop.classList.toggle('active', willOpen);
        document.body.style.overflow = willOpen ? 'hidden' : '';
    };

    window.closeMenu = function () {
        const menu = document.getElementById('mobileMenu');
        const btn = document.getElementById('menuToggle');
        const backdrop = document.getElementById('mobileBackdrop');
        if (menu) menu.classList.remove('active');
        if (btn) {
            btn.classList.remove('active');
            btn.setAttribute('aria-expanded', 'false');
        }
        if (backdrop) backdrop.classList.remove('active');
        document.body.style.overflow = '';
    };

    document.addEventListener('DOMContentLoaded', function () {
        // Init saved language preference
        let saved = 'en';
        try { saved = localStorage.getItem('preferredLang') || 'en'; } catch (e) {}
        window.switchLanguage(saved);

        // Close mobile drawer when clicking any link inside
        document.querySelectorAll('#mobileMenu a').forEach(function (a) {
            a.addEventListener('click', window.closeMenu);
        });

        // Accessible dropdown toggle for "More Services"
        document.querySelectorAll('.nav-dropdown').forEach(function (dd) {
            const btn = dd.querySelector('.nav-dropdown-btn');
            if (!btn) return;
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                const isOpen = dd.classList.toggle('open');
                btn.setAttribute('aria-expanded', String(isOpen));
            });
        });

        document.addEventListener('click', function () {
            document.querySelectorAll('.nav-dropdown.open').forEach(function (dd) {
                dd.classList.remove('open');
                const btn = dd.querySelector('.nav-dropdown-btn');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                window.closeMenu();
                document.querySelectorAll('.nav-dropdown.open').forEach(function (dd) {
                    dd.classList.remove('open');
                    const btn = dd.querySelector('.nav-dropdown-btn');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
                });
            }
        });
    });
})();
