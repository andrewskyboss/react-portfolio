// src/data/beforeAfterData.js
export const uiComparisonItems = [
    {
        id: 'booking-flow',
        beforeImage: {
            src: '../src/images/hotels.png',
            alt: 'Legacy booking interface before redesign'
        },
        afterImage: {
            src: '../src/images/coffee.png',
            alt: 'Updated booking interface after redesign'
        },
        beforeLabel: 'Before',
        afterLabel: 'After',
        showDivider: true
    },
    {
        id: 'landing-audit',
        beforeImage: {
            src: '../src/images/pubs.png',
            alt: 'Initial layout draft'
        },
        afterImage: {
            src: '../src/images/procurement.png',
            alt: 'Refined layout version'
        },
        beforeLabel: 'Before',
        afterLabel: 'After',
        showDivider: true // Set to false if you want a static side-by-side split without dragging
    },
    {
        id: 'landing-audit',
        beforeImage: {
            src: '../src/images/choice-home-original.jpg',
            alt: 'Initial layout draft'
        },
        afterImage: {
            src: '../src/images/choice-home.jpg',
            alt: 'Refined layout version'
        },
        beforeLabel: 'Before',
        afterLabel: 'After',
        showDivider: true // Set to false if you want a static side-by-side split without dragging
    }
];