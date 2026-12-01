import { Link } from 'react-router-dom';
import styles from './TwoColumnContentBlock.module.css';

function renderButton(btn, index) {
    const variantClass = btn.variant || 'btn-primary';
    const combinedClass = `btn ${variantClass} ${styles.actionBtn} ${btn.className || ''}`.trim();

    if (btn.to) {
        return (
            <Link key={btn.id || index} to={btn.to} className={combinedClass}>
                {btn.label}
            </Link>
        );
    }

    return (
        <a
            key={btn.id || index}
            href={btn.href || '#'}
            target={btn.target || '_self'}
            rel={btn.target === '_blank' ? 'noopener noreferrer' : undefined}
            onClick={btn.onClick}
            className={combinedClass}
        >
            {btn.label}
        </a>
    );
}

function ColumnPanel({ data, defaultClassName = '' }) {
    if (!data) return null;

    const {
        subtitle,
        title,
        description,
        bullets,
        buttons,
        image,
        customContent,
        backgroundImage,
        overlayColor,
        className = '',
        contentClassName = ''
    } = data;

    // Normalize description so it accepts either a single string or an array of paragraphs
    const paragraphs = Array.isArray(description)
        ? description
        : description
            ? [description]
            : [];

    const columnStyle = backgroundImage
        ? {
            backgroundImage: `url(${backgroundImage})`,
            '--col-overlay': overlayColor || 'rgba(0, 0, 0, 0.45)'
        }
        : undefined;

    return (
        <div
            className={`${styles.column} ${backgroundImage ? styles.hasBgImage : ''
                } ${defaultClassName} ${className}`.trim()}
            style={columnStyle}
        >
            <div className={`${styles.columnInner} ${contentClassName}`.trim()}>
                {subtitle && <span className={styles.subtitle}>{subtitle}</span>}

                {title && <h2 className={styles.title}>{title}</h2>}

                {paragraphs.map((text, idx) => (
                    <p key={idx} className={styles.description}>
                        {text}
                    </p>
                ))}

                {Array.isArray(bullets) && bullets.length > 0 && (
                    <ul className={styles.bulletList}>
                        {bullets.map((bullet, idx) => {
                            // Supports either plain strings or { prefix, text } objects
                            if (typeof bullet === 'object' && bullet !== null) {
                                return (
                                    <li key={idx} className={styles.bulletItem}>
                                        {bullet.prefix && <strong>{bullet.prefix} </strong>}
                                        {bullet.text}
                                    </li>
                                );
                            }
                            return (
                                <li key={idx} className={styles.bulletItem}>
                                    {bullet}
                                </li>
                            );
                        })}
                    </ul>
                )}

                {image?.src && (
                    <div className={styles.inlineImageWrapper}>
                        <img
                            src={image.src}
                            alt={image.alt || title || ''}
                            className={`${styles.inlineImage} ${image.className || ''}`.trim()}
                            loading="lazy"
                        />
                    </div>
                )}

                {customContent && (
                    <div className={styles.customContent}>{customContent}</div>
                )}

                {Array.isArray(buttons) && buttons.length > 0 && (
                    <div className={styles.buttonGroup}>
                        {buttons.map((btn, idx) => renderButton(btn, idx))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default function TwoColumnContentBlock({
    leftColumn,
    rightColumn,
    backgroundImage,
    overlayColor,
    reverseOnMobile = false,
    fullWidth = false,
    className = '',
    containerClassName = '',
    leftClassName = '',
    rightClassName = ''
}) {
    const sectionStyle = backgroundImage
        ? {
            backgroundImage: `url(${backgroundImage})`,
            '--section-overlay': overlayColor || 'rgba(0, 0, 0, 0.5)'
        }
        : undefined;

    return (
        <section
            className={`${styles.sectionWrapper} ${backgroundImage ? styles.sectionHasBg : ''
                } ${className}`.trim()}
            style={sectionStyle}
        >
            <div
                className={`${fullWidth ? 'container-fluid' : 'container'} ${styles.innerContainer
                    } ${containerClassName}`.trim()}
            >
                <div
                    className={`${styles.columnsGrid} ${reverseOnMobile ? styles.reverseMobile : ''
                        }`.trim()}
                >
                    <ColumnPanel data={leftColumn} defaultClassName={leftClassName} />
                    <ColumnPanel data={rightColumn} defaultClassName={rightClassName} />
                </div>
            </div>
        </section>
    );
}