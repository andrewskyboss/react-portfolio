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
            description="Learn about Andrej Cybovskij (Andrew Cybossky) — UX/UI Designer, Web Designer & Frontend Developer in Ireland. 300+ live hospitality sites shipped, paired with React engineering, design systems, and technical textile precision."
            path="/about"
            pageImage="images/tsogo-01.jpg"
            schema={aboutSchema}
        />
        <div>
            <section className="container-fluid section-module top-section no-animation">
                <TwoColumnTextBlock
                    contentColClassName="image-bkg"
                    titleHtml="<h1>Abaut Me</h1>"
                    description="Experienced Web Designer & Frontend Developer with a proven track record of architecting, designing, and launching 350+ commercial digital products across diverse complexity tiers..."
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