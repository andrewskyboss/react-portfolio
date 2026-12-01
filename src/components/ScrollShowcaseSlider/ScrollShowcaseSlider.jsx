import { useEffect, useRef, useState } from 'react';
import styles from './ScrollShowcaseSlider.module.css';

export default function ScrollShowcaseSlider({
    topRow = [],
    bottomRow = [],
    backgroundImage = '', // Optional background image for the entire section
    className = ''      // Optional custom wrapper classes
}) {
    const sectionRef = useRef(null);
    const wrapperRef = useRef(null);
    const topRowRef = useRef(null);
    const bottomRowRef = useRef(null);

    // State for the expanded modal preview
    const [activeModalItem, setActiveModalItem] = useState(null);

    // -------------------------------------------------------------
    // DESKTOP: Scroll-Driven Lerp Motion & MOBILE: Touch Scroll
    // -------------------------------------------------------------
    useEffect(() => {
        const section = sectionRef.current;
        const topEl = topRowRef.current;
        const bottomEl = bottomRowRef.current;

        if (!section || !topEl || !bottomEl) return;

        let currentTopX = 0;
        let targetTopX = 0;
        let currentBottomX = 0;
        let targetBottomX = 0;
        const ease = 0.08;
        let isAnimating = false;
        let isMobile = window.innerWidth < 992;

        const calculateTargets = () => {
            if (isMobile) return;

            const rect = section.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            const windowWidth = window.innerWidth;
            const totalVisibleDistance = rect.height + windowHeight;

            if (totalVisibleDistance <= 0) return;

            let progress = (windowHeight - rect.top) / totalVisibleDistance;
            progress = Math.max(0, Math.min(1, progress));

            const topStart = windowWidth;
            const topEnd = -topEl.scrollWidth;
            targetTopX = topStart + progress * (topEnd - topStart);

            const bottomStart = -bottomEl.scrollWidth;
            const bottomEnd = windowWidth;
            targetBottomX = bottomStart + progress * (bottomEnd - bottomStart);

            if (!isAnimating) {
                isAnimating = true;
                requestAnimationFrame(render);
            }
        };

        const render = () => {
            if (isMobile) return;

            currentTopX += (targetTopX - currentTopX) * ease;
            currentBottomX += (targetBottomX - currentBottomX) * ease;

            topEl.style.transform = `translate3d(${currentTopX.toFixed(2)}px, 0, 0)`;
            bottomEl.style.transform = `translate3d(${currentBottomX.toFixed(2)}px, 0, 0)`;

            const topDelta = Math.abs(targetTopX - currentTopX);
            const bottomDelta = Math.abs(targetBottomX - currentBottomX);

            if (topDelta > 0.1 || bottomDelta > 0.1) {
                requestAnimationFrame(render);
            } else {
                isAnimating = false;
            }
        };

        const handleResize = () => {
            const wasMobile = isMobile;
            isMobile = window.innerWidth < 992;

            if (isMobile) {
                topEl.style.transform = '';
                bottomEl.style.transform = '';
                isAnimating = false;
            } else {
                if (wasMobile !== isMobile && wrapperRef.current) {
                    wrapperRef.current.scrollLeft = 0;
                }
                calculateTargets();
            }
        };

        window.addEventListener('scroll', calculateTargets, { passive: true });
        window.addEventListener('resize', handleResize, { passive: true });
        handleResize();

        return () => {
            window.removeEventListener('scroll', calculateTargets);
            window.removeEventListener('resize', handleResize);
        };
    }, [topRow, bottomRow]);

    // Mobile arrow navigation
    const scrollMobile = (direction) => {
        const wrapper = wrapperRef.current;
        if (!wrapper) return;
        const tile = wrapper.querySelector(`.${styles.hotelTile}`);
        if (!tile) return;

        const slideWidth = tile.offsetWidth + 16;
        const scrollAmount = direction === 'next' ? slideWidth : -slideWidth;
        wrapper.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    };

    return (
        <div
            ref={sectionRef}
            className={`${styles.hotelScrollSection} ${className}`}
            style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined}
        >
            <div className={styles.hotelScrollSticky}>
                <div ref={wrapperRef} className={styles.hotelScrollWrapper}>

                    {/* Top Row */}
                    <div ref={topRowRef} className={`${styles.hotelRow} ${styles.hotelRowTop}`}>
                        {topRow.map((item, index) => (
                            <div
                                key={index}
                                className={styles.hotelTile}
                                onClick={() => setActiveModalItem(item)}
                                title={item.title}
                                role="button"
                                tabIndex={0}
                            >
                                <img src={item.imgSrc} alt={item.alt || item.title} loading="lazy" />
                                <div className={styles.hotelTileOverlay}>
                                    <h3 className={styles.hotelTileTitle}>{item.title}</h3>
                                    <p className={styles.hotelTileDesc}>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom Row */}
                    <div ref={bottomRowRef} className={`${styles.hotelRow} ${styles.hotelRowBottom}`}>
                        {bottomRow.map((item, index) => (
                            <div
                                key={index}
                                className={styles.hotelTile}
                                onClick={() => setActiveModalItem(item)}
                                title={item.title}
                                role="button"
                                tabIndex={0}
                            >
                                <img src={item.imgSrc} alt={item.alt || item.title} loading="lazy" />
                                <div className={styles.hotelTileOverlay}>
                                    <h3 className={styles.hotelTileTitle}>{item.title}</h3>
                                    <p className={styles.hotelTileDesc}>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Mobile Navigation Controls */}
                    <div className={styles.hotelMobileControls}>
                        <button
                            className={`${styles.hotelNavBtn} ${styles.prevBtn}`}
                            onClick={(e) => { e.stopPropagation(); scrollMobile('prev'); }}
                            aria-label="Previous Slide"
                        >
                            &larr;
                        </button>
                        <button
                            className={`${styles.hotelNavBtn} ${styles.nextBtn}`}
                            onClick={(e) => { e.stopPropagation(); scrollMobile('next'); }}
                            aria-label="Next Slide"
                        >
                            &rarr;
                        </button>
                    </div>

                </div>
            </div>

            {/* -------------------------------------------------------------
          Interactive Expanded Modal Preview
         ------------------------------------------------------------- */}
            {activeModalItem && (
                <div className={styles.modalBackdrop} onClick={() => setActiveModalItem(null)}>
                    <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                        <button
                            className={styles.modalCloseBtn}
                            onClick={() => setActiveModalItem(null)}
                            aria-label="Close preview"
                        >
                            &times;
                        </button>

                        <div className={styles.modalImageWrapper}>
                            <img src={activeModalItem.imgSrc} alt={activeModalItem.alt || activeModalItem.title} />
                        </div>

                        <div className={styles.modalBody}>
                            <h2>{activeModalItem.title}</h2>
                            <p>{activeModalItem.description}</p>

                            {/* Action buttons configured per item */}
                            {activeModalItem.buttons && activeModalItem.buttons.length > 0 && (
                                <div className={styles.modalButtonGroup}>
                                    {activeModalItem.buttons.map((btn, btnIdx) => (
                                        <a
                                            key={btnIdx}
                                            href={btn.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={btn.className || "btn btn-primary"}
                                        >
                                            {btn.text}
                                        </a>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}