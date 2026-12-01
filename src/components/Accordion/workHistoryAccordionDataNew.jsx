// Import local images if stored inside src/
// import accessGroupImg from './src/images/riverside-park-hotel-exterior-2019.jpg';
// import shrGroupImg from './src/images/hardiman-01.jpg';
// import revmacImg from './src/images/exterior-005.jpg';

export const workHistoryAccordionDataNew = [
    {
        // Header / Trigger info
        subtitle: "06/2024 - Present",
        title: "UX/UI designer / Frontend developer",
        description: "Access Group (UK company)",
        itemClassName: "item-one", // Custom class for styling this specific accordion item

        // Multi-section headings, subheadings, and highlighted bullets
        sections: [
            {
                heading: "Duties & Engineering:",
                subheading: "Frontend Architecture & Customization",
                bullets: [
                    {
                        highlight: "Booking Engine Customizations:",
                        text: "Customized guest-facing booking engines using HTML, CSS, and vanilla JavaScript, applying client branding while improving overall usability and checkout flows.",
                        highlightColor: "var(--color-brand-1-)"
                    },
                    {
                        highlight: "Global Team Integration:",
                        text: "Joined the US team following the company acquisition, later integrating with the UK team to manage projects across Irish, UK, and US hospitality platforms."
                    },
                    {
                        highlight: "Platform Mastery:",
                        text: "Mastered and implemented customizations on the Guestline booking platform alongside existing US enterprise systems."
                    },
                    {
                        highlight: "AI Engine Integration:",
                        text: "Collaborated with the core engineering team to integrate our booking engine platform with Access Group’s internal AI engine to enhance platform capabilities.",
                        highlightColor: "var(--color-brand-2-)"
                    }
                ]
            },
            {
                heading: "Leadership & Standards:",
                subheading: "Mentorship, Documentation & Accessibility",
                bullets: [
                    {
                        highlight: "Technical SME:",
                        text: "Served as the primary technical contact and subject matter expert for customization projects, helping solve complex frontend bugs and layout issues."
                    },
                    {
                        highlight: "Global Training:",
                        text: "Onboarded and trained new design and development teams in India and Kuala Lumpur, serving as their key mentor for platform best practices and code standards."
                    },
                    {
                        highlight: "Internal Guides:",
                        text: "Created and updated internal documentation, UI guides, and customization templates to streamline handoffs for global team members."
                    },
                    {
                        highlight: "Performance & WCAG:",
                        text: "Optimized booking engine performance, cross-browser compatibility, and WCAG accessibility standards across desktop and mobile devices."
                    },
                    "Collaborated with global project managers and engineering leads to ensure accurate implementation and fast turnaround times for client requests."
                ]
            }
        ],

        // Image option (Matches `item.image` in your Accordion.jsx)
        image: {
            src: './src/images/access-work.jpeg',
            alt: "Access Group Hospitality Booking Interface Preview"
        },

        // Optional Custom Content block with custom styling class
        customContent: (
            <p>
                <strong>Key Achievement:</strong> Streamlined cross-regional UI handoffs between UK, US, and APAC engineering teams.
            </p>
        ),
        customContentClassName: "custom-highlight-box",

        // Multiple Footer Buttons / Links
        buttons: [
            {
                url: "https://www.theaccessgroup.com/",
                text: "Visit Access Group",
                title: "Go to Access Group website",
                className: "btn btn-primary btn-sm"
            },
            {
                url: "https://www.theaccessgroup.com/en-gb/hospitality/",
                text: "Hospitality Division",
                title: "Explore Access Hospitality",
                className: "btn btn-secondary btn-sm"
            }
        ]
    },

    {
        subtitle: "06/2023 - 06/2024",
        title: "UX/UI designer / Frontend developer",
        description: "SHR Group (USA company)",
        itemClassName: "",

        sections: [
            {
                heading: "Duties:",
                subheading: "CRS Platforms & Enterprise UI",
                bullets: [
                    {
                        highlight: "High-Volume Booking Engines:",
                        text: "Designed responsive hotel websites before moving into a specialized role customizing high-volume guest booking engines for major US clients."
                    },
                    {
                        highlight: "Windsurfer CRS:",
                        text: "Delivered custom direct-booking workflows and tailored UI for large US hotel and casino chains on the Windsurfer CRS platform."
                    },
                    {
                        highlight: "B2B Admin Tools:",
                        text: "Designed B2B interfaces and administrative tools for SHR's next-generation CRM/CRS platform, simplifying complex multi-property management tasks."
                    },
                    "Created wireframes, interactive prototypes, and mapped out edge cases to smooth out the guest booking journey and improve conversion rates.",
                    "Developed frontend components using HTML, CSS, vanilla JavaScript, and API integrations to bring designs to life with solid performance.",
                    "Maintained design systems and component libraries to keep user interfaces consistent across various client projects and team handoffs.",
                    "Tested and optimized web applications for fast loading times, cross-browser compatibility, and accessibility standards (WCAG).",
                    "Partnered with US product managers and engineers to refine designs based on usability feedback and client requirements."
                ]
            }
        ],

        image: {
            src: './src/images/shr-group.jpeg',
            alt: "SHR Group Windsurfer CRS Interface"
        },

        buttons: [
            {
                url: "https://www.theaccessgroup.com/en-gb/our-brands/shr/",
                text: "SHR Group",
                title: "SHR Group",
                className: "btn btn-primary btn-sm"
            }
        ]
    },

    {
        subtitle: "06/2019 - 06/2023",
        title: "Web designer / UX/UI designer",
        description: "Revmac Ltd (Irish company)",
        itemClassName: "item-one",

        sections: [
            {
                heading: "Duties:",
                subheading: "Modular Systems & Direct Booking UX",
                bullets: [
                    {
                        highlight: "Modular WordPress Architecture:",
                        text: "Co-architected a custom, highly scalable WordPress modular system—transitioning from a legacy proprietary CMS to an agile component-based framework adaptable to single properties and large hotel portfolios."
                    },
                    "Designed high-converting responsive websites and direct booking UX tailored for both single independent hotels and multi-property luxury hotel chains.",
                    "Bridged design and frontend development by creating reusable, component-driven UI modules using modern HTML, CSS, and vanilla JavaScript.",
                    "Engineered interactive user flows, custom media slideshows, and accessible UI patterns optimized for multi-property and single-hotel reservation engines.",
                    "Created wireframes, interactive prototypes, and edge-case user flows to streamline guest room selection and maximize direct booking conversions.",
                    "Conducted usability evaluations to identify checkout friction points, prioritizing high-leverage UI improvements that drive direct revenue for various hotel scales.",
                    "Collaborated directly with engineering teams to ensure pixel-perfect design implementation, accessibility compliance, and cross-device performance across all site deployments."
                ]
            }
        ],

        image: {
            src: './src/images/avvio-work.jpeg',
            alt: "Avvio / Revmac Luxury Hotel Web Design Showcase"
        },

        buttons: [
            {
                url: "https://www.avvio.com",
                text: "Avvio Website",
                title: "Avvio",
                className: "btn btn-primary btn-sm"
            },
            {
                url: "https://indd.adobe.com/view/40c28afd-8c39-4839-9475-655083403df5",
                text: "Portfolio 2020",
                title: "View Avvio Works Portfolio 2020",
                className: "btn btn-primary btn-sm"
            }
        ]
    },

    {
        subtitle: "03/2017 - 09/2017",
        title: "Web Designer Intern",
        description: "Revmac Ltd (avvio.com - Internet Business Solutions)",
        itemClassName: "",

        sections: [
            {
                heading: "Duties:",
                bullets: [
                    "Create website design using Avvio templates and Avvio CMS system (PHP, HTML, and CSS coding).",
                    "Develop site navigation by categorizing content.",
                    "Develop site content and graphics, designing images, icons, banners, and audio enhancements.",
                    "Create quality responsive mock-ups and prototypes.",
                    "Form creation and integration into websites using polldaddy.com third-level application.",
                    "Maintaining and updating already designed websites.",
                    "Keeping up to date with recent technological and software developments."
                ]
            }
        ],

        buttons: [
            {
                url: "https://www.avvio.com",
                text: "Avvio",
                className: "btn btn-primary btn-sm"
            },
            {
                url: "https://indd.adobe.com/view/bf1928be-ea1d-45bb-9096-4e576352109a",
                text: "Portfolio 2017",
                title: "Portfolio 2017",
                className: "btn btn-secondary btn-sm"
            }
        ]
    },

    {
        subtitle: "04/2006 - 06/2012",
        title: "Sales Assistant",
        description: "Shannon Airport",
        itemClassName: "item-one",

        sections: [
            {
                heading: "Duties:",
                bullets: [
                    "Serving customers in a fast-paced international retail environment.",
                    "Handling cash and operating point-of-sale register systems.",
                    "Responsible for stock control, pricing, and merchandising displays."
                ]
            }
        ],

        buttons: [
            {
                url: "https://www.shannonairport.ie",
                text: "Shannon Airport",
                title: "Shannon Airport",
                className: "btn btn-primary btn-sm"
            }
        ]
    }
];