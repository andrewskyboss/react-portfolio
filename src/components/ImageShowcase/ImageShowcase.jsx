import styles from './ImageShowcase.module.css';

export default function ImageShowcase({
    items = [],
    columnsClass = "col-lg-4 col-sm-12",
    openInNewTab = true
}) {
    if (!items || items.length === 0) {
        return null;
    }

    return (
        <div className={`row ${styles.imagesLinksGrid}`}>
            {items.map((item, index) => {
                const shouldOpenInNewTab =
                    item.target !== undefined
                        ? item.target === '_blank'
                        : item.openInNewTab !== undefined
                            ? Boolean(item.openInNewTab)
                            : Boolean(openInNewTab);

                const targetAttr =
                    item.target !== undefined
                        ? item.target
                        : shouldOpenInNewTab
                            ? '_blank'
                            : '_self';

                const relAttr = shouldOpenInNewTab
                    ? item.rel || 'noopener noreferrer'
                    : item.rel || undefined;

                return (
                    <div key={item.id || index} className={`${columnsClass} ${styles.singleCol}`}>
                        <a
                            href={item.href}
                            target={targetAttr}
                            rel={relAttr}
                            title={item.title}
                        >
                            <img
                                src={item.imgSrc}
                                alt={item.altText || item.title}
                                loading="lazy"
                            />
                            <span className={styles.colTitle}>
                                <h3>{item.title}</h3>
                            </span>
                        </a>
                    </div>
                );
            })}
        </div>
    );
}