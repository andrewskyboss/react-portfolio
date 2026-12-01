import { useState, useRef, useCallback, useEffect } from 'react';
import styles from './BeforeAfterSlider.module.css';

function resolveMediaSrc(src) {
    if (!src) return '';
    if (
        src.startsWith('http') ||
        src.startsWith('data:') ||
        src.startsWith(import.meta.env.BASE_URL)
    ) {
        return src;
    }
    return `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`;
}

export default function BeforeAfterSlider({
    beforeImage,
    afterImage,
    beforeLabel = 'Before',
    afterLabel = 'After',
    showLabels = true,
    showDivider = true,
    initialPosition = 50,
    maxHeightVh = 80,
    className = ''
}) {
    const clampedInitial = Math.min(100, Math.max(0, initialPosition));
    const [position, setPosition] = useState(clampedInitial);
    const [isDragging, setIsDragging] = useState(false);

    const stageRef = useRef(null);
    const beforePaneRef = useRef(null);
    const afterPaneRef = useRef(null);
    const isSyncingScrollRef = useRef(false);

    const updatePositionFromClientX = useCallback((clientX) => {
        if (!stageRef.current) return;
        const rect = stageRef.current.getBoundingClientRect();
        if (rect.width <= 0) return;

        const rawPercent = ((clientX - rect.left) / rect.width) * 100;
        const nextPercent = Math.min(100, Math.max(0, rawPercent));
        setPosition(nextPercent);
    }, []);

    const handlePointerDown = (e) => {
        if (!showDivider) return;
        e.preventDefault();
        e.currentTarget.setPointerCapture?.(e.pointerId);
        setIsDragging(true);
        updatePositionFromClientX(e.clientX);
    };

    const handlePointerMove = (e) => {
        if (!isDragging || !showDivider) return;
        updatePositionFromClientX(e.clientX);
    };

    const stopDragging = useCallback(() => {
        setIsDragging(false);
    }, []);

    useEffect(() => {
        if (!isDragging) return;
        window.addEventListener('pointerup', stopDragging);
        window.addEventListener('pointercancel', stopDragging);
        return () => {
            window.removeEventListener('pointerup', stopDragging);
            window.removeEventListener('pointercancel', stopDragging);
        };
    }, [isDragging, stopDragging]);

    const handleKeyDown = (e) => {
        if (!showDivider) return;
        const step = e.shiftKey ? 10 : 2;
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            setPosition((prev) => Math.max(0, prev - step));
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            setPosition((prev) => Math.min(100, prev + step));
        }
    };

    const handleBeforeScroll = (e) => {
        if (isSyncingScrollRef.current) {
            isSyncingScrollRef.current = false;
            return;
        }
        const targetEl = afterPaneRef.current;
        if (!targetEl) return;
        isSyncingScrollRef.current = true;
        targetEl.scrollTop = e.currentTarget.scrollTop;
    };

    const handleAfterScroll = (e) => {
        if (isSyncingScrollRef.current) {
            isSyncingScrollRef.current = false;
            return;
        }
        const targetEl = beforePaneRef.current;
        if (!targetEl) return;
        isSyncingScrollRef.current = true;
        targetEl.scrollTop = e.currentTarget.scrollTop;
    };

    if (!beforeImage?.src || !afterImage?.src) return null;

    const safeMaxVh = Math.min(80, Math.max(20, maxHeightVh));
    const beforeSrc = resolveMediaSrc(beforeImage.src);
    const afterSrc = resolveMediaSrc(afterImage.src);

    return (
        <div
            className={`${styles.wrapper} ${className}`.trim()}
            style={{ '--ba-max-height': `${safeMaxVh}vh` }}
        >
            <div
                ref={stageRef}
                className={`${styles.stage} ${isDragging ? styles.dragging : ''}`}
            >
                {/* Base Layer: AFTER image (visible on the right of the divider) */}
                <div
                    ref={afterPaneRef}
                    onScroll={handleAfterScroll}
                    className={styles.scrollPane}
                >
                    <img
                        src={afterSrc}
                        alt={afterImage.alt || afterLabel}
                        className={styles.mediaImage}
                        draggable={false}
                    />
                </div>

                {/* Clipped Layer: BEFORE image (visible on the left of the divider) */}
                <div
                    className={styles.beforeClipLayer}
                    style={{
                        clipPath: `inset(0 ${100 - position}% 0 0)`
                    }}
                >
                    <div
                        ref={beforePaneRef}
                        onScroll={handleBeforeScroll}
                        className={styles.scrollPane}
                    >
                        <img
                            src={beforeSrc}
                            alt={beforeImage.alt || beforeLabel}
                            className={styles.mediaImage}
                            draggable={false}
                        />
                    </div>
                </div>

                {/* Corner Signatures */}
                {showLabels && (
                    <>
                        {beforeLabel && (
                            <span className={`${styles.badge} ${styles.badgeLeft}`}>
                                {beforeLabel}
                            </span>
                        )}
                        {afterLabel && (
                            <span className={`${styles.badge} ${styles.badgeRight}`}>
                                {afterLabel}
                            </span>
                        )}
                    </>
                )}

                {/* Optional Draggable Vertical Divider Line */}
                {showDivider && (
                    <div
                        role="slider"
                        tabIndex={0}
                        aria-label="Before and after comparison divider"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={Math.round(position)}
                        className={styles.divider}
                        style={{ left: `${position}%` }}
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onKeyDown={handleKeyDown}
                    >
                        <div className={styles.dividerLine} />
                        <div className={styles.dividerHandle} aria-hidden="true">
                            <span className={styles.arrows}>&#8596;</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}