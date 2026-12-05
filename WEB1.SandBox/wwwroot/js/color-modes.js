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

    // Inicializar Modo Navideño: activo por defecto al iniciar en diciembre (1 al 31 de diciembre)
    // El usuario puede desactivarlo a gusto durante la sesión desde MainLayout
    const isDecember = new Date().getMonth() === 11
    let xmasMode = 'off'
    if (isDecember) {
        try {
            // Limpiar claves antiguas persistentes para asegurar inicio activo por defecto
            localStorage.removeItem('xmas-mode')
            localStorage.removeItem(`xmas-mode-${new Date().getFullYear()}`)
            const sessionChoice = sessionStorage.getItem('xmas-mode-session')
            xmasMode = sessionChoice === 'off' ? 'off' : 'on'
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
        const enabled = sessionStorage.getItem('xmas-mode-session') !== 'off';
        document.documentElement.setAttribute('data-xmas-mode', enabled ? 'on' : 'off');
        return enabled;
    } catch {
        document.documentElement.setAttribute('data-xmas-mode', 'on');
        return true;
    }
}

function setXmasMode(enabled) {
    if (!isChristmasSeason()) {
        document.documentElement.setAttribute('data-xmas-mode', 'off');
        return false;
    }
    const mode = enabled ? 'on' : 'off';
    try {
        sessionStorage.setItem('xmas-mode-session', mode);
    } catch { }
    document.documentElement.setAttribute('data-xmas-mode', mode);
    return enabled;
}

