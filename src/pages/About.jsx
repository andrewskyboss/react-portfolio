

import SectionTitle from "../components/SectionTitle/SectionTitle"
import Accordion from "../components/Accordion/Accordion"
import { educationHistoryAccordionDataNew } from "../components/Accordion/educationHistoryAccordionDataNew"
import { workHistoryAccordionDataNew } from "../components/Accordion/workHistoryAccordionDataNew"

import TwoColumnTextBlock from "../components/TwoColumnTextBlock/TwoColumnTextBlock"
import "../css/About.css"


function About() {
    return <div>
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
}

export default About