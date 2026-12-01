import styles from './TwoColumnTextBlock.module.css';

export default function TwoColumnTextBlock({
    // Column 1: Title / Heading content
    title,
    subtitle,
    titleHtml, // Optional if you need raw HTML like line breaks (<br>)

    // Column 2: Body content
    description,
    bullets = [],
    image,         // Optional image object: { src, alt, className }
    customContent, // Optional custom JSX/elements
    buttons = [],  // Optional array of action buttons

    // Layout Controls
    reverse = false, // When true, flips the columns on desktop (Title moves to right, Content to left)
    itemClassName = "", // Optional custom class for the wrapper
    contentColClassName = "" // Optional custom class for the content column (e.g., "image-bkg")
}) {
    return (
        <div className={`row col-12 text-block ${styles.textBlockWrapper} ${itemClassName}`}>
            {/* Column A: Title / Subtitle */}
            <div className={`col-lg-6 col-sm-12 main-content-text-home ${styles.columnPrimary} ${reverse ? 'order-lg-2' : 'order-lg-1'}`}>
                <div className={styles.titleContentInner}>
                    {titleHtml ? (
                        <div dangerouslySetInnerHTML={{ __html: titleHtml }} />
                    ) : (
                        <>
                            {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
                            {title && <h1 className={styles.mainTitle}>{title}</h1>}
                        </>
                    )}
                </div>
            </div>

            {/* Column B: Paragraphs / Bullets / Images / Buttons */}
            <div className={`col-lg-6 col-sm-12 main-content-text-home ${contentColClassName} ${styles.columnSecondary} ${reverse ? 'order-lg-1' : 'order-lg-2'}`}>
                <div className={styles.bodyContentInner}>
                    {description && <p className={styles.descriptionText}>{description}</p>}

                    {bullets && bullets.length > 0 && (
                        <ul className={styles.bulletList}>
                            {bullets.map((bullet, index) => (
                                <li key={index}>
                                    {bullet.boldPrefix && <b>{bullet.boldPrefix} </b>}
                                    {bullet.text}
                                </li>
                            ))}
                        </ul>
                    )}

                    {image && (
                        <div className={styles.imageWrapper}>
                            <img
                                src={image.src}
                                alt={image.alt || ''}
                                className={`${styles.blockImage} ${image.className || ''}`}
                                loading="lazy"
                            />
                        </div>
                    )}

                    {customContent && <div className={styles.customContent}>{customContent}</div>}

                    {buttons && buttons.length > 0 && (
                        <div className={styles.buttonGroup}>
                            {buttons.map((btn, index) => (
                                <a
                                    key={index}
                                    href={btn.url}
                                    target={btn.target || "_blank"}
                                    rel="noopener noreferrer"
                                    title={btn.title || btn.text}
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
    );
}