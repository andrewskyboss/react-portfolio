export const bookingRedesignJourney = [
    // Step 1: Single image in modal + 1 action button
    {
        id: 'step-1',
        stepNumber: 1,
        kicker: 'Step 1',
        thumbnail: {
            src: './src/images/home-01.png',
            alt: 'Booking Engine Homepage'
        },
        caption: 'Booking Engine Homepage',
        isInteractive: true,
        modalTitle: 'Step 01 — Booking Engine Homepage',
        modalDescription: [
            // '',
            'The entry point of the booking flow, where guests pick dates, apply promotional offers, or access existing reservations without leaving the reservation interface.'
        ],
        modalImages: [
            {
                src: './src/images/home-01-01.png',
                alt: 'Date selection view',
                caption: 'Date selection view with the calendar panel expanded so guests can pick check-in and check-out dates clearly.'
            },
            {
                src: './src/images/home-01-02.png',
                alt: 'Promotional code panel expanded',
                caption: 'Promotional code panel expanded to let guests enter offer codes directly at the start of their search.'
            },
            {
                src: './src/images/home-01-03.png',
                alt: 'My Bookings panel expanded',
                caption: '"My Bookings" panel expanded so returning guests can jump straight to managing or looking up a reservation.'
            }
        ]
        // actions: [
        //     {
        //         label: 'View Audit Wireframe',
        //         href: 'https://example.com/audit-sample',
        //         target: '_blank',
        //         variant: 'primary',
        //         className: 'btn-primary'
        //     }
        // ]
    },

    // Step 2: Non-clickable static item with caption only
    {
        id: 'step-2',
        stepNumber: 2,
        offsetY: '4rem',
        kicker: 'Step 2',
        thumbnail: {
            src: './src/images/cart-page-01.png',
            alt: 'Cart page'
        },
        caption: 'Cart page',
        // isInteractive: false,
        isInteractive: true,
        modalTitle: 'Step 02 — Cart Page',
        modalDescription:
            'Reservation cart states showing how the booking flow handles an empty selection, displays an added room, and supports editing cart items before moving to checkout.',
        modalImages: [
            {
                src: './src/images/cart-page-01.png',
                alt: 'Empty cart view',
                caption: 'Empty cart state clearly communicating that no rooms or items have been added yet and guiding the guest back to room selection.'
            },
            {
                src: './src/images/cart-page-03.png',
                alt: 'Cart view displaying the selected room',
                caption: 'Cart view displaying the selected room and stay details so guests can review what is in their reservation before proceeding.'
            },
            {
                src: './src/images/cart-page-04.png',
                alt: 'Cart editing state',
                caption: 'Cart editing state allowing guests to adjust or update room/selection details cleanly before continuing.'
            }
        ]
    },

    // Step 3: Multi-image slider in modal + 2 action buttons
    {
        id: 'step-3',
        offsetY: '4rem',
        stepNumber: 3,
        kicker: 'Step 3',
        thumbnail: {
            src: './src/images/checkout-01.png',
            alt: 'Checkout Lookup page'
        },
        caption: 'Checkout - Guest & Lookup Panels',
        isInteractive: true,
        modalTitle: 'Step 03 — Checkout Guest & Lookup Panels',
        modalDescription:
            'Early checkout screens focused on clear header orientation, optional guest preferences/notes, and quick access to reservation lookup panels during the booking process.',
        modalImages: [
            {
                src: './src/images/checkout-01.png',
                alt: 'Top section of the checkout view',
                caption: 'Top section of the checkout flow establishing clear step context and reservation details.'
            },
            {
                src: './src/images/checkout-02.png',
                alt: 'Opened "Safe for Later" view',
                caption: 'Expanded panel for saving or noting details during checkout without cluttering the main form.'
            },
            {
                src: './src/images/checkout-03.png',
                alt: 'Opened "Search My Bookings" Panel',
                caption: 'Expanded lookup panel allowing guests to find an existing booking directly from the checkout screen.'
            }
        ]
        // actions: [
        //     {
        //         label: 'Open Interactive Prototype',
        //         href: 'https://example.com/prototype',
        //         target: '_blank',
        //         variant: 'primary',
        //         className: 'btn-primary'
        //     },
        //     {
        //         label: 'Explore Case Study',
        //         to: '/projects/project-one',
        //         variant: 'outline',
        //         className: 'btn-secondary'
        //     }
        // ]
    },



    // Step 4: Single image in modal with no action buttons
    {
        id: 'step-4',
        stepNumber: 4,
        kicker: 'Step 4',
        thumbnail: {
            src: './src/images/checkout-simple-02.png',
            alt: 'Checkout — Payment Details view'
        },
        caption: 'Checkout — Payment Details',
        isInteractive: true,
        modalTitle: 'Step 04 — Checkout — Payment Details',
        modalDescription:
            'The final payment stage on the checkout page, structured so guests can review totals and enter payment details cleanly with clear visual hierarchy.',
        modalImages: [
            {
                src: './src/images/checkout-simple-02.png',
                alt: 'Payment section view',
                caption: 'Payment section on the checkout page showing the structured fields and summary cues needed to complete the reservation with confidence.'
            },
            {
                src: './src/images/checkout-simple-03.png',
                alt: 'Payment section view',
                caption: 'Payment section on the checkout page'
            },
            {
                src: './src/images/checkout-simple-04.png',
                alt: 'Payment section view',
                caption: 'Payment section on the checkout page.'
            }
        ]
    },
    {
        id: 'step-5',
        stepNumber: 5,
        colSpan: 7,
        // offsetY: '2rem',
        // aspectRatio: '16 / 9',
        // cardVariant: 'elevated',
        kicker: 'Step 5',
        thumbnail: {
            src: './src/images/confirmation-02.png',
            alt: 'Booking Summary'
        },
        caption: 'Booking Summary / Confirmation',
        isInteractive: true,
        modalTitle: 'Step 05 — Booking Summary / Confirmation',
        modalDescription:
            'Clear confirmation and overview of the selected stay, dates, pricing, and guest details so everything is easy to verify at a glance.',
        modalImages: [
            {
                src: './src/images/confirmation-02.png',
                alt: 'Booking summary view',
                caption: 'Booking summary view presenting the full reservation breakdown in a scannable layout before or after confirmation.'
            },
            {
                src: './src/images/confirmation-04.png',
                alt: 'Booking summary edit view',
                caption: 'Booking summary view page.'
            },
            {
                src: './src/images/confirmation-05.png',
                alt: 'Booking summary payment edit view',
                caption: 'Booking summary view page.'
            }
        ]
    },
    {
        id: 'step-6',
        stepNumber: 6,
        colSpan: 5,
        offsetY: '4rem',
        // aspectRatio: '16 / 9',
        // cardVariant: 'elevated',
        kicker: 'Step 6',
        thumbnail: {
            src: './src/images/home-01-08.png',
            alt: 'Guest Portal Login'
        },
        caption: 'Guest Portal Login',
        isInteractive: true,
        modalTitle: 'Step 06 — Guest Portal Login',
        modalDescription:
            'Authenticated access screen allowing returning guests to sign in to the portal to manage existing reservations and update their personal details.',
        modalImages: [
            {
                src: './src/images/home-01-08.png',
                alt: 'Portal login interface view',
                caption: 'Portal login interface styled in Ashore Hotel’s visual language, giving guests a clear entry point to sign in and manage bookings or profile information.'
            },
            // {
            //     src: './src/images/home-01-08.png',
            //     alt: 'Booking summary edit view',
            //     caption: 'Booking summary view page.'
            // },
            {
                src: './src/images/home-01-08.png',
                alt: 'Portal login interface view',
                caption: 'Portal login interface styled in Ashore Hotel’s visual language, giving guests a clear entry point to sign in and manage bookings or profile information.'
            }
        ]
    }

];