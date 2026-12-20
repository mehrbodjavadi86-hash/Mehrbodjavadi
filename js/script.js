/* ==========================================================================
   Mehrbodjavadi – Premium Persian Portfolio
   js/script.js
   ========================================================================== */

(function () {
    'use strict';

    /* ------------------------------------------------------------
       TRANSLATIONS
       ------------------------------------------------------------ */
    const translations = {
        fa: {
            brand: 'Mehrbodjavadi',
            brandSub: 'طراح سایت مهربد جوادی',
            navHome: 'خانه',
            navAbout: 'درباره من',
            navProjects: 'پروژه‌ها',
            navSkills: 'مهارت‌ها',
            navContact: 'ارتباط با من',
            heroKicker: '✦ میراث پارسی • توسعه مدرن ✦',
            heroName: 'Mehrbod Javadi',
            heroTitle: 'طراح سایت و توسعه‌دهنده فرانت‌اند',
            heroDesc: 'ایده‌ها را به تجربه‌های دیجیتال زیبا، مدرن و کاربردی تبدیل می‌کنم.',
            ctaAbout: 'آشنایی با من',
            ctaContact: 'ارتباط با من',
            aboutKicker: 'داستان من',
            aboutTitle: 'درباره من',
            aboutP2: 'هدف من ساخت وب‌سایت‌هایی است که علاوه بر ظاهر حرفه‌ای، عملکرد مناسبی داشته باشند و تجربه کاربری لذت‌بخشی ایجاد کنند. همیشه در حال یادگیری تکنولوژی‌های جدید و ارتقای مهارت‌های خودم هستم.',
            aboutPoint1: 'طراحی رابط کاربری مدرن و مینیمال',
            aboutPoint2: 'توسعه فرانت‌اند با استانداردهای روز',
            aboutPoint3: 'ترکیب هنر پارسی با تکنولوژی',
            aboutCardCaption: 'هنر پارسی • کد مدرن',
            projectsKicker: 'نمونه کارها',
            projectsTitle: 'پروژه‌های من',
            proj1Cat: 'وب‌سایت رستوران و منوی دیجیتال',
            proj1Title: 'پیتزا آسمون',
            proj1Desc: 'وب‌سایت و منوی دیجیتال «پیتزا آسمون» با منوی کامل غذاها، دسته‌بندی‌ها، سبد خرید و ثبت سفارش آنلاین.',
            proj1Tag1: 'منوی دیجیتال',
            proj1Tag2: 'سبد خرید',
            proj1Tag3: 'سفارش آنلاین',
            proj1Tag4: 'طراحی واکنش‌گرا',
            proj1View: 'مشاهده پروژه',
            sliderPrev: 'پروژه قبلی',
            sliderNext: 'پروژه بعدی',
            skillsKicker: 'ابزارهای من',
            skillsTitle: 'مهارت‌های من',
            skillHtml: 'ساختاردهی معنایی و استاندارد وب',
            skillCss: 'طراحی واکنش‌گرا و انیمیشن‌های مدرن',
            skillJs: 'تعامل پویا و منطق سمت کلاینت',
            skillPython: 'برنامه‌نویسی، خودکارسازی و منطق',
            contactKicker: 'در ارتباط باشیم',
            contactTitle: 'ارتباط با من',
            footerDev: 'توسعه یافته توسط مهربد جوادی',
            footerCopy: '© 2026 Mehrbodjavadi – All Rights Reserved.',
            themeTitle: 'تغییر تم',
            langTitle: 'تغییر زبان'
        },
        en: {
            brand: 'Mehrbodjavadi',
            brandSub: 'Web Designer Mehrbod Javadi',
            navHome: 'Home',
            navAbout: 'About Me',
            navProjects: 'Projects',
            navSkills: 'Skills',
            navContact: 'Contact Me',
            heroKicker: '✦ Persian Heritage • Modern Development ✦',
            heroName: 'Mehrbod Javadi',
            heroTitle: 'Web Designer & Front-End Developer',
            heroDesc: 'I turn ideas into beautiful, modern, and functional digital experiences.',
            ctaAbout: 'Get to Know Me',
            ctaContact: 'Contact Me',
            aboutKicker: 'My Story',
            aboutTitle: 'About Me',
            aboutP2: 'My goal is to build websites that are not only professional in appearance but also perform well and create an enjoyable user experience. I am always learning new technologies and improving my skills.',
            aboutPoint1: 'Modern and minimal UI design',
            aboutPoint2: 'Front-end development with modern standards',
            aboutPoint3: 'Blending Persian art with technology',
            aboutCardCaption: 'Persian Art • Modern Code',
            projectsKicker: 'Selected Work',
            projectsTitle: 'My Projects',
            proj1Cat: 'Restaurant Website & Digital Menu',
            proj1Title: 'Pizza Asemoon',
            proj1Desc: 'The website and digital menu of Pizza Asemoon, with a full food menu, categories, shopping cart, and online ordering.',
            proj1Tag1: 'Digital Menu',
            proj1Tag2: 'Shopping Cart',
            proj1Tag3: 'Online Ordering',
            proj1Tag4: 'Responsive Design',
            proj1View: 'View Project',
            sliderPrev: 'Previous project',
            sliderNext: 'Next project',
            skillsKicker: 'My Tools',
            skillsTitle: 'My Skills',
            skillHtml: 'Semantic and standard web structure',
            skillCss: 'Responsive design and modern animations',
            skillJs: 'Dynamic interaction and client-side logic',
            skillPython: 'Programming, automation, and logic',
            contactKicker: 'Let’s Connect',
            contactTitle: 'Contact Me',
            footerDev: 'Developed by Mehrbod Javadi',
            footerCopy: '© 2026 Mehrbodjavadi – All Rights Reserved.',
            themeTitle: 'Toggle theme',
            langTitle: 'Switch language'
        }
    };

    /* ------------------------------------------------------------
       DOM REFS
       ------------------------------------------------------------ */
    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const header = document.getElementById('site-header');
    const hamburger = document.getElementById('hamburger');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const langToggle = document.getElementById('lang-toggle');
    const langLabel = document.getElementById('lang-label');
    const loader = document.getElementById('loader');
    const typewriterEl = document.getElementById('typewriter');

    /* ------------------------------------------------------------
       STATE
       ------------------------------------------------------------ */
    let currentLang = localStorage.getItem('mehrbod-lang') || 'fa';
    let currentTheme = localStorage.getItem('mehrbod-theme') || 'dark';

    /* ------------------------------------------------------------
       THEME
       ------------------------------------------------------------ */
    function applyTheme(theme) {
        htmlEl.setAttribute('data-theme', theme);
        currentTheme = theme;
        localStorage.setItem('mehrbod-theme', theme);
        if (theme === 'dark') {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        } else {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }

    themeToggle.addEventListener('click', () => {
        applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
        // به‌روزرسانی رنگ ذرات
        if (window.__updateParticleColors) window.__updateParticleColors();
    });

    /* ------------------------------------------------------------
       LANGUAGE
       ------------------------------------------------------------ */
    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('mehrbod-lang', lang);

        htmlEl.setAttribute('lang', lang === 'fa' ? 'fa' : 'en');
        htmlEl.setAttribute('dir', lang === 'fa' ? 'rtl' : 'ltr');

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            const key = el.getAttribute('data-i18n-aria');
            if (translations[lang] && translations[lang][key]) {
                el.setAttribute('aria-label', translations[lang][key]);
            }
        });

        langLabel.textContent = lang === 'fa' ? 'EN' : 'FA';
        langToggle.setAttribute('title', lang === 'fa' ? 'Switch to English' : 'تغییر به فارسی');

        // جهت اسلایدر با تغییر زبان عوض می‌شود
        renderSliderDots();
        updateSlider();

        startTypewriter();
    }

    langToggle.addEventListener('click', () => {
        applyLanguage(currentLang === 'fa' ? 'en' : 'fa');
    });

    /* ------------------------------------------------------------
       MOBILE NAV
       ------------------------------------------------------------ */
    function closeNav() {
        mainNav.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
    }

    hamburger.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        hamburger.classList.toggle('open', isOpen);
        hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', closeNav);
    });

    document.addEventListener('click', (e) => {
        if (
            mainNav.classList.contains('open') &&
            !mainNav.contains(e.target) &&
            !hamburger.contains(e.target)
        ) {
            closeNav();
        }
    });

    /* ------------------------------------------------------------
       HEADER SCROLL
       ------------------------------------------------------------ */
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });

    /* ------------------------------------------------------------
       ACTIVE NAV LINK
       ------------------------------------------------------------ */
    const sections = document.querySelectorAll('section[id]');
    const navObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    navLinks.forEach((l) => {
                        l.classList.toggle('active', l.getAttribute('href') === `#${id}`);
                    });
                }
            });
        },
        { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => navObserver.observe(s));

    /* ------------------------------------------------------------
       REVEAL
       ------------------------------------------------------------ */
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    /* ------------------------------------------------------------
       TYPEWRITER — نسخه اصلاح‌شده برای iOS
       متن در یک <span> مجزا درج می‌شود تا فونت به درستی اعمال شود
       ------------------------------------------------------------ */
    let typewriterTimer = null;

    function startTypewriter() {
        if (!typewriterEl) return;
        if (typewriterTimer) clearInterval(typewriterTimer);

        const faText = typewriterEl.getAttribute('data-typewriter-fa') || '';
        const enText = typewriterEl.getAttribute('data-typewriter-en') || '';
        const text = currentLang === 'fa' ? faText : enText;

        // ساخت ساختار داخلی: span متن + span کرسر
        typewriterEl.innerHTML = '<span class="tw-text"></span><span class="cursor"></span>';
        const textSpan = typewriterEl.querySelector('.tw-text');

        // اعمال صریح فونت روی span متن (حل مشکل iOS)
        if (currentLang === 'fa') {
            textSpan.style.fontFamily = "'Vazirmatn', 'Vazir', 'Segoe UI', Tahoma, sans-serif";
        } else {
            textSpan.style.fontFamily = "'Outfit', 'Vazirmatn', sans-serif";
        }
        textSpan.style.fontSize = 'inherit';
        textSpan.style.fontWeight = 'inherit';
        textSpan.style.lineHeight = 'inherit';

        let i = 0;
        const speed = 18;

        typewriterTimer = setInterval(() => {
            if (i >= text.length) {
                clearInterval(typewriterTimer);
                return;
            }
            // استفاده از textContent (سازگار با iOS)
            textSpan.textContent += text.charAt(i);
            i++;
        }, speed);
    }

    setTimeout(startTypewriter, 900);

    /* ------------------------------------------------------------
       LOADER
       ------------------------------------------------------------ */
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            bodyEl.classList.add('loaded');
        }, 650);
    });

    /* ------------------------------------------------------------
       PARTICLES CANVAS
       ------------------------------------------------------------ */
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId = null;
    let width = 0;
    let height = 0;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    function getThemeColors() {
        const isLight = htmlEl.getAttribute('data-theme') === 'light';
        return {
            dot: isLight ? 'rgba(42, 77, 155, 0.38)' : 'rgba(212, 175, 55, 0.42)',
            glow: isLight ? 'rgba(42, 77, 155, 0.10)' : 'rgba(212, 175, 55, 0.14)',
            line: isLight ? 'rgba(42, 77, 155, 0.10)' : 'rgba(212, 175, 55, 0.12)'
        };
    }

    let themeColors = getThemeColors();
    window.__updateParticleColors = () => { themeColors = getThemeColors(); };

    function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * DPR;
        canvas.height = height * DPR;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        createParticles();
    }

    function createParticles() {
        const count = Math.min(Math.floor((width * height) / 26000), 70);
        particles = [];
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 1.6 + 0.5,
                vx: (Math.random() - 0.5) * 0.22,
                vy: (Math.random() - 0.5) * 0.22,
                a: Math.random() * Math.PI * 2,
                pulse: Math.random() * 0.02 + 0.008
            });
        }
    }

    function drawParticles() {
        ctx.clearRect(0, 0, width, height);

        const grad = ctx.createRadialGradient(
            width * 0.5, height * 0.35, 0,
            width * 0.5, height * 0.35, Math.max(width, height) * 0.7
        );
        grad.addColorStop(0, themeColors.glow);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.a += p.pulse;

            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;

            const alpha = 0.55 + Math.sin(p.a) * 0.35;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = themeColors.dot;
            ctx.globalAlpha = alpha;
            ctx.fill();
            ctx.globalAlpha = 1;

            for (let j = i + 1; j < particles.length; j++) {
                const q = particles[j];
                const dx = p.x - q.x;
                const dy = p.y - q.y;
                const dist = Math.hypot(dx, dy);
                if (dist < 130) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(q.x, q.y);
                    ctx.strokeStyle = themeColors.line;
                    ctx.globalAlpha = (1 - dist / 130) * 0.55;
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                    ctx.globalAlpha = 1;
                }
            }
        }

        animId = requestAnimationFrame(drawParticles);
    }

    function startParticles() {
        resizeCanvas();
        if (!animId) animId = requestAnimationFrame(drawParticles);
    }

    window.addEventListener('resize', () => {
        cancelAnimationFrame(animId);
        animId = null;
        startParticles();
    });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            cancelAnimationFrame(animId);
            animId = null;
        } else {
            startParticles();
        }
    });

    /* ------------------------------------------------------------
       PROJECTS SLIDER
       ------------------------------------------------------------ */
    const projectsSlider = document.getElementById('projects-slider');
    const sliderTrack = document.getElementById('slider-track');
    const sliderPrev = document.getElementById('slider-prev');
    const sliderNext = document.getElementById('slider-next');
    const sliderDots = document.getElementById('slider-dots');
    let sliderIndex = 0;
    let sliderTimer = null;

    function getSliderSlides() {
        return sliderTrack ? Array.from(sliderTrack.children) : [];
    }

    function renderSliderDots() {
        if (!sliderDots) return;
        const slides = getSliderSlides();
        sliderDots.innerHTML = '';
        slides.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'slider-dot' + (i === sliderIndex ? ' active' : '');
            dot.setAttribute('aria-label', (currentLang === 'fa' ? 'پروژه ' : 'Project ') + (i + 1));
            dot.addEventListener('click', () => goToSlide(i, true));
            sliderDots.appendChild(dot);
        });
    }

    function updateSlider() {
        if (!projectsSlider || !sliderTrack) return;
        const slides = getSliderSlides();
        if (!slides.length) return;
        const isRtl = htmlEl.getAttribute('dir') !== 'ltr';
        sliderTrack.style.transform = `translateX(${(isRtl ? 1 : -1) * sliderIndex * 100}%)`;
        if (sliderDots) {
            sliderDots.querySelectorAll('.slider-dot').forEach((dot, i) => {
                dot.classList.toggle('active', i === sliderIndex);
            });
        }
    }

    function goToSlide(index, userAction) {
        const slides = getSliderSlides();
        if (!slides.length) return;
        sliderIndex = (index + slides.length) % slides.length;
        updateSlider();
        if (userAction) restartSliderAutoplay();
    }

    function stopSliderAutoplay() {
        if (sliderTimer) {
            clearInterval(sliderTimer);
            sliderTimer = null;
        }
    }

    function restartSliderAutoplay() {
        stopSliderAutoplay();
        const slides = getSliderSlides();
        if (slides.length <= 1) return;
        sliderTimer = setInterval(() => goToSlide(sliderIndex + 1), 6500);
    }

    function initSlider() {
        if (!projectsSlider || !sliderTrack) return;
        const slides = getSliderSlides();
        projectsSlider.classList.toggle('is-single', slides.length <= 1);
        renderSliderDots();
        updateSlider();

        if (sliderPrev) sliderPrev.addEventListener('click', () => goToSlide(sliderIndex - 1, true));
        if (sliderNext) sliderNext.addEventListener('click', () => goToSlide(sliderIndex + 1, true));

        projectsSlider.addEventListener('mouseenter', stopSliderAutoplay);
        projectsSlider.addEventListener('mouseleave', restartSliderAutoplay);
        projectsSlider.addEventListener('focusin', stopSliderAutoplay);
        projectsSlider.addEventListener('focusout', restartSliderAutoplay);

        // کشیدن با لمس (Swipe)
        let startX = null;
        sliderTrack.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            stopSliderAutoplay();
        }, { passive: true });
        sliderTrack.addEventListener('touchend', (e) => {
            if (startX === null) return;
            const dx = e.changedTouches[0].clientX - startX;
            startX = null;
            if (Math.abs(dx) >= 45) {
                const isRtl = htmlEl.getAttribute('dir') !== 'ltr';
                const forward = isRtl ? dx > 0 : dx < 0;
                goToSlide(sliderIndex + (forward ? 1 : -1), true);
            } else {
                restartSliderAutoplay();
            }
        }, { passive: true });

        restartSliderAutoplay();
    }

    /* ------------------------------------------------------------
       INIT
       ------------------------------------------------------------ */
    function init() {
        applyTheme(currentTheme);
        applyLanguage(currentLang);
        startParticles();
        initSlider();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
