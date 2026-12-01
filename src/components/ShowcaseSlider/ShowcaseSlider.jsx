import { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import styles from './ShowcaseSlider.module.css';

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

function getVisibleCountForWidth(width, { desktop, tablet, mobile }) {
    if (width <= 767) return mobile;
    if (width <= 991) return tablet;
    return desktop;
}

export default function ShowcaseSlider({
    items = [],
    visibleDesktop = 4,
    visibleTablet = 2,
    visibleMobile = 1,
    slideStep = 'page', // 'page' (slides by visibleCount) | number (e.g., 1)
    autoPlay = false,
    autoPlayInterval = 4000,
    direction = 'left', // 'left' (advances forward) | 'right' (advances backward)
    loop = true,
    showArrows = true,
    showDots = true,
    zoomOnHover = true,
    aspectRatio = '16 / 10', // e.g. '16 / 10', '4 / 3', '1 / 1', or 'auto'
    gap = '1.25rem',
    backgroundImage,
    overlayColor,
    backgroundSvg = null, // Optional JSX <svg>...</svg> rendered as decorative background
    fullWidth = false,
    className = '',
    containerClassName = '',
    cardClassName = '',
    mediaClassName = '',
    ariaLabel = 'Showcase Slider'
}) {
    const counts = useMemo(
        () => ({
            desktop: Math.max(1, visibleDesktop),
            tablet: Math.max(1, visibleTablet),
            mobile: Math.max(1, visibleMobile)
        }),
        [visibleDesktop, visibleTablet, visibleMobile]
    );

    const [visibleCount, setVisibleCount] = useState(() =>
        typeof window !== 'undefined'
            ? getVisibleCountForWidth(window.innerWidth, counts)
            : counts.desktop
    );
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Sync visibleCount on viewport resize
    useEffect(() => {
        const handleResize = () => {
            setVisibleCount(getVisibleCountForWidth(window.innerWidth, counts));
        };

        handleResize();
        window.addEventListener('resize', handleResize, { passive: true });
        return () => window.removeEventListener('resize', handleResize);
    }, [counts]);

    const totalItems = items.length;
    const isSliderActive = totalItems > visibleCount;
    const maxIndex = Math.max(0, totalItems - visibleCount);
    const safeIndex = isSliderActive ? Math.min(currentIndex, maxIndex) : 0;

    const stepSize =
        slideStep === 'page'
            ? visibleCount
            : Math.max(1, Number(slideStep) || 1);

    const goNext = useCallback(() => {
        if (!isSliderActive) return;
        setCurrentIndex((prev) => {
            const clampedPrev = Math.min(prev, maxIndex);
            if (clampedPrev >= maxIndex) {
                return loop ? 0 : maxIndex;
            }
            return Math.min(clampedPrev + stepSize, maxIndex);
        });
    }, [isSliderActive, maxIndex, loop, stepSize]);

    const goPrev = useCallback(() => {
        if (!isSliderActive) return;
        setCurrentIndex((prev) => {
            const clampedPrev = Math.min(prev, maxIndex);
            if (clampedPrev <= 0) {
                return loop ? maxIndex : 0;
            }
            return Math.max(clampedPrev - stepSize, 0);
        });
    }, [isSliderActive, maxIndex, loop, stepSize]);

    // Auto-slide timer (pauses on hover/focus)
    useEffect(() => {
        if (!autoPlay || !isSliderActive || isPaused) return;

        const timer = window.setInterval(() => {
            if (direction === 'right') {
                goPrev();
            } else {
                goNext();
            }
        }, Math.max(1200, autoPlayInterval));

        return () => window.clearInterval(timer);
    }, [autoPlay, isSliderActive, isPaused, direction, autoPlayInterval, goNext, goPrev]);

    if (!items || totalItems === 0) return null;

    const sectionStyle = {
        ...(backgroundImage
            ? {
                backgroundImage: `url(${resolveMediaSrc(backgroundImage)})`,
                '--showcase-overlay': overlayColor || 'rgba(0, 0, 0, 0.45)'
            }
            : {}),
        '--visible-count': visibleCount,
        '--showcase-gap': gap,
        '--card-aspect': aspectRatio
    };

    // Percentage offset per item slot
    const translatePercent = (safeIndex * 100) / visibleCount;

    // Pagination dots calculation
    const totalPages = isSliderActive
        ? Math.ceil((totalItems - visibleCount) / stepSize) + 1
        : 1;
    const activePage = isSliderActive
        ? Math.min(totalPages - 1, Math.round(safeIndex / stepSize))
        : 0;

    return (
        <section
            className={`${styles.showcaseSection} ${backgroundImage ? styles.hasBgImage : ''
                } ${className}`.trim()}
            style={sectionStyle}
            aria-label={ariaLabel}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
        >
            {/* Optional decorative SVG graphic background */}
            {backgroundSvg && (
                <div className={styles.svgBackdrop} aria-hidden="true">
                    {backgroundSvg}
                </div>
            )}

            <div
                className={`${fullWidth ? 'container-fluid' : 'container'} ${styles.innerContainer
                    } ${containerClassName}`.trim()}
            >
                <div className={styles.sliderControlsWrapper}>
                    {isSliderActive && showArrows && (
                        <button
                            type="button"
                            className={`${styles.arrowBtn} ${styles.arrowPrev}`}
                            onClick={goPrev}
                            disabled={!loop && safeIndex === 0}
                            aria-label="Previous items"
                        >
                            &#8249;
                        </button>
                    )}

                    <div className={styles.viewport}>
                        <div
                            className={`${styles.track} ${!isSliderActive ? styles.staticTrack : ''
                                }`}
                            style={
                                isSliderActive
                                    ? { transform: `translate3d(-${translatePercent}%, 0, 0)` }
                                    : undefined
                            }
                        >
                            {items.map((item, index) => {
                                const imgSrc = resolveMediaSrc(item.image);
                                const hasHoverDetails = Boolean(item.description || item.extraText);
                                const cardZoom =
                                    item.zoomOnHover !== undefined ? item.zoomOnHover : zoomOnHover;

                                const cardInner = (
                                    <article
                                        className={`${styles.card} ${cardZoom ? styles.zoomEnabled : ''
                                            } ${item.isLogo ? styles.logoCard : ''} ${item.cardClassName || ''
                                            } ${cardClassName}`.trim()}
                                    >
                                        <div
                                            className={styles.mediaBox}
                                            style={
                                                item.aspectRatio
                                                    ? { '--card-aspect': item.aspectRatio }
                                                    : undefined
                                            }
                                        >
                                            {imgSrc && (
                                                <img
                                                    src={imgSrc}
                                                    alt={item.alt || item.title || `Showcase item ${index + 1}`}
                                                    className={`${styles.media} ${item.isLogo ? styles.logoMedia : ''
                                                        } ${mediaClassName}`.trim()}
                                                    loading="lazy"
                                                />
                                            )}

                                            {/* Title over image/logo */}
                                            {item.title && (
                                                <div className={styles.titleOverlay}>
                                                    <h3 className={styles.cardTitle}>{item.title}</h3>
                                                </div>
                                            )}

                                            {/* Hover reveal description / additional text */}
                                            {hasHoverDetails && (
                                                <div className={styles.hoverOverlay}>
                                                    {item.title && (
                                                        <h4 className={styles.hoverTitle}>{item.title}</h4>
                                                    )}
                                                    {item.description && (
                                                        <p className={styles.hoverDescription}>
                                                            {item.description}
                                                        </p>
                                                    )}
                                                    {item.extraText && (
                                                        <span className={styles.hoverExtra}>{item.extraText}</span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </article>
                                );

                                // Internal route link
                                if (item.to) {
                                    return (
                                        <div key={item.id || index} className={styles.slideSlot}>
                                            <Link
                                                to={item.to}
                                                className={styles.cardLink}
                                                aria-label={item.title || `View item ${index + 1}`}
                                            >
                                                {cardInner}
                                            </Link>
                                        </div>
                                    );
                                }

                                // External link
                                if (item.href) {
                                    const isBlank =
                                        String(item.target || '_blank').toLowerCase() === '_blank';
                                    return (
                                        <div key={item.id || index} className={styles.slideSlot}>
                                            <a
                                                href={item.href}
                                                target={isBlank ? '_blank' : item.target}
                                                rel={isBlank ? 'noopener noreferrer' : undefined}
                                                className={styles.cardLink}
                                                aria-label={item.title || `Open ${item.href}`}
                                            >
                                                {cardInner}
                                            </a>
                                        </div>
                                    );
                                }

                                // Non-clickable showcase card
                                return (
                                    <div key={item.id || index} className={styles.slideSlot}>
                                        {cardInner}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {isSliderActive && showArrows && (
                        <button
                            type="button"
                            className={`${styles.arrowBtn} ${styles.arrowNext}`}
                            onClick={goNext}
                            disabled={!loop && safeIndex >= maxIndex}
                            aria-label="Next items"
                        >
                            &#8250;
                        </button>
                    )}
                </div>

                {/* Optional pagination dots */}
                {isSliderActive && showDots && totalPages > 1 && (
                    <div className={styles.dotsRow} role="tablist" aria-label="Slider pages">
                        {Array.from({ length: totalPages }).map((_, pageIdx) => {
                            const targetIndex = Math.min(pageIdx * stepSize, maxIndex);
                            const isActive = pageIdx === activePage;
                            return (
                                <button
                                    key={pageIdx}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    aria-label={`Go to slide group ${pageIdx + 1}`}
                                    className={`${styles.dot} ${isActive ? styles.dotActive : ''}`}
                                    onClick={() => setCurrentIndex(targetIndex)}
                                />
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
}