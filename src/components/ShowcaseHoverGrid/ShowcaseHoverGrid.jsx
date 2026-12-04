import { Link } from 'react-router-dom';
import styles from './ShowcaseHoverGrid.module.css';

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

function resolveLinkProps(targetItem, defaultOpenInNewTab) {
  const shouldOpenInNewTab =
    targetItem.target !== undefined
      ? targetItem.target === '_blank'
      : targetItem.openInNewTab !== undefined
      ? Boolean(targetItem.openInNewTab)
      : Boolean(defaultOpenInNewTab);

  const targetAttr =
    targetItem.target !== undefined
      ? targetItem.target
      : shouldOpenInNewTab
      ? '_blank'
      : '_self';

  const relAttr = shouldOpenInNewTab
    ? targetItem.rel || 'noopener noreferrer'
    : targetItem.rel || undefined;

  return { shouldOpenInNewTab, targetAttr, relAttr };
}

export default function ShowcaseHoverGrid({
  items = [],
  openInNewTab = true,
  className = '',
  tileClassName = '',
  actionButtonClassName = ''
}) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div
      className={`${styles.showcaseBoard} ${className}`.trim()}
      style={{ '--total-items': items.length }}
    >
      {items.map((item, index) => {
        const actions = Array.isArray(item.actions) ? item.actions : [];

        return (
          <article
            key={item.id ?? index}
            style={{ '--item-index': index }}
            className={`${styles.tile} ${item.className || ''} ${tileClassName}`.trim()}
            tabIndex={0}
            aria-label={item.title}
          >
            <img
              src={resolveMediaSrc(item.imgSrc)}
              alt={item.altText || item.title}
              className={styles.tileImage}
              loading="lazy"
            />

            {/* Top bar: slides into view on hover/focus */}
            <div className={styles.topHeader}>
              <h3 className={styles.title}>{item.title}</h3>
            </div>

            {/* Bottom bar: holds title by default; reveals subtitle, description & buttons on hover */}
            <div className={styles.bottomDrawer}>
              <h3 className={styles.defaultTitle}>{item.title}</h3>

              <div className={styles.hoverDetails}>
                {item.subtitle && (
                  <p className={styles.subtitle}>{item.subtitle}</p>
                )}

                {item.description && (
                  <p className={styles.description}>{item.description}</p>
                )}

                {actions.length > 0 && (
                  <div className={styles.actionsRow}>
                    {actions.map((action, actionIdx) => {
                      const customClasses = `${actionButtonClassName} ${
                        action.className || action.buttonClassName || ''
                      }`.trim();

                      const combinedClasses =
                        `${styles.actionBtn} ${customClasses}`.trim();

                      if (action.to) {
                        return (
                          <Link
                            key={action.id ?? actionIdx}
                            to={action.to}
                            onClick={action.onClick}
                            className={combinedClasses}
                          >
                            {action.label}
                          </Link>
                        );
                      }

                      const href = action.href || item.href;
                      if (href) {
                        const { targetAttr, relAttr } = resolveLinkProps(
                          action,
                          item.openInNewTab !== undefined
                            ? item.openInNewTab
                            : openInNewTab
                        );

                        return (
                          <a
                            key={action.id ?? actionIdx}
                            href={href}
                            target={targetAttr}
                            rel={relAttr}
                            title={action.title || action.label}
                            onClick={action.onClick}
                            className={combinedClasses}
                          >
                            {action.label}
                          </a>
                        );
                      }

                      return (
                        <button
                          key={action.id ?? actionIdx}
                          type="button"
                          onClick={action.onClick}
                          className={combinedClasses}
                        >
                          {action.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}