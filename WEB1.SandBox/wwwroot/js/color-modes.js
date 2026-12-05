/*!
 * Color mode toggler for Bootstrap's docs (https://getbootstrap.com/)
 * Copyright 2011-2023 The Bootstrap Authors
 * Licensed under the Creative Commons Attribution 3.0 Unported License.
 */

(() => {
    'use strict'

    const getStoredTheme = () => localStorage.getItem('theme')
    const setStoredTheme = theme => localStorage.setItem('theme', theme);

    const getPreferredTheme = () => {
        const storedTheme = getStoredTheme()
        if (storedTheme) {
            return storedTheme
        }

        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }

    const setTheme = theme => {
        if (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.setAttribute('data-bs-theme', 'dark')
        } else {
            document.documentElement.setAttribute('data-bs-theme', theme)
        }
    }

    setTheme(getPreferredTheme())

    // Inicializar Modo Navideño: activo por defecto cada diciembre (1 al 31 de diciembre).
    // Si el cliente lo desactiva, se recuerda durante todo ese diciembre en localStorage por año.
    const now = new Date()
    const isDecember = now.getMonth() === 11
    let xmasMode = 'off'
    if (isDecember) {
        try {
            const saved = localStorage.getItem(`xmas-mode-${now.getFullYear()}`)
            xmasMode = saved === 'off' ? 'off' : 'on'
        } catch {
            xmasMode = 'on'
        }
    }
    document.documentElement.setAttribute('data-xmas-mode', xmasMode)

    const showActiveTheme = (theme, focus = false) => {
        const themeSwitcher = document.querySelector('#bd-theme')

        if (!themeSwitcher) {
            return
        }

        const themeSwitcherText = document.querySelector('#bd-theme-text')
        const activeThemeIcon = document.querySelector('.theme-icon-active use')
        const btnToActive = document.querySelector(`[data-bs-theme-value="${theme}"]`)
        const svgOfActiveBtn = btnToActive.querySelector('svg use').getAttribute('href')

        document.querySelectorAll('[data-bs-theme-value]').forEach(element => {
            element.classList.remove('active')
            element.setAttribute('aria-pressed', 'false')
        })

        btnToActive.classList.add('active')
        btnToActive.setAttribute('aria-pressed', 'true')
        activeThemeIcon.setAttribute('href', svgOfActiveBtn)
        const themeSwitcherLabel = `${themeSwitcherText.textContent} (${btnToActive.dataset.bsThemeValue})`
        themeSwitcher.setAttribute('aria-label', themeSwitcherLabel)

        if (focus) {
            themeSwitcher.focus()
        }
    }

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        const storedTheme = getStoredTheme()
        if (storedTheme !== 'light' && storedTheme !== 'dark') {
            setTheme(getPreferredTheme())
        }
    })

    window.addEventListener('DOMContentLoaded', () => {
        showActiveTheme(getPreferredTheme())

        document.querySelectorAll('[data-bs-theme-value]')
            .forEach(toggle => {
                toggle.addEventListener('click', () => {
                    const theme = toggle.getAttribute('data-bs-theme-value')
                    setStoredTheme(theme)
                    setTheme(theme)
                    showActiveTheme(theme, true)
                })
            })

    });


})()

