// SPDX-FileCopyrightText: 2023 CELESTIFYX Team
// SPDX-License-Identifier: GPL-3.0-or-later

const SNOWFLAKES: readonly string[] = ['❄', '❅', '✦', '·'];

function randomBetween(min: number, max: number): number {
    return min + Math.random() * (max - min);
}

function scheduleBulbRelocation(bulb: HTMLSpanElement, bulbs: readonly HTMLSpanElement[]): void {
    window.setTimeout((): void => {
        if (!bulb.isConnected) return;

        const otherBulbs: HTMLSpanElement[] = bulbs.filter((candidate: HTMLSpanElement): boolean => candidate !== bulb);
        const otherBulb: HTMLSpanElement | undefined = otherBulbs[Math.floor(Math.random() * otherBulbs.length)];
        if (!otherBulb) return;

        const bulbX: string = bulb.style.getPropertyValue('--bulb-x');
        const otherBulbX: string = otherBulb.style.getPropertyValue('--bulb-x');

        bulb.classList.add('is-relocating');
        otherBulb.classList.add('is-relocating');
        bulb.style.setProperty('--bulb-x', otherBulbX);
        otherBulb.style.setProperty('--bulb-x', bulbX);

        window.requestAnimationFrame((): void => {
            window.requestAnimationFrame((): void => {
                bulb.classList.remove('is-relocating');
                otherBulb.classList.remove('is-relocating');

                scheduleBulbRelocation(bulb, bulbs);
            });
        });
    }, randomBetween(2200, 6500));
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

    const bulbCount: number = Math.max(6, Math.floor(window.innerWidth / 38));

    const bulbSlots: number[] = Array.from({
        length: bulbCount
    }, (_: unknown, index: number): number => index);

    for (let index: number = bulbSlots.length - 1; index > 0; index -= 1) {
        const swapIndex: number = Math.floor(Math.random() * (index + 1));

        bulbSlots[index] = (bulbSlots[swapIndex] ?? swapIndex);
        bulbSlots[swapIndex] = (bulbSlots[index] ?? index);
    }

    const bulbs: HTMLSpanElement[] = [];

    for (let index: number = 0; index < bulbCount; index += 1) {
        const slot: number = (bulbSlots[index] ?? index);
        const position: number = ((slot + randomBetween(0.4, 0.6)) / bulbCount) * 100;

        const bulb: HTMLSpanElement = document.createElement('span');
        bulb.className = 'new-year-bulb';
        bulb.setAttribute('aria-hidden', 'true');
        bulb.style.setProperty('--bulb-x', `${position.toFixed(2)}vw`);
        bulb.style.setProperty('--bulb-size', `${randomBetween(3, 4.8).toFixed(1)}px`);
        bulb.style.setProperty('--bulb-duration', `${randomBetween(1.6, 3.8).toFixed(2)}s`);
        bulb.style.setProperty('--bulb-delay', `${randomBetween(-3.8, 0).toFixed(2)}s`);

        overlay.append(bulb);
        bulbs.push(bulb);
    }

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        for (const bulb of bulbs) scheduleBulbRelocation(bulb, bulbs);
    }
}
