import { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import styles from './VisualJourneyBoard.module.css';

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

// Default asymmetric 12-column rhythm for "editorial" mode
function getEditorialSpan(index, total) {
    if (total === 1) return 12;
    const pattern = [7, 5, 5, 7, 6, 6];
    return pattern[index % pattern.length];
}

export default function VisualJourneyBoard({
    steps = [],
    heading,
    subheading,
    layout = 'editorial', // 'editorial' | 'staggered' | 'grid'
    columnsDesktop = 2,
    mobileLayout = 'slider', // 'slider' | 'stack'
    stepLabelPrefix = 'Step',
    showWatermarkNumbers = true,
    backgroundImage,
    overlayColor,
    backgroundGraphic = null,
    fullWidth = false,
    className = '',
    containerClassName = '',
    cardClassName = '',
    modalActionClassName = ''
}) {
    const [activeStepIndex, setActiveStepIndex] = useState(null);
    const [activeSlideIndex, setActiveSlideIndex] = useState(0);
    const [mobileSlideIndex, setMobileSlideIndex] = useState(0);

    const mobileTrackRef = useRef(null);
    const lastFocusedRef = useRef(null);
    const closeButtonRef = useRef(null);

    const activeStep =
        activeStepIndex !== null && steps[activeStepIndex]
            ? steps[activeStepIndex]
            : null;

    const modalGallery = activeStep
        ? activeStep.modalImages && activeStep.modalImages.length > 0
            ? activeStep.modalImages
            : [
                {
                    src: activeStep.thumbnail.src,
                    alt: activeStep.thumbnail.alt || activeStep.modalTitle || activeStep.caption
                }
            ]
        : [];

    const openStepModal = (index, triggerEl) => {
        const targetStep = steps[index];
        if (!targetStep || targetStep.isInteractive === false) return;

        lastFocusedRef.current = triggerEl;
        setActiveSlideIndex(0);
        setActiveStepIndex(index);
    };

    const closeModal = useCallback(() => {
        setActiveStepIndex(null);
        setActiveSlideIndex(0);
        requestAnimationFrame(() => {
            lastFocusedRef.current?.focus();
        });
    }, []);

    const nextModalSlide = useCallback(() => {
        if (modalGallery.length <= 1) return;
        setActiveSlideIndex((prev) => (prev + 1) % modalGallery.length);
    }, [modalGallery.length]);

    const prevModalSlide = useCallback(() => {
        if (modalGallery.length <= 1) return;
        setActiveSlideIndex((prev) =>
            prev === 0 ? modalGallery.length - 1 : prev - 1
        );
    }, [modalGallery.length]);

    useEffect(() => {
        if (activeStepIndex === null) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        closeButtonRef.current?.focus();

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeModal();
            } else if (e.key === 'ArrowRight') {
                nextModalSlide();
            } else if (e.key === 'ArrowLeft') {
                prevModalSlide();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [activeStepIndex, closeModal, nextModalSlide, prevModalSlide]);

    const scrollToMobileCard = (targetIdx) => {
        const track = mobileTrackRef.current;
        if (!track) return;
        const clamped = Math.max(0, Math.min(steps.length - 1, targetIdx));
        const cardNodes = track.querySelectorAll('[data-journey-item]');
        const targetNode = cardNodes[clamped];
        if (targetNode) {
            targetNode.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'start'
            });
            setMobileSlideIndex(clamped);
        }
    };

    const handleMobileTrackScroll = () => {
        const track = mobileTrackRef.current;
        if (!track) return;
        const cardNodes = track.querySelectorAll('[data-journey-item]');
        if (cardNodes.length === 0) return;

        let closestIdx = 0;
        let smallestDistance = Infinity;
        cardNodes.forEach((node, idx) => {
            const distance = Math.abs(node.offsetLeft - track.scrollLeft);
            if (distance < smallestDistance) {
                smallestDistance = distance;
                closestIdx = idx;
            }
        });
        setMobileSlideIndex(closestIdx);
    };

    if (!steps || steps.length === 0) return null;

    const sectionStyle = {
        ...(backgroundImage
            ? {
                backgroundImage: `url(${resolveMediaSrc(backgroundImage)})`,
                '--journey-overlay': overlayColor || 'rgba(15, 23, 42, 0.55)'
            }
            : {}),
        '--journey-cols': columnsDesktop
    };

    const layoutClass =
        layout === 'editorial'
            ? styles.layoutEditorial
            : layout === 'staggered'
                ? styles.layoutStaggered
                : styles.layoutGrid;

    const descriptionParagraphs = activeStep?.modalDescription
        ? Array.isArray(activeStep.modalDescription)
            ? activeStep.modalDescription
            : [activeStep.modalDescription]
        : [];

    return (
        <section
            className={`${styles.journeySection} ${backgroundImage ? styles.hasBgImage : ''
                } ${className}`.trim()}
            style={sectionStyle}
            aria-label={heading || 'Visual Journey'}
        >
            {backgroundGraphic && (
                <div className={styles.graphicBackdrop} aria-hidden="true">
                    {backgroundGraphic}
                </div>
            )}

            <div
                className={`${fullWidth ? 'container-fluid' : 'container'} ${styles.innerContainer
                    } ${containerClassName}`.trim()}
            >
                {(heading || subheading) && (
                    <header className={styles.sectionHeader}>
                        {subheading && <span className={styles.subheading}>{subheading}</span>}
                        {heading && <h2 className={styles.heading}>{heading}</h2>}
                    </header>
                )}

                <ol
                    ref={mobileTrackRef}
                    onScroll={mobileLayout === 'slider' ? handleMobileTrackScroll : undefined}
                    className={`${styles.stepsCanvas} ${layoutClass} ${mobileLayout === 'slider' ? styles.mobileSlider : styles.mobileStack
                        }`}
                >
                    {steps.map((step, index) => {
                        const isInteractive = step.isInteractive !== false;
                        const isLast = index === steps.length - 1;
                        const formattedStep =
                            step.stepNumber !== undefined
                                ? String(step.stepNumber).padStart(2, '0')
                                : String(index + 1).padStart(2, '0');

                        const spanCols =
                            step.colSpan ??
                            (layout === 'editorial' ? getEditorialSpan(index, steps.length) : undefined);

                        const defaultStaggerOffset =
                            layout === 'staggered' && index % 2 === 1 ? '3rem' : undefined;

                        const itemStyle = {
                            ...(spanCols ? { '--item-span': spanCols } : {}),
                            ...(step.offsetY || defaultStaggerOffset
                                ? { '--item-offset-y': step.offsetY || defaultStaggerOffset }
                                : {}),
                            ...(step.aspectRatio ? { '--thumb-aspect': step.aspectRatio } : {}),
                            ...(step.accentColor ? { '--item-accent': step.accentColor } : {})
                        };

                        const variantClass =
                            step.cardVariant === 'frameless'
                                ? styles.variantFrameless
                                : step.cardVariant === 'glass'
                                    ? styles.variantGlass
                                    : step.cardVariant === 'accent'
                                        ? styles.variantAccent
                                        : styles.variantElevated;

                        const cardBody = (
                            <>
                                {showWatermarkNumbers && (
                                    <span className={styles.watermarkNumber} aria-hidden="true">
                                        {formattedStep}
                                    </span>
                                )}

                                <div className={styles.thumbFrame}>
                                    <img
                                        src={resolveMediaSrc(step.thumbnail.src)}
                                        alt={step.thumbnail.alt || step.caption}
                                        className={styles.thumbImage}
                                        loading="lazy"
                                    />

                                    <div className={styles.floatingTopBar}>
                                        <span className={styles.stepPill}>
                                            {stepLabelPrefix} {formattedStep}
                                        </span>

                                        {isInteractive && (
                                            <span className={styles.inspectPill} aria-hidden="true">
                                                Explore &#8599;
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className={styles.captionBlock}>
                                    {step.kicker && (
                                        <span className={styles.stepKicker}>{step.kicker}</span>
                                    )}
                                    <p className={styles.caption}>{step.caption}</p>
                                </div>
                            </>
                        );

                        return (
                            <li
                                key={step.id ?? index}
                                data-journey-item
                                style={itemStyle}
                                className={`${styles.stepItem} ${index % 2 === 1 ? styles.oddItem : styles.evenItem
                                    }`}
                            >
                                {isInteractive ? (
                                    <button
                                        type="button"
                                        className={`${styles.stepCard} ${variantClass} ${styles.interactiveCard} ${step.cardClassName || ''
                                            } ${cardClassName}`.trim()}
                                        onClick={(e) => openStepModal(index, e.currentTarget)}
                                        aria-label={`${stepLabelPrefix} ${formattedStep}: ${step.caption}. Open details`}
                                    >
                                        {cardBody}
                                    </button>
                                ) : (
                                    <article
                                        className={`${styles.stepCard} ${variantClass} ${styles.staticCard} ${step.cardClassName || ''
                                            } ${cardClassName}`.trim()}
                                    >
                                        {cardBody}
                                    </article>
                                )}

                                {!isLast && (
                                    <div className={styles.connector} aria-hidden="true">
                                        <svg
                                            className={styles.curvedArrowSvg}
                                            viewBox="0 0 64 36"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M3 22C19 7 41 7 58 21"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeDasharray="4 4"
                                            />
                                            <path
                                                d="M51 13L59 21.5L49 24"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ol>

                {mobileLayout === 'slider' && steps.length > 1 && (
                    <div className={styles.mobileControls}>
                        <button
                            type="button"
                            className={styles.mobileArrowBtn}
                            onClick={() => scrollToMobileCard(mobileSlideIndex - 1)}
                            disabled={mobileSlideIndex === 0}
                            aria-label="Previous step"
                        >
                            &#8249;
                        </button>

                        <div className={styles.mobileDots} role="tablist" aria-label="Journey steps">
                            {steps.map((step, idx) => (
                                <button
                                    key={step.id ?? idx}
                                    type="button"
                                    role="tab"
                                    aria-selected={idx === mobileSlideIndex}
                                    aria-label={`Go to ${stepLabelPrefix} ${idx + 1}`}
                                    className={`${styles.mobileDot} ${idx === mobileSlideIndex ? styles.mobileDotActive : ''
                                        }`}
                                    onClick={() => scrollToMobileCard(idx)}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            className={styles.mobileArrowBtn}
                            onClick={() => scrollToMobileCard(mobileSlideIndex + 1)}
                            disabled={mobileSlideIndex === steps.length - 1}
                            aria-label="Next step"
                        >
                            &#8250;
                        </button>
                    </div>
                )}
            </div>

            {activeStep &&
                typeof document !== 'undefined' &&
                createPortal(
                    <div
                        className={styles.modalBackdrop}
                        onClick={closeModal}
                        role="presentation"
                    >
                        <div
                            className={styles.modalDialog}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="journey-modal-title"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                ref={closeButtonRef}
                                type="button"
                                className={styles.modalCloseBtn}
                                onClick={closeModal}
                                aria-label="Close modal"
                            >
                                &#10005;
                            </button>

                            <div className={styles.modalMediaArea}>
                                <img
                                    src={resolveMediaSrc(modalGallery[activeSlideIndex].src)}
                                    alt={
                                        modalGallery[activeSlideIndex].alt ||
                                        activeStep.modalTitle ||
                                        activeStep.caption
                                    }
                                    className={styles.modalImage}
                                />

                                {modalGallery[activeSlideIndex].caption && (
                                    <p className={styles.modalImageCaption}>
                                        {modalGallery[activeSlideIndex].caption}
                                    </p>
                                )}

                                {modalGallery.length > 1 && (
                                    <>
                                        <button
                                            type="button"
                                            className={`${styles.carouselBtn} ${styles.carouselPrev}`}
                                            onClick={prevModalSlide}
                                            aria-label="Previous image"
                                        >
                                            &#8249;
                                        </button>
                                        <button
                                            type="button"
                                            className={`${styles.carouselBtn} ${styles.carouselNext}`}
                                            onClick={nextModalSlide}
                                            aria-label="Next image"
                                        >
                                            &#8250;
                                        </button>

                                        <div className={styles.carouselIndicators}>
                                            {modalGallery.map((_, imgIdx) => (
                                                <button
                                                    key={imgIdx}
                                                    type="button"
                                                    aria-label={`Image ${imgIdx + 1} of ${modalGallery.length}`}
                                                    aria-current={imgIdx === activeSlideIndex}
                                                    className={`${styles.carouselDot} ${imgIdx === activeSlideIndex ? styles.carouselDotActive : ''
                                                        }`}
                                                    onClick={() => setActiveSlideIndex(imgIdx)}
                                                />
                                            ))}
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className={styles.modalBody}>
                                <span className={styles.modalStepEyebrow}>
                                    {stepLabelPrefix}{' '}
                                    {activeStep.stepNumber !== undefined
                                        ? String(activeStep.stepNumber).padStart(2, '0')
                                        : String((activeStepIndex ?? 0) + 1).padStart(2, '0')}
                                </span>

                                <h3 id="journey-modal-title" className={styles.modalTitle}>
                                    {activeStep.modalTitle || activeStep.caption}
                                </h3>

                                {descriptionParagraphs.map((paragraph, pIdx) => (
                                    <p key={pIdx} className={styles.modalDescription}>
                                        {paragraph}
                                    </p>
                                ))}

                                {Array.isArray(activeStep.actions) && activeStep.actions.length > 0 && (
                                    <div className={styles.modalActions}>
                                        {activeStep.actions.map((action, aIdx) => {
                                            const variantClass =
                                                action.variant === 'secondary'
                                                    ? styles.btnSecondary
                                                    : action.variant === 'outline'
                                                        ? styles.btnOutline
                                                        : styles.btnPrimary;

                                            const customActionClasses = `${modalActionClassName} ${action.className || action.buttonClassName || ''
                                                }`.trim();

                                            const combinedBtnClass =
                                                `${styles.modalActionBtn} ${variantClass} ${customActionClasses}`.trim();

                                            if (action.to) {
                                                return (
                                                    <Link
                                                        key={action.id || aIdx}
                                                        to={action.to}
                                                        onClick={(e) => {
                                                            action.onClick?.(e);
                                                            closeModal();
                                                        }}
                                                        className={combinedBtnClass}
                                                    >
                                                        {action.label}
                                                    </Link>
                                                );
                                            }

                                            if (action.href) {
                                                const isNewTab = action.target !== '_self';
                                                return (
                                                    <a
                                                        key={action.id || aIdx}
                                                        href={action.href}
                                                        target={isNewTab ? '_blank' : '_self'}
                                                        rel={isNewTab ? 'noopener noreferrer' : undefined}
                                                        onClick={action.onClick}
                                                        className={combinedBtnClass}
                                                    >
                                                        {action.label}
                                                    </a>
                                                );
                                            }

                                            return (
                                                <button
                                                    key={action.id || aIdx}
                                                    type="button"
                                                    onClick={action.onClick}
                                                    className={combinedBtnClass}
                                                >
                                                    {action.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
        </section>
    );
}