function getPreferredTheme() {

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function settheme(theme) {
    const setStoredTheme = theme => localStorage.setItem('theme', theme)
   // const getStoredTheme = () => localStorage.getItem('theme')

    setStoredTheme(theme);
    if (theme === "auto")
        theme = getPreferredTheme();
    var main = document.querySelector("html");
    main.setAttribute('data-bs-theme', theme);

    return theme;
}

function isChristmasSeason() {
    // Mes 11 en JavaScript corresponde a diciembre (del 1 al 31 de diciembre)
    return new Date().getMonth() === 11;
}

function getXmasMode() {
    if (!isChristmasSeason()) {
        document.documentElement.setAttribute('data-xmas-mode', 'off');
        return false;
    }
    try {
        const key = `xmas-mode-${new Date().getFullYear()}`;
        const enabled = localStorage.getItem(key) !== 'off';
        document.documentElement.setAttribute('data-xmas-mode', enabled ? 'on' : 'off');
        return enabled;
    } catch {
        document.documentElement.setAttribute('data-xmas-mode', 'on');
        return true;
    }
}

function buildSantaSvg() {
    return `
    <svg class="xmas-santa-actor-svg" viewBox="0 0 180 170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Bolsa de regalos roja detrás del hombro -->
        <ellipse cx="142" cy="128" rx="28" ry="30" fill="#b91c1c"/>
        <ellipse cx="140" cy="125" rx="24" ry="26" fill="#dc2626"/>
        <path d="M126 102 Q140 94 154 102" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>

        <!-- Cuerpo / Traje de Santa -->
        <path d="M40 168 C42 122 56 104 90 104 C124 104 138 122 140 168 Z" fill="#dc2626"/>
        <!-- Franja blanca central del abrigo -->
        <rect x="82" y="106" width="16" height="62" rx="4" fill="#f8fafc"/>
        <!-- Cinturón negro y hebilla dorada -->
        <rect x="44" y="142" width="92" height="14" rx="3" fill="#1e293b"/>
        <rect x="78" y="139" width="24" height="20" rx="4" fill="#f59e0b" stroke="#fef08a" stroke-width="2"/>
        <rect x="84" y="144" width="12" height="10" rx="2" fill="#1e293b"/>

        <!-- Brazos levantados lanzando regalos -->
        <g class="xmas-santa-arm-left">
            <path d="M52 122 C30 112 18 96 20 78" stroke="#dc2626" stroke-width="18" stroke-linecap="round"/>
            <ellipse cx="21" cy="76" rx="11" ry="8" transform="rotate(-12 21 76)" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
            <circle cx="19" cy="64" r="10" fill="#16a34a"/>
            <circle cx="28" cy="66" r="4.5" fill="#16a34a"/>
        </g>
        <g class="xmas-santa-arm-right">
            <path d="M128 122 C150 112 162 96 160 78" stroke="#dc2626" stroke-width="18" stroke-linecap="round"/>
            <ellipse cx="159" cy="76" rx="11" ry="8" transform="rotate(12 159 76)" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
            <circle cx="161" cy="64" r="10" fill="#16a34a"/>
            <circle cx="152" cy="66" r="4.5" fill="#16a34a"/>
        </g>

        <!-- Cabeza y Gorro -->
        <path d="M52 54 C60 12 114 4 140 32 C126 36 122 45 126 54 Z" fill="#dc2626"/>
        <path d="M64 52 C70 22 108 15 132 32 C120 35 117 44 120 52 Z" fill="#ef4444" opacity="0.55"/>
        <circle cx="144" cy="36" r="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>
        <rect x="46" y="46" width="88" height="17" rx="8.5" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>

        <!-- Rostro alegre -->
        <ellipse cx="90" cy="78" rx="30" ry="25" fill="#fed7aa"/>
        <!-- Mejillas -->
        <circle cx="69" cy="82" r="6" fill="#fb7185" opacity="0.55"/>
        <circle cx="111" cy="82" r="6" fill="#fb7185" opacity="0.55"/>
        <!-- Ojos felices arqueados -->
        <path d="M73 73 Q78 67 83 73" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" fill="none"/>
        <path d="M97 73 Q102 67 107 73" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round" fill="none"/>

        <!-- Barba esponjosa -->
        <path d="M56 82 C54 114 72 128 90 128 C108 128 126 114 124 82 C114 91 102 91 90 89 C78 91 66 91 56 82 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.6"/>
        <!-- Sonrisa Ho-Ho-Ho -->
        <path d="M81 96 Q90 105 99 96 Z" fill="#dc2626"/>
        <!-- Bigote -->
        <path d="M90 84 C81 79 67 82 64 91 C74 93 84 91 90 87 C96 91 106 93 116 91 C113 82 99 79 90 84 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
        <!-- Nariz roja -->
        <circle cx="90" cy="81" r="5.5" fill="#ef4444"/>
        <circle cx="88.5" cy="79.5" r="1.6" fill="#ffffff" opacity="0.85"/>
    </svg>`;
}

function buildGiftSvg(boxColor, lidColor, ribbonColor) {
    return `
    <svg viewBox="0 0 48 48" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="8" y="19" width="32" height="23" rx="3.5" fill="${boxColor}"/>
        <rect x="5" y="13" width="38" height="8" rx="2.5" fill="${lidColor}"/>
        <rect x="21" y="13" width="6" height="29" fill="${ribbonColor}"/>
        <rect x="8" y="28" width="32" height="4.8" fill="${ribbonColor}"/>
        <path d="M24 13 C18 5 11 7 15 13 Z" fill="${ribbonColor}"/>
        <path d="M24 13 C30 5 37 7 33 13 Z" fill="${ribbonColor}"/>
        <circle cx="24" cy="13" r="2.6" fill="#fef08a"/>
    </svg>`;
}

let xmasAnimTimer = null;
let xmasRevealTimer = null;

function triggerSantaGiftTransition(onReveal) {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        onReveal();
        return;
    }

    if (xmasAnimTimer) clearTimeout(xmasAnimTimer);
    if (xmasRevealTimer) clearTimeout(xmasRevealTimer);

    const prev = document.getElementById('xmas-santa-stage');
    if (prev) prev.remove();

    const stage = document.createElement('div');
    stage.id = 'xmas-santa-stage';
    stage.className = 'xmas-santa-stage';
    stage.setAttribute('aria-hidden', 'true');

    // Santa asomándose desde abajo
    const santaWrap = document.createElement('div');
    santaWrap.className = 'xmas-santa-actor';
    santaWrap.innerHTML = buildSantaSvg();
    stage.appendChild(santaWrap);

    // Paleta festiva para los regalos lanzados
    const palettes = [
        ['#dc2626', '#ef4444', '#fbbf24'], // Rojo y dorado
        ['#16a34a', '#22c55e', '#fde047'], // Verde y amarillo
        ['#0d6efd', '#3b82f6', '#f8fafc'], // Azul y blanco
        ['#d97706', '#f59e0b', '#dc2626'], // Dorado y rojo
        ['#9333ea', '#a855f7', '#fbbf24']  // Morado y dorado
    ];

    const isMobile = window.innerWidth < 640;
    const giftCount = isMobile ? 9 : 13;
    const maxSpreadX = Math.min(window.innerWidth * 0.44, 520);
    const maxPeakY = Math.min(window.innerHeight * 0.68, 520);

    for (let i = 0; i < giftCount; i++) {
        // Distribuir en abanico desde izquierda a derecha
        const t = giftCount === 1 ? 0 : (i / (giftCount - 1)) * 2 - 1; // -1 a 1
        const jitterX = (Math.random() - 0.5) * 48;
        const targetX = t * maxSpreadX + jitterX;
        const peakY = -(maxPeakY * (0.58 + Math.random() * 0.42));
        const endY = 90 + Math.random() * 60;
        const spin = (t < 0 ? -1 : 1) * (240 + Math.random() * 260);
        const size = isMobile ? (30 + Math.random() * 12) : (36 + Math.random() * 16);
        const delay = 140 + (i % 5) * 45 + Math.random() * 35;
        const duration = 840 + Math.random() * 200;

        const giftX = document.createElement('div');
        giftX.className = 'xmas-thrown-gift-x';
        giftX.style.setProperty('--tx', `${targetX.toFixed(0)}px`);
        giftX.style.setProperty('--delay', `${delay.toFixed(0)}ms`);
        giftX.style.setProperty('--dur', `${duration.toFixed(0)}ms`);

        const giftY = document.createElement('div');
        giftY.className = 'xmas-thrown-gift-y';
        giftY.style.width = `${size.toFixed(0)}px`;
        giftY.style.height = `${size.toFixed(0)}px`;
        giftY.style.setProperty('--peak-y', `${peakY.toFixed(0)}px`);
        giftY.style.setProperty('--end-y', `${endY.toFixed(0)}px`);
        giftY.style.setProperty('--spin', `${spin.toFixed(0)}deg`);
        giftY.style.setProperty('--delay', `${delay.toFixed(0)}ms`);
        giftY.style.setProperty('--dur', `${duration.toFixed(0)}ms`);

        const pal = palettes[i % palettes.length];
        giftY.innerHTML = buildGiftSvg(pal[0], pal[1], pal[2]);

        giftX.appendChild(giftY);
        stage.appendChild(giftX);
    }

    // Estrellitas doradas acompañando el lanzamiento
    const sparkleColors = ['#fbbf24', '#ffffff', '#ef4444', '#22c55e', '#38bdf8'];
    for (let s = 0; s < 14; s++) {
        const angle = -Math.PI * (0.12 + (s / 13) * 0.76); // abanico hacia arriba
        const dist = 110 + Math.random() * 220;
        const star = document.createElement('span');
        star.className = 'xmas-gift-sparkle';
        star.style.setProperty('--dx', `${(Math.cos(angle) * dist).toFixed(0)}px`);
        star.style.setProperty('--dy', `${(Math.sin(angle) * dist).toFixed(0)}px`);
        star.style.color = sparkleColors[s % sparkleColors.length];
        star.style.animationDelay = `${(160 + Math.random() * 140).toFixed(0)}ms`;
        stage.appendChild(star);
    }

    document.body.appendChild(stage);

    // Justo cuando los regalos vuelan por el aire, revelar todos los adornos navideños
    xmasRevealTimer = setTimeout(() => {
        onReveal();
        const root = document.documentElement;
        root.classList.remove('xmas-just-enabled');
        void root.offsetWidth;
        root.classList.add('xmas-just-enabled');
    }, 280);

    // Limpiar el escenario al finalizar (~1.3s en total)
    xmasAnimTimer = setTimeout(() => {
        stage.remove();
        document.documentElement.classList.remove('xmas-just-enabled');
    }, 1350);
}

function setXmasMode(enabled) {
    if (!isChristmasSeason()) {
        document.documentElement.setAttribute('data-xmas-mode', 'off');
        return false;
    }
    const prevMode = document.documentElement.getAttribute('data-xmas-mode');
    const mode = enabled ? 'on' : 'off';
    try {
        localStorage.setItem(`xmas-mode-${new Date().getFullYear()}`, mode);
    } catch { }

    if (enabled && prevMode !== 'on') {
        triggerSantaGiftTransition(() => {
            document.documentElement.setAttribute('data-xmas-mode', 'on');
        });
    } else {
        document.documentElement.setAttribute('data-xmas-mode', mode);
    }

    return enabled;
}

