import SeoMeta from '../components/Seometa/SeoMeta'
import '../css/CaseOne.css'
// import TwoColumnTextBlock from '../components/TwoColumnTextBlock/TwoColumnTextBlock'
import SectionTitle from '../components/SectionTitle/SectionTitle'
import FigmaEmbed from '../components/FigmaEmbed/FigmaEmbed'
import TwoColumnContentBlock from '../components/TwoColumnContentBlock/TwoColumnContentBlock'
import { caseOneDataOne } from '../components/TwoColumnContentBlock/twoColumnBlocksData'
import { caseOneDataTwo } from '../components/TwoColumnContentBlock/twoColumnBlocksData'
import HeroSliderNew from '../components/HeroSliderNew/HeroSliderNew'
import { colorCodingSlides } from '../data/projectSlidesData'
import BeforeAfterSlider from '../components/BeforeAfterSlider/BeforeAfterSlider'
import { uiComparisonItems } from '../components/BeforeAfterSlider/beforeAfterData'
import ShowcaseSlider from '../components/ShowcaseSlider/ShowcaseSlider'
import { fiveHotelsGroup } from '../components/ShowcaseSlider/showcaseData'

import { PORTFOLIO_URL, personSchema } from '../data/personSchema';

const caseOneSchema = {
    '@context': 'https://schema.org',
    '@graph': [
        personSchema,
        {
            '@type': 'CreativeWork',
            '@id': `${PORTFOLIO_URL}/#case-one`,
            url: `${PORTFOLIO_URL}/#/project-one`,
            name: 'Choice Hotel Group — Multi-Property Hospitality Web Design & Frontend Case Study',
            creator: { '@id': personSchema['@id'] },
        },
    ],
};

function CaseOne() {
    return <>
        <SeoMeta
            title="Choice Hotel Group Case Study | Andrej Cybovskij (Andrew Cybossky)"
            description="UX/UI design and frontend architecture for Choice Hotel Group by Andrej Cybovskij (Andrew Cybossky) — unifying a 5-hotel hospitality portfolio into a cohesive, conversion-driven web experience."
            path="/project-one"
            pageImage="images/choice-01.jpg"
            schema={caseOneSchema}
        />
        <div className="caseOne">
            {/* <section className="container-fluid section-module top-section no-animation">
                <TwoColumnTextBlock
                    reverse={true}
                    subtitle="Case Study:"
                    title="Choice Hotel Group (formerly Elevate Hotel Group)"
                    titleHtml="<h4>Case Study:</h4><br><h1>Choice Hotel Group</h1><br><h3>(formerly Elevate Hotel Group)</h3><h5>Role (UX/UI Designer & Frontend)</h5>"
                    description="Every interface is engineered with reusable tokens, clean component architecture, and WCAG accessibility compliance from day one."
                    buttons={[
                        { text: "Explore Case Studies", url: "#work", className: "btn btn-primary" },
                        { text: "Download CV", url: "/cv.pdf", className: "btn btn-secondary" }
                    ]}
                />
            </section> */}
            <section className='container-fluid section-module top-section no-animation'>
                <SectionTitle
                    title="Choice Hotel Group"
                    subtitle="Project Example"
                />
                <TwoColumnContentBlock
                    {...caseOneDataOne}
                    reverseOnMobile={false}
                />
            </section>
            <section className='container-fluid section-module'>
                <TwoColumnContentBlock
                    {...caseOneDataTwo}
                    reverseOnMobile={false}
                />
            </section>
            <section className="container-fluid section-module">
                <SectionTitle
                    title="Initial Concept - Figma Showcase"
                    subtitle="Choice (Elevate) Hotel Group. Built from scratch on a dark navy palette with distinct accent colors separating hotels, restaurants, and group services"
                // buttonText='Visit website'
                // buttonHref='https://www.choicehotelgroup.ie'
                // buttonClassName='button btn btn-primary'
                />
                <FigmaEmbed
                    embedUrl="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FyMRckWqcI7scF3rgBlpREN%2FPresentation%3Fnode-id%3D3%253A2%26scaling%3Dmin-zoom%26page-id%3D0%253A1%26starting-point-node-id%3D3%253A2"
                    title="Internal System Updates"
                    height="90vh"
                />
            </section>
            <section className='container-fluid section-module'>
                <SectionTitle
                    title="Structured Color Coding Showcase"
                    subtitle=""
                />
                <HeroSliderNew
                    slides={colorCodingSlides}
                />
            </section>
            <section className='container-fluid section-module'>
                <SectionTitle
                    title="Interface Comparison"
                    subtitle=""
                />
                <BeforeAfterSlider
                    {...uiComparisonItems[2]}
                />
            </section>
            <section className="container-fluid section-module section-last">
                <SectionTitle
                    title="Choice Hotel Group Hotel Portfolio"
                    // subtitle=""
                    description='A showcase of five properties within the Choice Hotel Group network, where I worked as a web designer and frontend developer - including custom booking engine UI design for selected hotels alongside their group-level presentation'
                />
                {/* <MarqueeSlider
                    items={choiceHotelsItems}
                    direction="right"
                    speed={75}
                    className="marqueeSection"
                    align="centre"
                /> */}
                <ShowcaseSlider
                    items={fiveHotelsGroup}
                    visibleDesktop={5}
                    visibleTablet={3}
                    visibleMobile={1}
                    autoPlay={false}
                    zoomOnHover={true}
                // backgroundImage="./src/images/choice-01.jpg"
                // overlayColor="rgba(15, 23, 42, 0.65)"
                />

            </section>
        </div>
    </>

}
export default CaseOne