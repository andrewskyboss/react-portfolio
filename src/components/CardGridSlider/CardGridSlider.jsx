import { useEffect, useRef } from 'react';
import styles from './CardGridSlider.module.css';

function CardGridSlider({ cards = [], columnsClass = "col-lg-6 col-sm-12" }) {
    const containerRef = useRef(null);

    // Slideshow effect scoped safely inside React
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const slideshows = container.querySelectorAll(`.${styles.cardSlideshow}`);
        const SLIDE_INTERVAL = 3500; // 3.5 seconds
        const timers = [];

        slideshows.forEach((slideshow, cardIndex) => {
            const slides = slideshow.querySelectorAll(`.${styles.slideImg}`);
            if (slides.length <= 1) return;

            let currentIndex = 0;

            // Stagger start times so cards don't cycle in exact unison
            const timeoutId = setTimeout(() => {
                const intervalId = setInterval(() => {
                    slides[currentIndex].classList.remove(styles.active);
                    currentIndex = (currentIndex + 1) % slides.length;
                    slides[currentIndex].classList.add(styles.active);
                }, SLIDE_INTERVAL);

                timers.push(intervalId);
            }, cardIndex * 400);

            timers.push(timeoutId);
        });

        return () => {
            timers.forEach(timer => {
                clearTimeout(timer);
                clearInterval(timer);
            });
        };
    }, [cards]);

    if (!cards || cards.length === 0) return null;

    return (
        <div className={`row ${styles.imagesLinksGrid}`} ref={containerRef}>
            {cards.map((card, index) => {
                // Determine position class based on card property or alternating index
                const positionClass = card.position === 'right' ? styles.rightSide : styles.leftSide;

                return (
                    <div key={index} className={`${columnsClass} ${styles.singleCol} ${positionClass}`}>
                        <a
                            href={card.linkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={card.title}
                            className={styles.cardLink}
                        >
                            <div className={styles.cardSlideshow}>
                                {card.images && card.images.map((imgObj, imgIndex) => (
                                    <img
                                        key={imgIndex}
                                        src={imgObj.src}
                                        alt={imgObj.alt || card.title}
                                        className={`${styles.slideImg} ${imgIndex === 0 ? styles.active : ''}`}
                                        loading="lazy"
                                    />
                                ))}
                            </div>
                            <span className={styles.cardContent}>
                                <h3 className={styles.title}>{card.title}</h3>
                                {card.subtitle && <p className={styles.subtitle}>{card.subtitle}</p>}
                            </span>
                        </a>

                        {/* Project Description Box with matching left/right modifier classes */}
                        {card.description && (
                            <div className={`${styles.projectDescription} ${positionClass}`}>
                                <div className={styles.descriptionContainer}>
                                    <h4>{card.heading || "Case Study"}</h4>
                                    <p className={`${styles.descriptionBody} ${styles.smallDescription}`}>
                                        {card.description}
                                    </p>
                                    {card.buttons && card.buttons.length > 0 && (
                                        <div className={styles.descriptionBtns}>
                                            {card.buttons.map((btn, btnIdx) => (
                                                <a
                                                    key={btnIdx}
                                                    className={`button btn ${btn.variant === 'secondary' ? 'btn-secondary' : 'btn-primary'}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    href={btn.href}
                                                    title={btn.title || btn.text}
                                                >
                                                    {btn.text}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
export default CardGridSlider