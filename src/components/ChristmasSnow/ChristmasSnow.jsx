import { useEffect, useMemo, useRef } from 'react';
import styles from './ChristmasSnow.module.css';

const COLOR_PRESETS = {
    white: 'rgba(255, 255, 255, 0.9)',
    silver: 'rgba(203, 213, 225, 0.72)',
    gold: 'rgba(245, 196, 81, 0.88)',
    red: 'rgba(239, 68, 68, 0.85)'
};

const SPEED_PRESETS = {
    slow: 0.55,
    medium: 1,
    fast: 1.85
};

function resolveColor(color) {
    if (!color) return COLOR_PRESETS.silver;
    const normalized = String(color).trim().toLowerCase();
    return COLOR_PRESETS[normalized] || color;
}

function resolveSpeed(speed) {
    if (typeof speed === 'number' && Number.isFinite(speed) && speed > 0) {
        return speed;
    }
    if (typeof speed === 'string') {
        return SPEED_PRESETS[speed.toLowerCase()] ?? 1;
    }
    return 1;
}

// Deterministic PRNG so particle layouts stay steady across re-renders
function createSeededRandom(seedInput) {
    let hash = 2166136261;
    const str = String(seedInput);
    for (let i = 0; i < str.length; i += 1) {
        hash ^= str.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    let state = hash >>> 0;
    return () => {
        state = (state + 0x6d2b79f5) >>> 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function ParticleGlyph({ shape }) {
    if (shape === 'stars') {
        return (
            <svg viewBox="0 0 24 24" className={styles.svg} aria-hidden="true">
                <path
                    fill="currentColor"
                    d="M12 2.2l2.92 6.08 6.68.92-4.87 4.65 1.2 6.63L12 17.25l-6.05 3.23 1.2-6.63L2.28 9.2l6.68-.92L12 2.2z"
                />
            </svg>
        );
    }

    if (shape === 'flowers') {
        return (
            <svg viewBox="0 0 24 24" className={styles.svg} aria-hidden="true">
                <circle cx="12" cy="5.5" r="3.4" fill="currentColor" />
                <circle cx="18.2" cy="10" r="3.4" fill="currentColor" />
                <circle cx="15.8" cy="17.5" r="3.4" fill="currentColor" />
                <circle cx="8.2" cy="17.5" r="3.4" fill="currentColor" />
                <circle cx="5.8" cy="10" r="3.4" fill="currentColor" />
                <circle cx="12" cy="12" r="2.5" fill="#ffffff" fillOpacity="0.7" />
            </svg>
        );
    }

    // Default: snowflakes
    return (
        <svg viewBox="0 0 24 24" className={styles.svg} aria-hidden="true">
            <path
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
                d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2L3.8 16.8M9.2 4.6L12 7.4l2.8-2.8M9.2 19.4L12 16.6l2.8 2.8M4.6 11.4l3.5.8-.9 3.5M19.4 12.6l-3.5-.8.9-3.5"
            />
        </svg>
    );
}

export default function ParticleOverlay({
    shape = 'snowflakes', // 'snowflakes' | 'stars' | 'flowers'
    count = 24,
    minSize = 10,
    maxSize = 22,
    color = 'silver', // 'white' | 'silver' | 'gold' | 'red' | custom CSS color
    opacity,
    speed = 'medium', // 'slow' | 'medium' | 'fast' | number (e.g. 1.4)
    wind = 18, // horizontal drift in px
    spin = true,
    seed = 'particle-overlay',
    autoPositionParent = true,
    respectReducedMotion = true,
    className = '',
    style = {}
}) {
    const overlayRef = useRef(null);

    useEffect(() => {
        if (!autoPositionParent) return;
        const parent = overlayRef.current?.parentElement;
        if (!parent) return;

        const computed = window.getComputedStyle(parent);
        if (computed.position === 'static') {
            const prevPosition = parent.style.position;
            parent.style.position = 'relative';
            return () => {
                parent.style.position = prevPosition;
            };
        }
        return undefined;
    }, [autoPositionParent]);

    const resolvedColor = resolveColor(color);
    const speedFactor = resolveSpeed(speed);

    const particles = useMemo(() => {
        const safeCount = Math.max(0, Math.min(250, Number(count) || 0));
        const rand = createSeededRandom(`${seed}-${shape}-${safeCount}`);
        const minPx = Math.max(4, Number(minSize) || 8);
        const maxPx = Math.max(minPx, Number(maxSize) || minPx);

        return Array.from({ length: safeCount }, (_, idx) => {
            const size = minPx + rand() * (maxPx - minPx);
            const left = rand() * 100;
            const baseDuration = 7 + rand() * 9;
            const duration = Math.max(1.8, baseDuration / speedFactor);
            const delay = -(rand() * duration);
            const driftDirection = rand() > 0.5 ? 1 : -1;
            const drift = driftDirection * (wind * (0.4 + rand() * 0.9));
            const startRotation = rand() * 360;
            const endRotation = startRotation + (rand() > 0.5 ? 180 : -180);
            const itemOpacity =
                opacity !== undefined
                    ? opacity
                    : 0.45 + rand() * 0.55;

            return {
                id: idx,
                size: `${size.toFixed(1)}px`,
                left: `${left.toFixed(2)}%`,
                duration: `${duration.toFixed(2)}s`,
                delay: `${delay.toFixed(2)}s`,
                drift: `${drift.toFixed(1)}px`,
                startRotation: `${startRotation.toFixed(0)}deg`,
                endRotation: `${endRotation.toFixed(0)}deg`,
                opacity: Number(itemOpacity).toFixed(2)
            };
        });
    }, [count, minSize, maxSize, speedFactor, wind, opacity, seed, shape]);

    if (particles.length === 0) return null;

    return (
        <div
            ref={overlayRef}
            className={`${styles.overlay} ${respectReducedMotion ? styles.respectReducedMotion : ''
                } ${className}`.trim()}
            style={{
                '--particle-color': resolvedColor,
                ...style
            }}
            aria-hidden="true"
        >
            {particles.map((p) => (
                <span
                    key={p.id}
                    className={`${styles.particle} ${spin ? styles.spin : ''}`}
                    style={{
                        width: p.size,
                        height: p.size,
                        left: p.left,
                        opacity: p.opacity,
                        '--fall-duration': p.duration,
                        '--fall-delay': p.delay,
                        '--drift-x': p.drift,
                        '--rot-start': p.startRotation,
                        '--rot-end': p.endRotation
                    }}
                >
                    <ParticleGlyph shape={shape} />
                </span>
            ))}
        </div>
    );
}
