// src/data/projectsBlocksData.jsx
export const projectOverviewBlock = {
    leftColumn: {
        subtitle: 'Overview',
        title: 'Multi-Property Booking Flow',
        description: 'Streamlined room selection and checkout across desktop and mobile.',
        bullets: [
            'WCAG-compliant contrast and keyboard navigation',
            'Consistent brand theming across client properties'
        ],
        buttons: [
            { label: 'View Live', href: 'https://example.com', target: '_blank', variant: 'btn-primary' },
            { label: 'Source Code', href: 'https://github.com/andrewskyboss', target: '_blank', variant: 'btn-secondary' }
        ]
    },
    rightColumn: {
        image: {
            src: '/src/images/img-01.jpg',
            alt: 'Booking flow interface preview'
        },
        buttons: [
            { label: 'Request Walkthrough', to: '/contact', variant: 'btn-primary' }
        ]
    }
};

export const architectureHighlightsBlock = {
    backgroundImage: '/src/images/img-01.jpg',
    overlayColor: 'rgba(15, 23, 42, 0.75)',
    reverseOnMobile: true,
    leftColumn: {
        subtitle: 'Frontend Engineering',
        title: 'Modular Component & Style Architecture',
        description: [
            'Built around reusable layout blocks and data modules rather than one-off page scripts.',
            'Scoped CSS Modules keep layout rules predictable as sections scale.'
        ],
        buttons: [
            { label: 'About My Process', to: '/about', variant: 'btn-primary' },
            { label: 'Next Project', to: '/projects/project-two', variant: 'btn-primary' }
        ]
    },
    rightColumn: {
        subtitle: 'Key Outcomes',
        title: 'Measurable Improvements',
        bullets: [
            { prefix: 'Maintainability:', text: 'Separated content from layout logic.' },
            { prefix: 'Responsiveness:', text: 'Clean single-column stacking below 991px.' },
            { prefix: 'Flexibility:', text: 'Supports custom JSX slots and multi-button actions.' }
        ]
    }
};