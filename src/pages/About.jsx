import SeoMeta from "../components/Seometa/SeoMeta"
import SectionTitle from "../components/SectionTitle/SectionTitle"
import Accordion from "../components/Accordion/Accordion"
import { educationHistoryAccordionDataNew } from "../components/Accordion/educationHistoryAccordionDataNew"
import { workHistoryAccordionDataNew } from "../components/Accordion/workHistoryAccordionDataNew"
import TwoColumnTextBlock from "../components/TwoColumnTextBlock/TwoColumnTextBlock"
import "../css/About.css"

import { PORTFOLIO_URL, personSchema } from '../data/personSchema';

const aboutSchema = {
    '@context': 'https://schema.org',
    '@graph': [
        personSchema,
        {
            '@type': 'AboutPage',
            '@id': `${PORTFOLIO_URL}/#about`,
            url: `${PORTFOLIO_URL}/#/about`,
            name: 'About | Andrej Cybovskij (Andrew Cybossky) — UX/UI & Frontend Designer',
            about: { '@id': personSchema['@id'] },
        },
    ],
};


function About() {
    return <>
        <SeoMeta
            title="About | Andrej Cybovskij (Andrew Cybossky) — UX/UI & Frontend Designer"
            description="Learn about Andrej Cybovskij (Andrew Cybossky) — UX/UI Designer, Web Designer & Frontend Developer in Ireland. 350+ live hospitality sites shipped, paired with React engineering, design systems, and technical textile precision."
            path="/about"
            pageImage="images/tsogo-01.jpg"
            schema={aboutSchema}
        />
        <div>
            <section className="container-fluid section-module top-section no-animation">
                <TwoColumnTextBlock
                    contentColClassName="image-bkg"
                    titleHtml="<h1>About Me</h1>"
                    description="I’m a UX/UI Designer, Frontend Developer, and Product-minded builder who enjoys taking complex problems and turning them into clean, intuitive digital experiences. Over the past decade, I’ve designed, architected, and shipped 350+ commercial web platforms, booking engines, and multi-tier interfaces - working across the full lifecycle from early discovery and wireframing to production code. My path into digital products combines structured engineering logic with visual craft. That background shapes how I work today: I care just as much about system architecture, accessibility, and maintainable code as I do about typography, layout, and user flow. Lately, I actively integrate AI-assisted design and development workflows to prototype faster, validate ideas early, and deliver polished products without friction between design and engineering."
                />
            </section>
            <section className="container-fluid section-module">
                <SectionTitle
                    title="Work History"
                // subtitle="Websites, BE in Action"
                />
                <Accordion items={workHistoryAccordionDataNew} />
            </section>
            <section className="container-fluid section-module section-last">
                <SectionTitle
                    title="Education"
                    subtitle="Academic Foundation & Technical Certifications"
                />
                <Accordion items={educationHistoryAccordionDataNew} />
            </section>

        </div>
    </>

}

export default About