import '../css/Test.css'
import TwoColumnTextBlock from '../components/TwoColumnTextBlock/TwoColumnTextBlock'
import PrimaryButton from '../components/PrimaryButton'
import SectionTitle from '../components/SectionTitle/SectionTitle'
import HeroSliderNew from '../components/HeroSliderNew/HeroSliderNew'
import { customProjectSlides } from '../data/projectSlidesData'
import ScrollShowcaseSlider from '../components/ScrollShowcaseSlider/ScrollShowcaseSlider'
import { topHotels } from '../components/ScrollShowcaseSlider/topHotels'
import { bottomHotels } from '../components/ScrollShowcaseSlider/bottomHotels'
import Accordion from '../components/Accordion/Accordion'
import { educationHistoryAccordionDataNew } from '../components/Accordion/educationHistoryAccordionDataNew'
import MarqueeSlider from '../components/MarqueeSlider/MarqueeSlider'
import { techStackItems } from '../components/MarqueeSlider/techStackData'
import TwoColumnContentBlock from '../components/TwoColumnContentBlock/TwoColumnContentBlock'
import { architectureHighlightsBlock, projectOverviewBlock } from '../components/TwoColumnContentBlock/projectsBlocksData'
import BeforeAfterSlider from '../components/BeforeAfterSlider/BeforeAfterSlider'
import { uiComparisonItems } from '../components/BeforeAfterSlider/beforeAfterData'
import ShowcaseSlider from '../components/ShowcaseSlider/ShowcaseSlider'
import { fiveHotelsGroup, eightPartnerLogos } from '../components/ShowcaseSlider/showcaseData'
import VisualJourneyBoard from '../components/VisualJourneyBoard/VisualJourneyBoard'
import { bookingRedesignJourney } from '../components/VisualJourneyBoard/visualJourneyData'



