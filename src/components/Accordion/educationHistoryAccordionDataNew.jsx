export const educationHistoryAccordionDataNew = [
    {
        // Header / Trigger info
        subtitle: "2020 - 2021",
        title: "Software Development",
        description: "Code Institute",
        itemClassName: "item-two", // Custom class for styling this specific accordion item

        // Multi-section headings, subheadings, and highlighted bullets
        sections: [
            {
                heading: "Core Subjects & Technologies:",
                subheading: "",
                bullets: [
                    {
                        highlight: "Front-End Technologies:",
                        text: "HTML5, CSS3, JavaScript (ES6+), Front-End Development, Responsive Design, DOM Manipulation.",
                        highlightColor: "var(--color-brand-1-)"
                    },
                    {
                        highlight: "Back-End Development:",
                        text: "Python, Django framework, REST APIs, Object-Oriented Programming (OOP)."
                    },
                    {
                        highlight: "Databases & Data Management:",
                        text: "Relational Databases (PostgreSQL), NoSQL (MongoDB), Database Design & CRUD operations.."
                    },
                    {
                        highlight: "Development Tools & Workflow:",
                        text: "Git, GitHub, Agile methodologies, Test-Driven Development (TDD), Heroku deployment, CI/CD basics.",

                    }
                ]
            },
            {
                heading: "Key Practical Projects:",
                subheading: "",
                bullets: [
                    {
                        highlight: "Interactive Front-End Application:",
                        text: "Developed a responsive, user-facing web app focusing on modern HTML/CSS and JavaScript interactivity.",
                        highlightColor: "var(--color-brand-1-)"
                    },
                    {
                        highlight: "Data-Driven / Full-Stack Application:",
                        text: "Built a full-stack Python and Django application utilizing MongoDB/PostgreSQL, featuring user authentication, CRUD data management, and secure backend logic."
                    },
                    {
                        highlight: "Internal Guides:",
                        text: "Created and updated internal documentation, UI guides, and customization templates to streamline handoffs for global team members."
                    },
                    {
                        highlight: "E-Commerce / Enterprise-Grade Full-Stack Project:",
                        text: "Created a comprehensive full-stack e-commerce platform featuring secure payment integration, relational database architecture, and advanced business logic."
                    },
                    // "ttt"
                ]
            }
        ],

        // Image option (Matches `item.image` in your Accordion.jsx)
        image: {
            src: './src/images/code-institute.jpeg',
            alt: "Access Group Hospitality Booking Interface Preview"
        },

        // Optional Custom Content block with custom styling class
        // customContent: (
        //     <p>
        //         <strong>Key Achievement:</strong> Streamlined cross-regional UI handoffs between UK, US, and APAC engineering teams.
        //     </p>
        // ),
        customContentClassName: "custom-highlight-box",

        // Multiple Footer Buttons / Links
        buttons: [
            {
                url: "https://andrewskyboss.github.io/milestone-project-01",
                text: "Milestone Project 1",
                title: "User Centric Front-End Development",
                className: "btn btn-primary  btn-sm"
            },
            {
                url: "https://andrewskyboss.github.io/milestone-project-02",
                text: "Milestone Project 2",
                title: "Interactive Front-End Development",
                className: "btn btn-secondary btn-sm"
            }
            // {
            //     url: "https://andrewskyboss.github.io/milestone-project-03",
            //     text: "Milestone Project 3",
            //     title: "Python and Data Centric Development",
            //     className: "btn btn-primary btn-sm"
            // },
            // {
            //     url: "https://andrewskyboss.github.io/milestone-project-04",
            //     text: "Milestone Project 4",
            //     title: "Full Stack Frameworks with Django",
            //     className: "btn btn-secondary btn-sm"
            // }
        ]
    },
    {
        // Header / Trigger info
        subtitle: "2014 - 2018",
        title: "BSc (Honours) in Multimedia Programming & Design",
        description: "Technological University of the Shannon (TUS / formerly LIT)",
        itemClassName: "", // Custom class for styling this specific accordion item

        // Multi-section headings, subheadings, and highlighted bullets
        sections: [
            {
                heading: "Core Subjects & Competencies:",
                subheading: "",
                bullets: [
                    {
                        highlight: "Web Design & Front-End Development:",
                        text: "HTML5, CSS3, JavaScript, Java, Responsive Web Design, Content Management Systems (CMS), Web Architecture.",
                        highlightColor: "var(--color-brand-1-)"
                    },
                    {
                        highlight: "UI/UX & Digital Product Design:",
                        text: "User Interface Design, User Experience (UX) Research, Wireframing & Prototyping, Human-Computer Interaction (HCI), Usability Testing."
                    },
                    {
                        highlight: "Software & Interactive Programming:",
                        text: "Object-Oriented Programming (OOP), Application Development, Interactive Media Scripting, Database Systems."
                    },
                    {
                        highlight: "Digital Media & Visual Design:",
                        text: "Graphic Design, Digital Imaging, Typography, 2D/3D Modelling & Animation, Audio/Video Production.",
                        highlightColor: "var(--color-brand-1-)"
                    }
                ]
            },
            {
                heading: "Key Academic & Capstone Projects:",
                subheading: "",
                bullets: [
                    {
                        highlight: "Final Year Honours Project:",
                        text: "Designed and engineered a comprehensive interactive web/digital product from concept and UX research through to front-end implementation and usability testing."
                    },
                    {
                        highlight: "Interactive Web & Media Applications:",
                        text: "Developed dynamic, responsive web interfaces and multimedia systems integrating custom visual assets, database connectivity, and user-centered navigation."
                    },
                    // "Developed dynamic"
                ]
            }
        ],

        // Image option (Matches `item.image` in your Accordion.jsx)
        image: {
            src: './src/images/multimedia-design.jpeg',
            alt: "Technological University of the Shannon codding image"
        },

        // Optional Custom Content block with custom styling class
        // customContent: (
        //     <p>
        //         <strong>Key Achievement:</strong> Streamlined cross-regional UI handoffs between UK, US, and APAC engineering teams.
        //     </p>
        // ),
        customContentClassName: "custom-highlight-box",

        // Multiple Footer Buttons / Links
        buttons: [
            {
                url: "https://tus.ie/",
                text: "University website",
                title: "University website",
                className: "btn btn-primary btn-sm"
            }
            // {
            //     url: "https://andrewskyboss.github.io/milestone-project-04",
            //     text: "Milestone Project 4",
            //     title: "Full Stack Frameworks with Django",
            //     className: "btn btn-secondary btn-sm"
            // }
        ]
    },
    {
        // Header / Trigger info
        subtitle: "2012 - 2014",
        title: "Certificate in Business Administration",
        description: "Clare VEC Adult Education Centre (now LCETB)",
        itemClassName: "item-two", // Custom class for styling this specific accordion item

        // Multi-section headings, subheadings, and highlighted bullets
        sections: [
            {
                heading: "Core Subjects & Competencies:",
                subheading: "",
                bullets: [
                    {
                        highlight: "Business Operations & Management:",
                        text: "Business Administration, Office Procedures, Project & Time Management, Organizational Structure.",
                        highlightColor: "var(--color-brand-1-)"
                    },
                    {
                        highlight: "Finance & Accounting:",
                        text: "Bookkeeping, Payroll Administration, Financial Record-Keeping, Budgeting Basics."
                    },
                    {
                        highlight: "IT & Office Software:",
                        text: "Microsoft Office Suite (Word, Excel, PowerPoint, Access), Data Entry, Digital Documentation & Spreadsheets."
                    },
                    {
                        highlight: "Business Communications:",
                        text: "Professional Correspondence, Customer Service, Report Writing, Interpersonal & Team Communication.",
                        highlightColor: "var(--color-brand-1-)"
                    }
                ]
            }
            // {
            //     heading: "Key Academic & Capstone Projects:",
            //     subheading: "",
            //     bullets: [
            //         {
            //             highlight: "Final Year Honours Project:",
            //             text: "Designed and engineered a comprehensive interactive web/digital product from concept and UX research through to front-end implementation and usability testing."
            //         },
            //         {
            //             highlight: "Interactive Web & Media Applications:",
            //             text: "Developed dynamic, responsive web interfaces and multimedia systems integrating custom visual assets, database connectivity, and user-centered navigation."
            //         },
            //         "Developed dynamic"
            //     ]
            // }
        ],

        // Image option (Matches `item.image` in your Accordion.jsx)
        image: {
            src: './src/images/business-studies.jpeg',
            alt: "Limerick and Clare Education and Training Boards image"
        },

        // Optional Custom Content block with custom styling class
        // customContent: (
        //     <p>
        //         <strong>Key Achievement:</strong> Streamlined cross-regional UI handoffs between UK, US, and APAC engineering teams.
        //     </p>
        // ),
        customContentClassName: "custom-highlight-box",

        // Multiple Footer Buttons / Links
        buttons: [
            {
                url: "https://lcetb.ie/",
                text: "Limerick and Clare Education and Training Boards website",
                title: "Limerick and Clare Education and Training Boards website",
                className: "btn btn-primary btn-sm"
            }
            // {
            //     url: "https://andrewskyboss.github.io/milestone-project-04",
            //     text: "Milestone Project 4",
            //     title: "Full Stack Frameworks with Django",
            //     className: "btn btn-secondary btn-sm"
            // }
        ]
    },
    {
        // Header / Trigger info
        subtitle: "2003 - 2005",
        title: "Master's Degree in Technical Engineering (Textiles Technology)",
        description: "Kaunas University of Technology (KTU), Lithuania",
        itemClassName: "", // Custom class for styling this specific accordion item

        // Multi-section headings, subheadings, and highlighted bullets
        sections: [
            {
                heading: "Core Subjects & Competencies:",
                subheading: "",
                bullets: [
                    {
                        highlight: "Materials Science & Engineering:",
                        text: "Technical Textiles, Polymer & Fiber Mechanics, Material Durability & Performance Testing.",
                        highlightColor: "var(--color-brand-1-)"
                    },
                    {
                        highlight: "Research & Analytical Methods:",
                        text: "Experimental Design, Quality Assurance & Control, Statistical Data Analysis, Technical Documentation."
                    },
                    // {
                    //     highlight: "Software & Interactive Programming:",
                    //     text: "Object-Oriented Programming (OOP), Application Development, Interactive Media Scripting, Database Systems."
                    // },
                    {
                        highlight: "Manufacturing & CAD Systems:",
                        text: "Industrial Production Processes, Garment & Product Engineering, Computer-Aided Design (CAD) Fundamentals.",
                        highlightColor: "var(--color-brand-1-)"
                    }
                ]
            },
            {
                heading: "Master's Thesis:",
                subheading: "",
                bullets: [
                    // {
                    //     highlight: "Final Year Honours Project:",
                    //     text: "Designed and engineered a comprehensive interactive web/digital product from concept and UX research through to front-end implementation and usability testing."
                    // },
                    {
                        highlight: "Strength Analysis of Knots in High-Performance Technical Fabrics:",
                        text: "Conducted experimental research and mechanical stress testing on high-tenacity technical fibers (including Kevlar, Spectra, and Nomex) to evaluate structural integrity and knot efficiency."
                    },
                    // "Developed dynamic"
                ]
            }
        ],

        // Image option (Matches `item.image` in your Accordion.jsx)
        image: {
            src: './src/images/knot-img.jpeg',
            alt: "Textiles Technology image"
        },

        // Optional Custom Content block with custom styling class
        // customContent: (
        //     <p>
        //         <strong>Key Achievement:</strong> Streamlined cross-regional UI handoffs between UK, US, and APAC engineering teams.
        //     </p>
        // ),
        customContentClassName: "custom-highlight-box",

        // Multiple Footer Buttons / Links
        buttons: [
            {
                url: "https://en.ktu.edu/",
                text: "University website",
                title: "University website",
                className: "btn btn-primary btn-sm"
            }
            // {
            //     url: "https://andrewskyboss.github.io/milestone-project-04",
            //     text: "Milestone Project 4",
            //     title: "Full Stack Frameworks with Django",
            //     className: "btn btn-secondary btn-sm"
            // }
        ]
    },
    {
        // Header / Trigger info
        subtitle: "1999 - 2003",
        title: "Bachelor's Degree in Technical Engineering (Textiles Technology)",
        description: "Kaunas University of Technology (KTU), Lithuania",
        itemClassName: "item-two", // Custom class for styling this specific accordion item

        // Multi-section headings, subheadings, and highlighted bullets
        sections: [
            {
                heading: "Core Subjects & Competencies:",
                subheading: "",
                bullets: [
                    {
                        highlight: "Material Science & Fiber Physics:",
                        text: "Textile Physics, Chemistry of Fibers & Polymers, Structure and Properties of Technical Fabrics.",
                        highlightColor: "var(--color-brand-1-)"
                    },
                    {
                        highlight: "Manufacturing & Production Technology:",
                        text: "Spinning, Weaving, Knitting Technologies, Finishing Processes, and Quality Control Systems."
                    },
                    {
                        highlight: "Product Design & Engineering:",
                        text: "Garment Construction, Pattern Grading, Computer-Aided Design (CAD) for Textiles, and Industrial Process Optimization."
                    },
                    {
                        highlight: "Engineering Mathematics & Mechanics:",
                        text: "Applied Mechanics, Material Strength, Technical Drafting, and Applied Statistics.",
                        highlightColor: "var(--color-brand-1-)"
                    }
                ]
            },
            {
                heading: "Key Academic & Practical Projects:",
                subheading: "",
                bullets: [
                    {
                        highlight: "Fabric Analysis & Testing Project:",
                        text: "Evaluated the physical, mechanical, and tensile properties of various textile structures under controlled stress environments."
                    },
                    {
                        highlight: "Garment Design & Production Project:",
                        text: "Managed the end-to-end development cycle of technical and consumer textile products, from initial pattern drafting to final technological realization."
                    },
                    // "Developed dynamic"
                ]
            }
        ],

        // Image option (Matches `item.image` in your Accordion.jsx)
        image: {
            src: './src/images/bachelor-ktu.jpeg',
            alt: "Textiles Technology image"
        },

        // Optional Custom Content block with custom styling class
        // customContent: (
        //     <p>
        //         <strong>Key Achievement:</strong> Streamlined cross-regional UI handoffs between UK, US, and APAC engineering teams.
        //     </p>
        // ),
        customContentClassName: "custom-highlight-box",

        // Multiple Footer Buttons / Links
        buttons: [
            {
                url: "https://en.ktu.edu/",
                text: "University website",
                title: "University website",
                className: "btn btn-primary btn-sm"
            }
            // {
            //     url: "https://andrewskyboss.github.io/milestone-project-04",
            //     text: "Milestone Project 4",
            //     title: "Full Stack Frameworks with Django",
            //     className: "btn btn-secondary btn-sm"
            // }
        ]
    }

]