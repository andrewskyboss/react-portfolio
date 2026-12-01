// Example: Work History Accordion Data
export const workHistoryAccordionData = [
    {
        title: "Access Group (UK company)",
        description: "UX/UI designer / Frontend developer (06/2024 - Present)",
        itemClassName: "item-one",
        panelHeading: "Duties:",
        bullets: [
            "Customized guest-facing booking engines using HTML, CSS, and vanilla JavaScript, applying client branding while improving overall usability and checkout flows.",
            "Joined the US team following the company acquisition, later integrating with the UK team to manage projects across Irish, UK, and US hospitality platforms.",
            "Mastered and implemented customizations on the Guestline booking platform alongside existing US enterprise systems.",
            "Collaborated with the core engineering team to integrate our booking engine platform with Access Group’s internal AI engine to enhance platform capabilities.",
            "Served as the primary technical contact and subject matter expert for customization projects, helping solve complex frontend bugs and layout issues.",
            "Onboarded and trained new design and development teams in India and Kuala Lumpur, serving as their key mentor for platform best practices and code standards.",
            "Created and updated internal documentation, UI guides, and customization templates to streamline handoffs for global team members.",
            "Optimized booking engine performance, cross-browser compatibility, and WCAG accessibility standards across desktop and mobile devices.",
            "Collaborated with global project managers and engineering leads to ensure accurate implementation and fast turnaround times for client requests."
        ],
        image: {
            src: './src/images/riverside-park-hotel-exterior-2019.jpg',
            alt: 'The Riverside Park Hotel website title image'
        },

        buttons: [
            {
                url: "https://www.theaccessgroup.com/",
                text: "Visit Access Group Website",
                className: "btn btn-primary"
            },
            {
                url: "https://indd.adobe.com/view/example",
                text: "View Portfolio 2024",
                className: "btn btn-secondary"
            }
        ]
    },
    {
        title: "Access Group (UK company)",
        description: "UX/UI designer / Frontend developer (06/2024 - Present)",
        itemClassName: "featured-work-item",
        image: {
            src: './src/images/riverside-park-hotel-exterior-2019.jpg',
            alt: 'The Riverside Park Hotel website title image'
        },
        sections: [
            {
                heading: "Core Responsibilities:",
                subheading: "Frontend & Architecture",
                bullets: [
                    { highlight: "Customized Booking Engines:", text: "Built responsive guest interfaces using HTML, CSS, and vanilla JS.", highlightColor: "#0d6efd" },
                    { highlight: "AI Integration:", text: "Collaborated with core engineering to integrate internal AI tools." }
                ]
            },
            {
                heading: "Leadership & Mentorship:",
                subheading: "Global Team Enablement",
                bullets: [
                    { highlight: "Global Onboarding:", text: "Trained new design and development teams in India and Kuala Lumpur." },
                    { highlight: "Documentation:", text: "Created internal UI guides and customization templates." }
                ]
            }
        ],
        customContent: "<p>Additional notes or HTML markup goes here.</p>",
        customContentClassName: "my-custom-notes-style",
        buttons: [
            {
                url: "https://www.theaccessgroup.com/",
                text: "Visit Company",
                className: "btn btn-primary btn-sm"
            }
        ]
    },
    {
        title: "SHR Group (USA company)",
        description: "UX/UI designer / Frontend developer (06/2023 - 06/2024)",
        itemClassName: "",
        panelHeading: "Duties:",
        bullets: [
            "Designed responsive hotel websites before moving into a specialized role customizing high-volume guest booking engines for major US clients.",
            "Delivered custom direct-booking workflows and tailored UI for large US hotel and casino chains on the Windsurfer CRS platform.",
            "Designed B2B interfaces and administrative tools for SHR's next-generation CRM/CRS platform, simplifying complex multi-property management tasks.",
            "Created wireframes, interactive prototypes, and mapped out edge cases to smooth out the guest booking journey and improve conversion rates.",
            "Developed frontend components using HTML, CSS, vanilla JavaScript, and API integrations to bring designs to life with solid performance.",
            "Maintained design systems and component libraries to keep user interfaces consistent across various client projects and team handoffs.",
            "Tested and optimized web applications for fast loading times, cross-browser compatibility, and accessibility standards (WCAG).",
            "Partnered with US product managers and engineers to refine designs based on usability feedback and client requirements."
        ],
        buttons: [
            {
                url: "https://www.theaccessgroup.com/en-gb/our-brands/shr/",
                text: "Visit SHR Group",
                className: "btn btn-primary"
            }
        ]
    },
    {
        title: "Revmac Ltd (Irish company)",
        description: "Web designer / UX/UI designer (06/2019 - 06/2023)",
        itemClassName: "item-one",
        panelHeading: "Duties:",
        bullets: [
            "Designed high-converting responsive websites and direct booking UX tailored for both single independent hotels and multi-property luxury hotel chains.",
            "Co-architected a custom, highly scalable WordPress modular system—transitioning from a legacy proprietary CMS to an agile component-based framework adaptable to single properties and large hotel portfolios.",
            "Bridged design and frontend development by creating reusable, component-driven UI modules using modern HTML, CSS, and vanilla JavaScript.",
            "Engineered interactive user flows, custom media slideshows, and accessible UI patterns optimized for multi-property and single-hotel reservation engines.",
            "Created wireframes, interactive prototypes, and edge-case user flows to streamline guest room selection and maximize direct booking conversions.",
            "Conducted usability evaluations to identify checkout friction points, prioritizing high-leverage UI improvements that drive direct revenue for various hotel scales.",
            "Collaborated directly with engineering teams to ensure pixel-perfect design implementation, accessibility compliance, and cross-device performance across all site deployments."
        ],
        buttons: [
            {
                url: "https://indd.adobe.com/view/40c28afd-8c39-4839-9475-655083403df5",
                text: "Visit Avvio works Portfolio",
                className: "btn btn-primary"
            }
        ]
    },
    {
        title: "Revmac Ltd (avvio.com - Internet Business Solutions)",
        description: "Web Designer Intern (03/2017 - 09/2017)",
        itemClassName: "",
        panelHeading: "Duties:",
        bullets: [
            "Create website design using Avvio templates and Avvio CMS system (php, html and CSS coding).",
            "Develop site navigation by categorizing content.",
            "Develop site content and graphics, designing images, icons, banners, audio enhancements, etc.",
            "Create quality responsive mock-ups and prototypes.",
            "Form creation and integration into websites using polldaddy.com third level application.",
            "Maintaining and updating already designed websites.",
            "Keeping up to date with recent technological and software developments."
        ],
        buttons: [
            {
                url: "https://indd.adobe.com/view/bf1928be-ea1d-45bb-9096-4e576352109a",
                text: "Visit Avvio works portfolio",
                className: "btn btn-primary"
            }
        ]
    }
];