function Test() {
    return <div className="test">
        <section className="container-fluid section-module top-section no-animation">
            <TwoColumnTextBlock
                contentColClassName="image-bkg"
                titleHtml="<h1>Test</h1>"
                description="Experienced Web Designer & Frontend Developer with a proven track record of architecting, designing, and launching 350+ commercial digital products across diverse complexity tiers..."
                bullets={[
                    { boldPrefix: "Design Systems & UI:", text: "Building scalable, accessible UI components and design tokens that keep products consistent." },
                    { boldPrefix: "Frontend Engineering:", text: "Translating complex Figma prototypes into clean, responsive, and performant code." },
                    { boldPrefix: "User-Centric Process:", text: "Bridging the gap between user research, wireframing, and production-ready applications." }
                ]}
            />
            <TwoColumnTextBlock
                reverse={true}
                subtitle="Methodology"
                title="Systems Thinking & Pixel Precision"
                description="Every interface is engineered with reusable tokens, clean component architecture, and WCAG accessibility compliance from day one."
                buttons={[
                    { text: "Explore Case Studies", url: "#work", className: "btn btn-primary" },
                    { text: "Download CV", url: "/cv.pdf", className: "btn btn-secondary" }
                ]}
            />
        </section>
        <section className='container-fluid section-module'>
            <TwoColumnContentBlock
                {...projectOverviewBlock}
            />
            <TwoColumnContentBlock
                {...architectureHighlightsBlock}
            />
            {/* You can also pass inline overrides or custom props per instance */}
            <TwoColumnContentBlock
                leftColumn={{
                    title: 'Have a Similar Project in Mind?',
                    description: 'Reach out to discuss UX/UI design, frontend architecture, or collaboration.',
                    buttons: [
                        { label: 'Get in Touch', to: '/contact', variant: 'btn-primary' }
                    ]
                }}
                rightColumn={{
                    customContent: <p className="mb-0">Available for UX/UI, Product Design, and Frontend roles.</p>
                }}
            />
        </section>
        <section className='container-fluid section-module'>
            <SectionTitle
                title="Great National Hotels Digital Transformation"
                subtitle="Scalable Design System & Template Engine for Great Northern Hotel Group"
                description="To unify and elevate the web presence for GNH - one of our enterprise client portfolio brands - we architected a multi-brand design system powered by four core flexible templates. Each individual hotel property was redesigned to align with shared UX standards and booking workflows while rigorously adhering to its distinct brand identity, typography, and visual guidelines."
                secondaryDescription="Select any example below to explore the live, fully functional booking interface."
                linkText="Visit Great National Hotels Group website"
                linkHref="https://www.greatnationalhotels.com/"
                linkTitle="Visit Great National Hotels Group website"
            />
            <ScrollShowcaseSlider
                topRow={topHotels}
                bottomRow={bottomHotels}
                backgroundImage='./src/images/gnh-01.jpg'
            />
        </section>
        <section className='container-fluid section-module'>
            <SectionTitle
                title="Education"
                subtitle=""
                description=""
                secondaryDescription=""
                linkText=" website"
                linkHref="/"
                linkTitle="Visi website"
            />
            <Accordion items={educationHistoryAccordionDataNew} />

        </section>
        <section className="container-fluid section-module">
            <PrimaryButton btnprimary={{ title: 'Click here and go', URL: '/', hovertext: 'Go to website' }}></PrimaryButton>
        </section>
        <section className="container-fluid section-module">
            <SectionTitle
                title="Live UI/UX Showcase"
                subtitle="Websites, BE in Action"
                description="A collection of custom booking engine interfaces designed to optimize the reservation flow, increase direct bookings, and deliver frictionless user journeys across all screen sizes. Each solution focuses on intuitive navigation, accessible UI components, and high-performance design."
                secondaryDescription="Select any example below to explore the live, fully functional booking interface."
                linkText="Choice (Elevate) Hotel Group redesign"
                linkHref="https://www.choicehotelgroup.ie"
                linkTitle="Choice (Elevate) Hotel Group redesign"
            />
            <HeroSliderNew slides={customProjectSlides}></HeroSliderNew>
        </section>
        <section className='container-fluid section-module'>
            <h2>Interface Comparison</h2>
            <BeforeAfterSlider {...uiComparisonItems[0]} maxHeightVh={80} />

            <h2 className="mt-5">Full-Page Audit</h2>
            <BeforeAfterSlider {...uiComparisonItems[1]} maxHeightVh={80} />
        </section>
        <section className='container-fluid section-module'>
            {/* 5 Hotels: Static 5-column row on Desktop/Tablet, auto-switches to 1-card slider on Mobile */}
            <ShowcaseSlider
                items={fiveHotelsGroup}
                visibleDesktop={5}
                visibleTablet={5}
                visibleMobile={1}
                autoPlay={false}
                zoomOnHover={true}
                backgroundImage="/assets/imgs/section-bg.jpg"
                overlayColor="rgba(15, 23, 42, 0.65)"
            />
            {/* 8 Logos: 4 on Desktop, 2 on Tablet, 1 on Mobile, sliding 4 at a time with SVG backdrop */}
            <ShowcaseSlider
                items={eightPartnerLogos}
                visibleDesktop={4}
                visibleTablet={2}
                visibleMobile={1}
                slideStep="page"
                autoPlay={true}
                autoPlayInterval={4500}
                direction="left"
                aspectRatio="4 / 3"
                backgroundSvg={
                    <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
                        <path
                            fill="rgba(0, 0, 0, 0.03)"
                            d="M0,160L80,170.7C160,181,320,203,480,197.3C640,192,800,160,960,149.3C1120,139,1280,149,1360,154.7L1440,160L1440,320L0,320Z"
                        />
                    </svg>
                }
            />
        </section>
        <section className='container-fluid section-module'>
            <VisualJourneyBoard
                subheading="Process & Execution"
                heading="From UX Audit to Live Rollout"
                steps={bookingRedesignJourney}
                columnsDesktop={2}
                mobileLayout="slider" // Switch to "stack" for a vertical 1 -> 2 -> 3 -> 4 column on mobile
                backgroundImage="./src/images/grid-bkg-01.svg"
                // overlayColor="rgba(15, 23, 42, 0.52)"
                backgroundGraphic={
                    <svg viewBox="0 0 1440 400" preserveAspectRatio="none">
                        <circle cx="1280" cy="80" r="220" fill="rgba(255, 255, 255, 0.04)" />
                        <circle cx="140" cy="340" r="180" fill="rgba(255, 255, 255, 0.03)" />
                    </svg>
                }
            />
        </section>
        <section className='container-fluid section-module section-last'>
            <SectionTitle
                title="Some projects in one line"
            />
            <MarqueeSlider
                items={techStackItems}
                direction="right"
                speed={75}
                className="marqueeSection"
                align="centre"
            />
        </section>

    </div>
}
export default Test