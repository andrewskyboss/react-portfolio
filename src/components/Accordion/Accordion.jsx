import { useState } from 'react';
import styles from './Accordion.module.css';

export default function Accordion({ items = [], allowMultiple = false }) {
    const [openIndexes, setOpenIndexes] = useState([]);

    const toggleAccordion = (index) => {
        if (allowMultiple) {
            setOpenIndexes(prev =>
                prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
            );
        } else {
            setOpenIndexes(prev => (prev.includes(index) ? [] : [index]));
        }
    };

    if (!items || items.length === 0) return null;

    return (
        <div className={`col-12 accordionComponentRow`}>
            <div className={styles.accordionContainer}>
                {items.map((item, index) => {
                    const isOpen = openIndexes.includes(index);
                    const triggerId = `accordion-trigger-${index}`;
                    const panelId = `accordion-panel-${index}`;

                    return (
                        <div
                            key={index}
                            className={`${styles.accordionItem} ${item.itemClassName || ''}`}
                        >
                            {/* Trigger Header */}
                            <div
                                id={triggerId}
                                className={`${styles.accordionTrigger} accordion-item--trigger`}
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => toggleAccordion(index)}
                                role="button"
                                tabIndex={0}
                            >
                                <div className={styles.accordionHeaderContent}>
                                    {item.titleHtml ? (
                                        <div dangerouslySetInnerHTML={{ __html: item.titleHtml }} />
                                    ) : (
                                        <>
                                            {item.subtitle && <span className={styles.badge}>{item.subtitle}</span>}
                                            <h4 className={styles.mainTitle}>{item.title}</h4>
                                            {item.description && <p className={styles.subDescription}>{item.description}</p>}
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Expandable Panel */}
                            <div
                                id={panelId}
                                className={`${styles.accordionPanel} ${isOpen ? styles.open : ''} accordion-item--panel`}
                                role="region"
                                aria-labelledby={triggerId}
                            >
                                {/* Legacy single panelHeading support */}
                                {item.panelHeading && (
                                    <>
                                        <h3 className={styles.panelHeading}>{item.panelHeading}</h3>
                                        <hr className={styles.divider} />
                                    </>
                                )}

                                {/* NEW: Multi-Section Support (Headings, Subheadings, & Bullets) */}
                                {item.sections && item.sections.length > 0 ? (
                                    item.sections.map((section, secIndex) => (
                                        <div key={secIndex} className={styles.panelSection}>
                                            {section.heading && <h3 className={styles.panelHeading}>{section.heading}</h3>}
                                            {section.subheading && <h4 className={styles.panelSubheading}>{section.subheading}</h4>}
                                            {(section.heading || section.subheading) && <hr className={styles.divider} />}

                                            {section.bullets && section.bullets.length > 0 && (
                                                <ul className={styles.bulletList}>
                                                    {section.bullets.map((bullet, bulletIndex) => {
                                                        // Supports bullet as string or object { highlight, text, highlightColor }
                                                        const isObj = typeof bullet === 'object' && bullet !== null;
                                                        return (
                                                            <li key={bulletIndex}>
                                                                {isObj ? (
                                                                    <>
                                                                        {bullet.highlight && (
                                                                            <strong
                                                                                className={styles.bulletHighlight}
                                                                                style={bullet.highlightColor ? { color: bullet.highlightColor } : undefined}
                                                                            >
                                                                                {bullet.highlight}{' '}
                                                                            </strong>
                                                                        )}
                                                                        {bullet.text}
                                                                    </>
                                                                ) : (
                                                                    bullet
                                                                )}
                                                            </li>
                                                        );
                                                    })}
                                                </ul>
                                            )}
                                        </div>
                                    ))
                                ) : (
                                    /* Fallback to legacy flat bullets if sections are not used */
                                    item.bullets && item.bullets.length > 0 && (
                                        <ul className={styles.bulletList}>
                                            {item.bullets.map((bullet, bulletIndex) => (
                                                <li key={bulletIndex}>{bullet}</li>
                                            ))}
                                        </ul>
                                    )
                                )}

                                {/* Optional Image */}
                                {item.image && (
                                    <div className={styles.imageWrapper}>
                                        <img
                                            src={item.image.src}
                                            alt={item.image.alt || ''}
                                            className={styles.panelImage}
                                            loading="lazy"
                                        />
                                    </div>
                                )}

                                {/* Custom Content / HTML with custom class option */}
                                {item.customContent && (
                                    <div className={`${styles.customContent} ${item.customContentClassName || ''}`}>
                                        {item.customContent}
                                    </div>
                                )}

                                {/* Divider before buttons if content exists */}
                                {((item.sections && item.sections.length > 0) || item.panelHeading || item.bullets || item.image || item.customContent) && item.buttons && item.buttons.length > 0 && (
                                    <hr className={styles.divider} />
                                )}

                                {/* Multiple Footer Buttons / Links */}
                                {item.buttons && item.buttons.length > 0 && (
                                    <div className={styles.buttonGroup}>
                                        {item.buttons.map((btn, btnIndex) => (
                                            <a
                                                key={btnIndex}
                                                href={btn.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                title={btn.title || btn.text}
                                                className={btn.className || styles.defaultLink}
                                            >
                                                {btn.text}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}