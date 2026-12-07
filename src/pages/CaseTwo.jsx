import SeoMeta from '../components/Seometa/SeoMeta'
import '../css/CaseTwo.css'
import SectionTitle from '../components/SectionTitle/SectionTitle'
import TwoColumnContentBlock from '../components/TwoColumnContentBlock/TwoColumnContentBlock'
import { caseTwoDataOne } from '../components/TwoColumnContentBlock/twoColumnBlocksData'
import { caseTwoDataTwo } from '../components/TwoColumnContentBlock/twoColumnBlocksData'
import ShowcaseSlider from '../components/ShowcaseSlider/ShowcaseSlider'
import { adriftHotelsGroup } from '../components/ShowcaseSlider/showcaseData'
import VisualJourneyBoard from '../components/VisualJourneyBoard/VisualJourneyBoard'
import { bookingRedesignJourney } from '../components/VisualJourneyBoard/visualJourneyData'

import { PORTFOLIO_URL, personSchema } from '../data/personSchema';

const caseTwoSchema = {
    '@context': 'https://schema.org',
    '@graph': [
        personSchema,
        {
            '@type': 'CreativeWork',
            '@id': `${PORTFOLIO_URL}/#case-two`,
            url: `${PORTFOLIO_URL}/#/project-two`,
            name: 'Adrift Hospitality Group — Booking Engine Design & Frontend Case Study',
            creator: { '@id': personSchema['@id'] },
        },
    ],
};


function CaseTwo() {
    return <>
        <SeoMeta
            title="Adrift Hospitality Booking Engine UX & Frontend | Andrej Cybovskij (Andrew Cybossky)"
            description="Booking engine UX/UI design and frontend engineering for Adrift Hospitality Group (9 properties) by Andrej Cybovskij (Andrew Cybossky) — streamlining room search, add-ons, checkout, and guest self-service on Windsurfer."
            path="/project-two"
            pageImage="images/AshoreHotelFrontjpeg.avif"
            schema={caseTwoSchema}
        />
        <div className="caseTwo">
            <section className='container-fluid section-module top-section no-animation'>
                <SectionTitle
                    title="Adrift Hospitality"
                    subtitle="Booking Engine Design & Frontend Project"
                />
                <TwoColumnContentBlock
                    {...caseTwoDataOne}
                    reverseOnMobile={false}
                />
            </section>
            <section className='container-fluid section-module'>
                <TwoColumnContentBlock
                    {...caseTwoDataTwo}
                    reverseOnMobile={false}
                />
            </section>
            <section className='container-fluid section-module'>
                <SectionTitle
                    title="Booking Journey Design"
                    subtitle=""
                    description='Interactive breakdown of the booking steps designed and implemented for the Windsurfer (ex-SHR) flow, highlighting key user touchpoints and UI transitions along the way.'
                />
                <VisualJourneyBoard
                    subheading="Booking Journey Design"
                    heading="A step-by-step look at the reservation and post-booking flow for Ashore Hotel on the Windsurfer (ex-SHR Group) booking engine, styled around the property’s brand identity and interactive panels."
                    layout="editorial"
                    steps={bookingRedesignJourney}
                    columnsDesktop={2}
                    mobileLayout="slider" // Switch to "stack" for a vertical 1 -> 2 -> 3 -> 4 column on mobile
                    backgroundImage="images/grid-bkg-01.svg"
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
                    title="Adrift Hospitality Group: Multi-Property Portfolio"
                    // subtitle=""
                    description='A showcase of properties across the Adrift Hospitality Group network, where I served as web designer and frontend developer. My work covered the group-level web presentation alongside custom booking engine UI designs for nine individual hotels in the collection.'
                />
                <ShowcaseSlider
                    items={adriftHotelsGroup}
                    visibleDesktop={5}
                    visibleTablet={3}
                    visibleMobile={1}
                    autoPlay={true}
                    zoomOnHover={true}
                // backgroundImage="./src/images/choice-01.jpg"
                // overlayColor="rgba(15, 23, 42, 0.65)"
                />
            </section>

        </div>
    </>

}
export default CaseTwo