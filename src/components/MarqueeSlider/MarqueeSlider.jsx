import styles from './MarqueeSlider.module.css';

export default function MarqueeSlider({
    items = [],
    direction = 'left', // 'left' (right-to-left) | 'right' (left-to-right)
    speed = 40,         // Duration in seconds for one full cycle
    align = 'center',   // 'top' | 'center' | 'bottom'
    className = '',
    tileClassName = ''
}) {
    if (!items || items.length === 0) return null;

    // Calculated directly on render — zero state, zero useEffect, zero ESLint warnings!
    const shouldAnimate = items.length > 2;

    const alignClass =
        align === 'top'
            ? styles.alignTop
            : align === 'bottom'
                ? styles.alignBottom
                : styles.alignCenter;

    // Duplicate items to ensure a seamless infinite loop
    const renderedItems = [...items, ...items, ...items, ...items];

    return (
        <section
            className={`${styles.marqueeSection} ${className}`}
            aria-label="Continuous Showcase Slider"
        >
            <div
                className={`${styles.marqueeTrack} ${alignClass} ${shouldAnimate
                    ? direction === 'right'
                        ? styles.animateRight
                        : styles.animateLeft
                    : ''
                    }`}
                style={shouldAnimate ? { '--marquee-duration': `${speed}s` } : undefined}
            >
                {renderedItems.map((item, index) => {
                    const isClickable = Boolean(item.url);
                    const Tag = isClickable ? 'a' : 'div';

                    const linkProps = isClickable
                        ? {
                            href: item.url,
                            target: item.target || '_blank',
                            rel: 'noopener noreferrer',
                            title: item.title || item.alt || 'Open link'
                        }
                        : {};

                    return (
                        <Tag
                            key={`${item.id || index}-${index}`}
                            className={`${styles.tile} ${item.tileClassName || ''} ${tileClassName}`}
                            {...linkProps}
                        >
                            {item.image && (
                                <img
                                    src={item.image}
                                    alt={item.alt || item.title || ''}
                                    className={styles.tileMedia}
                                    loading="lazy"
                                />
                            )}

                            {(item.title || item.description) && (
                                <div className={styles.tileOverlay}>
                                    {item.title && <h4 className={styles.tileTitle}>{item.title}</h4>}
                                    {item.description && (
                                        <p className={styles.tileDescription}>{item.description}</p>
                                    )}
                                </div>
                            )}
                        </Tag>
                    );
                })}
            </div>
        </section>
    );
}