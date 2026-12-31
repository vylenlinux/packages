// SPDX-FileCopyrightText: 2023 CELESTIFYX Team
// SPDX-License-Identifier: GPL-3.0-or-later

const SNOWFLAKES: readonly string[] = [
    '❄', '❅',
    '✦', '·'
];

function randomBetween(min: number, max: number): number {
    return min + Math.random() * (max - min);
}

export function initializeNewYearDecorations(): void {
    if (document.documentElement.getAttribute('data-season') !== 'new-year') return;

    const overlay: HTMLElement | null = document.querySelector<HTMLElement>('.new-year-overlay');
    if (!overlay || overlay.childElementCount > 0) return;

    const flakeCount: number = (window.matchMedia('(max-width: 640px)').matches ? 18 : 36);

    for (let index: number = 0; index < flakeCount; index += 1) {
        const duration: number = randomBetween(14, 34);

        const flake: HTMLSpanElement = document.createElement('span');
        flake.className = 'new-year-flake';
        flake.textContent = (SNOWFLAKES[Math.floor(Math.random() * SNOWFLAKES.length)] ?? '❄');
        flake.setAttribute('aria-hidden', 'true');
        flake.style.setProperty('--flake-x', `${randomBetween(0, 100).toFixed(2)}vw`);
        flake.style.setProperty('--flake-y', `${randomBetween(0, 100).toFixed(2)}vh`);
        flake.style.setProperty('--flake-size', `${randomBetween(8, 17).toFixed(1)}px`);
        flake.style.setProperty('--flake-opacity', randomBetween(0.28, 0.72).toFixed(2));
        flake.style.setProperty('--fall-duration', `${duration.toFixed(2)}s`);
        flake.style.setProperty('--fall-delay', `${randomBetween(-duration, 0).toFixed(2)}s`);
        flake.style.setProperty('--fall-drift', `${randomBetween(-100, 100).toFixed(0)}px`);
        flake.style.setProperty('--flake-spin', `${randomBetween(180, 720).toFixed(0)}deg`);

        overlay.append(flake);
    }
}
