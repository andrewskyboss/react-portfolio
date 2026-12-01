// src/data/personSchema.js
export const PORTFOLIO_URL = 'https://andrewskyboss.github.io/react-portfolio';

export const personSchema = {
    '@type': 'Person',
    '@id': `${PORTFOLIO_URL}/#person`,
    name: 'Andrej Cybovskij',
    alternateName: [
        'Andrew Cybossky',
        'Andrej Cybovskij (Andrew Cybossky)',
        'Andrew Cybossky (Andrej Cybovskij)',
    ],
    givenName: ['Andrej', 'Andrew'],
    familyName: ['Cybovskij', 'Cybossky'],
    jobTitle: 'UX/UI Designer, Web Designer & Frontend Developer',
    description:
        'UX/UI Designer, Web Designer, and Frontend Developer with 300+ live hospitality websites and booking engine experiences shipped. Combines UX strategy, design systems, React/TypeScript development, and engineering precision.',
    url: `${PORTFOLIO_URL}/`,
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Shannon',
        addressRegion: 'County Clare',
        addressCountry: 'Ireland',
    },
    knowsAbout: [
        'UX/UI Design',
        'Web Design',
        'Product Design',
        'Frontend Development',
        'React',
        'TypeScript',
        'Figma',
        'Design Systems',
        'Hospitality Booking Engine UX',
        'Responsive Web Architecture',
    ],
    sameAs: [
        'https://github.com/andrewskyboss',
        // Add your LinkedIn URL here when ready:
        // 'https://www.linkedin.com/in/your-profile/'
    ],
};