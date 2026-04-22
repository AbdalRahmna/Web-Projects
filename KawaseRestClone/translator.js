(function () {
    // Create Translate Element Container
    const translateDiv = document.createElement('div');
    translateDiv.id = 'google_translate_element';
    translateDiv.style.display = 'none';
    document.body.appendChild(translateDiv);

    // Create Premium Floating Button
    const langBtn = document.createElement('div');
    langBtn.id = 'custom-lang-switcher';
    langBtn.innerHTML = `
        <div class="lang-btn-main">
            <i class="fas fa-language"></i>
            <span>Translate</span>
        </div>
        <div class="lang-options">
            <div onclick="changeLanguage('ar')">العربية</div>
            <div onclick="changeLanguage('en')">English</div>
            <div onclick="changeLanguage('fr')">Français</div>
            <div onclick="changeLanguage('es')">Español</div>
            <div onclick="changeLanguage('de')">Deutsch</div>
        </div>
    `;
    document.body.appendChild(langBtn);

    // Add Styles
    const style = document.createElement('style');
    style.innerHTML = `
        #custom-lang-switcher {
            position: fixed;
            bottom: 30px;
            left: 30px;
            z-index: 9999;
            font-family: 'Cairo', sans-serif;
        }
        .lang-btn-main {
            background: linear-gradient(135deg, #ca8a04 0%, #ffd700 100%);
            color: #0f172a;
            padding: 12px 25px;
            border-radius: 50px;
            display: flex;
            align-items: center;
            gap: 10px;
            cursor: pointer;
            font-weight: 800;
            box-shadow: 0 10px 30px rgba(202, 138, 4, 0.3);
            transition: 0.3s;
        }
        .lang-btn-main:hover {
            transform: translateY(-5px);
            box-shadow: 0 15px 40px rgba(202, 138, 4, 0.5);
        }
        .lang-options {
            position: absolute;
            bottom: 70px;
            left: 0;
            background: rgba(15, 23, 42, 0.9);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 20px;
            padding: 10px;
            display: none;
            flex-direction: column;
            gap: 5px;
            min-width: 150px;
            box-shadow: 0 20px 50px rgba(0,0,0,0.5);
            animation: slideUp 0.3s ease-out;
        }
        @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
        .lang-options div {
            padding: 10px 20px;
            border-radius: 12px;
            cursor: pointer;
            transition: 0.2s;
            color: #fff;
            font-size: 0.9rem;
        }
        .lang-options div:hover {
            background: rgba(202, 138, 4, 0.2);
            color: #ca8a04;
        }
        #custom-lang-switcher:hover .lang-options {
            display: flex;
        }
        /* Hide Google Bar */
        .goog-te-banner-frame.skiptranslate { display: none !important; }
        body { top: 0px !important; }
        .goog-te-gadget { color: transparent !important; }
        .goog-te-gadget .goog-te-combo { display: none !important; }
    `;
    document.head.appendChild(style);

    // Google Translate Initialization
    window.googleTranslateElementInit = function () {
        new google.translate.TranslateElement({
            pageLanguage: 'ar',
            includedLanguages: 'en,ar,fr,es,de',
            layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false
        }, 'google_translate_element');
    };

    // Load Google Translate Script
    const script = document.createElement('script');
    script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.head.appendChild(script);

    // Language Change Function
    window.changeLanguage = function (langCode) {
        const select = document.querySelector('.goog-te-combo');
        if (select) {
            select.value = langCode;
            select.dispatchEvent(new Event('change'));
        }
    };
})();
