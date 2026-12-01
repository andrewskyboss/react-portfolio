// src/components/SeoMeta.jsx
import { Helmet } from 'react-helmet-async';

const PORTFOLIO_URL = 'https://andrewskyboss.github.io/react-portfolio';
const DEFAULT_OG_IMAGE = `${PORTFOLIO_URL}/images/gnh-01.jpg`;

function resolveImageUrl(imagePath) {
    if (!imagePath) {
        return DEFAULT_OG_IMAGE;
    }

    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        return imagePath;
    }

    const normalizedPath = imagePath.replace(/^\/+/, '');
    return `${PORTFOLIO_URL}/${normalizedPath}`;
}

export default function SeoMeta({
    title,
    description,
    path = '',
    pageImage,
    schema,
}) {
    const canonicalUrl = path ? `${PORTFOLIO_URL}/#${path}` : `${PORTFOLIO_URL}/`;
    const resolvedImage = resolveImageUrl(pageImage);

    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta
                name="author"
                content="Andrej Cybovskij (Andrew Cybossky)"
            />
            <meta
                name="robots"
                content="index, follow, max-image-preview:large"
            />
            <link rel="canonical" href={canonicalUrl} />

            {/* Open Graph */}
            <meta property="og:type" content="website" />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:image" content={resolvedImage} />

            {/* Twitter / X Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={resolvedImage} />

            {/* Structured Data (JSON-LD) */}
            {schema && (
                <script type="application/ld+json">
                    {JSON.stringify(schema)}
                </script>
            )}
        </Helmet>
    );
}