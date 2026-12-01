import { useState, useEffect, useRef, useCallback } from 'react';
import styles from './HeroSliderNew.module.css';

// Default slides (e.g., your portfolio pages)
const defaultSlides = [
    {
        image: './src/images/choice-01.jpg',
        alt: 'Choice Hotel Group title image',
        title: 'Choice Hotel Group',
        subtitle: 'Website redesign',
        url: 'https://www.choicehotelgroup.ie',
        linkTitle: 'Go to Choice Hotel Group website',
    },
    // ... other default slides ...
];

const AUTO_PLAY_DELAY = 4500;

function HeroSliderNew({ slides = defaultSlides }) {
    const [slideIndex, setSlideIndex] = useState(0);
    const slideIntervalRef = useRef(null);

    const showSlide = useCallback((n) => {
        let newIndex = n;
        if (n >= slides.length) {
            newIndex = 0;
        } else if (n < 0) {
            newIndex = slides.length - 1;
        }
        setSlideIndex(newIndex);
    }, [slides.length]);

    const stopAutoSlide = () => {
        if (slideIntervalRef.current) {
            clearInterval(slideIntervalRef.current);
        }
    };

    const startAutoSlide = useCallback(() => {
        stopAutoSlide();
        slideIntervalRef.current = setInterval(() => {
            setSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
        }, AUTO_PLAY_DELAY);
    }, [slides.length]);

    const handleManualSlide = (targetIndex) => {
        showSlide(targetIndex);
        startAutoSlide();
    };

    useEffect(() => {
        startAutoSlide();
        return () => stopAutoSlide();
    }, [startAutoSlide]);

    return (
        <div
            className={`container ${styles.heroImageSlider}`}
            onMouseEnter={stopAutoSlide}
            onMouseLeave={startAutoSlide}
        >
            {slides.map((slide, index) => (
                <div
                    key={index}
                    className={`${styles.heroImageSliderImage} ${styles.fade}`}
                    style={{ display: index === slideIndex ? 'block' : 'none' }}
                >
                    <img src={slide.image} alt={slide.alt} loading="lazy" />
                    <div className={styles.heroImageSliderContent}>
                        <h2 className={styles.imageTitle}>{slide.title}</h2>
                        <h2 className={styles.imageSubtitle}>{slide.subtitle}</h2>
                        {slide.url && (
                            <a
                                className="button btn btn-primary"
                                target="_blank"
                                rel="noopener noreferrer"
                                title={slide.linkTitle}
                                href={slide.url}
                            >
                                {slide.buttonText || 'Visit website'}
                            </a>
                        )}
                    </div>
                </div>
            ))}

            <button
                id="prev"
                className={`button btn btn-primary ${styles.prevBtn}`}
                onClick={(e) => {
                    e.preventDefault();
                    handleManualSlide(slideIndex - 1);
                }}
            >
                &#10094;
            </button>

            <button
                id="next"
                className={`button btn btn-primary ${styles.nextBtn}`}
                onClick={(e) => {
                    e.preventDefault();
                    handleManualSlide(slideIndex + 1);
                }}
            >
                &#10095;
            </button>

            <div className={styles.dots}>
                {slides.map((_, index) => (
                    <span
                        key={index}
                        className={`${styles.dot} ${index === slideIndex ? styles.active : ''}`}
                        onClick={() => handleManualSlide(index)}
                    />
                ))}
            </div>
        </div>
    );
}

export default HeroSliderNew