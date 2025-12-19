document.addEventListener('DOMContentLoaded', () => {
    let currentLang = localStorage.getItem('hk-lang') || 'ru';
    let currentTheme = localStorage.getItem('hk-theme') || 'dark';

    const body = document.body;
    const themeButtons = document.querySelectorAll('.theme-options button');
    const langBtn = document.getElementById('lang-btn');

    applyTheme(currentTheme);

    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentTheme = btn.getAttribute('data-theme');
            applyTheme(currentTheme);
        });
    });

    if (langBtn) {
        langBtn.onclick = () => {
            currentLang = currentLang === 'ru' ? 'en' : 'ru';
            localStorage.setItem('hk-lang', currentLang);
            updateContent(currentTheme, currentLang);
        };
    }

    function applyTheme(themeName) {
        body.classList.remove('light-theme', 'pink-theme');
        themeButtons.forEach(b => b.classList.remove('active'));
        if (themeName !== 'dark') body.classList.add(`${themeName}-theme`);
        
        const activeBtn = document.querySelector(`.theme-options button[data-theme="${themeName}"]`);
        if (activeBtn) activeBtn.classList.add('active');

        updateContent(themeName, currentLang);
        localStorage.setItem('hk-theme', themeName);
    }

    function updateContent(theme, lang) {
        // 1. Перевод навигации, футера и простых заголовков (ищет атрибуты data-ru/data-en)
        document.querySelectorAll('[data-ru]').forEach(el => {
            const translation = el.getAttribute(`data-${lang}`);
            if (translation) el.innerText = translation;
        });

        // 2. Перевод основного контента, который зависит от ТЕМЫ и ЯЗЫКА
        document.querySelectorAll('[data-dark-ru]').forEach(el => {
            const text = el.getAttribute(`data-${theme}-${lang}`);
            if (text) el.innerText = text;
        });

        // 3. Перевод картинок (меняет src в зависимости от темы)
        document.querySelectorAll('[data-dark-src]').forEach(img => {
            const src = img.getAttribute(`data-${theme}-src`);
            if (src) img.src = src;
        });

        // 4. Перевод подсказок (placeholder) в полях формы
        document.querySelectorAll('[data-placeholder-ru]').forEach(input => {
            input.placeholder = input.getAttribute(`data-placeholder-${lang}`);
        });

        // 5. Перевод текста на кнопке формы
        const submitBtn = document.getElementById('submit-btn');
        const btnTexts = {
            ru: { dark: "Отправить в бездну", light: "Вознестись к свету", pink: "Скрепить печатью" },
            en: { dark: "Send to Abyss", light: "Ascend to Light", pink: "Seal the Bond" }
        };
        if (submitBtn) submitBtn.innerText = btnTexts[lang][theme];
        
        // 6. Обновление надписи на самой кнопке переключения языка
        const langBtn = document.getElementById('lang-btn');
        if (langBtn) langBtn.innerText = lang.toUpperCase();
    }

    // --- Код мини-игры (без изменений) ---
    const trigger = document.getElementById('game-trigger');
    const modal = document.getElementById('mini-game-modal');
    const knight = document.getElementById('knight-player');
    const spike = document.getElementById('spike-obstacle');
    const scoreElement = document.getElementById('game-score');
    const exitBtn = document.getElementById('exit-game');
    let isJumping = false; let score = 0; let gameInterval;

    trigger.addEventListener('click', () => { modal.style.display = 'flex'; startGame(); });
    exitBtn.addEventListener('click', stopGame);
    window.addEventListener('keydown', (e) => { 
        if(e.key === 'Escape') stopGame(); 
        if ((e.code === 'Space' || e.code === 'ArrowUp') && modal.style.display === 'flex') jump();
    });
    function jump() {
        if (isJumping) return; isJumping = true; knight.style.top = "150px";
        setTimeout(() => { knight.style.top = "220px"; setTimeout(() => { isJumping = false; score++; scoreElement.innerText = "Score: " + score; }, 300); }, 300);
    }
    function startGame() {
        score = 0; scoreElement.innerText = "Score: 0"; spike.style.animation = "spikeMove 2s infinite linear";
        gameInterval = setInterval(() => {
            let knightTop = parseInt(window.getComputedStyle(knight).getPropertyValue("top"));
            let spikeLeft = parseInt(window.getComputedStyle(spike).getPropertyValue("left"));
            if (spikeLeft < 90 && spikeLeft > 50 && knightTop >= 220) { alert("Game Over! Score: " + score); stopGame(); }
        }, 10);
    }
    function stopGame() { modal.style.display = 'none'; spike.style.animation = "none"; clearInterval(gameInterval); }
});