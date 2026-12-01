import styles from './FigmaEmbed.module.css';

function FigmaEmbed({ 
  embedUrl, 
  title = "Figma Presentation", 
  height = "450px" 
}) {
  if (!embedUrl) {
    return <div className={styles.errorBox}>Please provide a valid embed URL.</div>;
  }

  return (
    <div className={styles.iframeContainer} style={{ '--embed-height': height }}>
      <iframe
        className={styles.iframeFrame}
        src={embedUrl}
        title={title}
        allowFullScreen
        loading="lazy"
      ></iframe>
    </div>
  );
}
export default FigmaEmbed