import './SectionTitle.css';

export default function SectionTitle({
  title,
  subtitle,
  description,
  secondaryDescription,
  linkText,
  linkHref,
  linkTitle,
  buttonText,
  buttonHref,
  buttonClassName = 'button btn btn-primary',
  className = '',
}) {
  return (
    <div className={`col-12 section-title ${className}`}>
      {title && <h2>{title}</h2>}
      {subtitle && <h3>{subtitle}</h3>}
      {description && <p>{description}</p>}
      {secondaryDescription && <p>{secondaryDescription}</p>}
      
      {/* Optional Link */}
      {linkText && linkHref && (
        <a 
          href={linkHref} 
          target="_blank" 
          rel="noopener noreferrer" 
          title={linkTitle || linkText}
        >
          {linkText}
        </a>
      )}

      {/* Optional Action Button */}
      {buttonText && buttonHref && (
        <a 
          href={buttonHref} 
          className={buttonClassName}
          target="_blank" 
          rel="noopener noreferrer"
        >
          {buttonText}
        </a>
      )}
    </div>
  );
}