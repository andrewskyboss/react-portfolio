
import { hotelShowcaseData, hotelCardsData } from "../data/hotelData"
import HeroSlider from "../components/HeroSlider/HeroSlider"
import SectionTitle from "../components/SectionTitle/SectionTitle"
// import FigmaEmbed from "../components/FigmaEmbed/FigmaEmbed"
import ImageShowcase from "../components/ImageShowcase/ImageShowcase"
import CardGridSlider from "../components/CardGridSlider/CardGridSlider"
import TwoColumnTextBlock from "../components/TwoColumnTextBlock/TwoColumnTextBlock"
import ScrollShowcaseSlider from "../components/ScrollShowcaseSlider/ScrollShowcaseSlider"
import { topHotels } from "../components/ScrollShowcaseSlider/topHotels"
import { bottomHotels } from "../components/ScrollShowcaseSlider/bottomHotels"
import SeoMeta from "../components/Seometa/SeoMeta"
import '../css/Home.css'

const personAndPageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Person',
            '@id': 'https://andrewskyboss.github.io/react-portfolio/#andrej-cybovskij',
            name: 'Andrej Cybovskij',
            alternateName: [
                'Andrew Cybossky',
                'Andrej Cybovskij (Andrew Cybossky)',
            ],
            jobTitle: 'UX/UI Designer, Web Designer & Frontend Developer',
            description:
                'UX/UI Designer, Web Designer, and Frontend Developer with 300+ live hospitality websites and booking engine experiences shipped. Combines UX strategy, design systems, React/TypeScript development, and engineering precision.',
            url: 'https://andrewskyboss.github.io/react-portfolio/',
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Shannon',
                addressRegion: 'County Clare',
                addressCountry: 'Ireland',
            },
            knowsAbout: [
                'UX/UI Design',
                'Web Design',
                'Product Design',
                'Frontend Development',
                'React',
                'TypeScript',
                'Figma',
                'Design Systems',
                'Hospitality Booking Engine UX',
                'Responsive Web Architecture',
            ],
            sameAs: [
                'https://github.com/andrewskyboss',
            ],
        },
        {
            '@type': 'ProfilePage',
            '@id': 'https://andrewskyboss.github.io/react-portfolio/#home',
            url: 'https://andrewskyboss.github.io/react-portfolio/',
            name: 'Home | Andrej Cybovskij (Andrew Cybossky) — UX/UI & Web Designer Portfolio',
            mainEntity: {
                '@id': 'https://andrewskyboss.github.io/react-portfolio/#andrej-cybovskij',
            },
        },
    ],
};


function Home() {
    return <>
        <SeoMeta
            title="Home | Andrej Cybovskij (Andrew Cybossky) — UX/UI & Web Designer Portfolio"
            description="Portfolio of Andrej Cybovskij (Andrew Cybossky) — UX/UI Designer, Web Designer, and Frontend Developer. 300+ live hospitality sites & booking engines shipped, combining UX craft, design systems, and React execution."
            path=""
            pageImage="images/gnh-01.jpg"
            schema={personAndPageSchema}
        />
        <div className="home">
            {/* <section className="container-fluid section-module top-section no-animation">
                <div>
                    <div className="col-lg-6 col-sm-12 main-content-text-home">
                        <h1>UI/UX, Web Designer & <br></br>Frontend Developer</h1>
                    </div>
                    <div className="col-lg-6 col-sm-12 main-content-text-home image-bkg">
                        <p>
                            Experienced Web Designer & Frontend Developer with a proven track record of architecting, designing, and launching 350+ commercial digital products across diverse complexity tiers. Certified in Full-Stack Software Development and Multimedia Programming & Design (Code Institute), I combine systems thinking with pixel-perfect UI execution to deliver scalable, user-centric web applications.
                        </p>
                        <ul>
                            <li><b>Design Systems & UI:</b> Building scalable, accessible UI components and design tokens that keep products consistent.</li>
                            <li><b>Frontend Engineering:</b> Translating complex Figma prototypes into clean, responsive, and performant code.</li>
                            <li><b>User-Centric Process:</b> Bridging the gap between user research, wireframing, and production-ready applications.</li>
                        </ul>
                    </div>
                </div>

            </section> */}
            <section className="container-fluid section-module top-section no-animation">
                <TwoColumnTextBlock
                    contentColClassName="image-bkg"
                    titleHtml="<h1>UI/UX, Web Designer &amp;<br> Frontend Developer</h1>"
                    description="Experienced Web Designer & Frontend Developer with a proven track record of architecting, designing, and launching 350+ commercial digital products across diverse complexity tiers..."
                    bullets={[
                        { boldPrefix: "Design Systems & UI:", text: "Building scalable, accessible UI components and design tokens that keep products consistent." },
                        { boldPrefix: "Frontend Engineering:", text: "Translating complex Figma prototypes into clean, responsive, and performant code." },
                        { boldPrefix: "User-Centric Process:", text: "Bridging the gap between user research, wireframing, and production-ready applications." }
                    ]}
                />
                {/* <TwoColumnTextBlock
                    reverse={true}
                    subtitle="Methodology"
                    title="Systems Thinking & Pixel Precision"
                    description="Every interface is engineered with reusable tokens, clean component architecture, and WCAG accessibility compliance from day one."
                    buttons={[
                        { text: "Explore Case Studies", url: "#work", className: "btn btn-primary" },
                        { text: "Download CV", url: "/cv.pdf", className: "btn btn-secondary" }
                    ]}
                /> */}
            </section>
            <section className='container-fluid section-module'>
                <SectionTitle
                    title="Great National Hotels Digital Transformation"
                    subtitle="Scalable Design System & Template Engine for Great Northern Hotel Group"
                    description="To unify and elevate the web presence for GNH - one of our enterprise client portfolio brands - we architected a multi-brand design system powered by four core flexible templates. Each individual hotel property was redesigned to align with shared UX standards and booking workflows while rigorously adhering to its distinct brand identity, typography, and visual guidelines."
                    secondaryDescription="Select any example below to see a live website in action."
                    buttonText="Visit Great National Hotels Group website"
                    buttonHref="https://www.greatnationalhotels.com/"
                    buttonClassName='button btn btn-primary'
                />
                <ScrollShowcaseSlider
                    topRow={topHotels}
                    bottomRow={bottomHotels}
                    backgroundImage='images/gnh-01.jpg'
                />
            </section>
            <section className="container-fluid section-module">
                <SectionTitle
                    title="Live UI/UX Showcase"
                    subtitle="Websites, BE in Action"
                    description="Select any example below to explore the live, fully functional booking interface."
                />
                <CardGridSlider cards={hotelCardsData} columnsClass="col-lg-6 col-sm-12" />
            </section>
            <section className="container-fluid section-module">
                <SectionTitle
                    title="Booking Engine UI/UX Showcase"
                    description="A collection of custom booking engine interfaces designed to optimize the reservation flow, increase direct bookings, and deliver frictionless user journeys across all screen sizes. Each solution focuses on intuitive navigation, accessible UI components, and high-performance design."
                    secondaryDescription="Select any example below to explore the live, fully functional booking interface."
                />
                <ImageShowcase
                    items={hotelShowcaseData}
                    columnsClass="col-lg-4 col-sm-12 mb-4"
                />
            </section>
            <section className="container-fluid section-module section-last">
                <SectionTitle
                    title="Live UI/UX Showcase"
                    subtitle="Websites, BE in Action"
                    description="A collection of custom booking engine interfaces designed to optimize the reservation flow, increase direct bookings, and deliver frictionless user journeys across all screen sizes. Each solution focuses on intuitive navigation, accessible UI components, and high-performance design."
                    secondaryDescription="Select any example below to explore the live, fully functional booking interface."
                    linkText="Choice (Elevate) Hotel Group redesign"
                    linkHref="https://www.choicehotelgroup.ie"
                    linkTitle="Choice (Elevate) Hotel Group redesign"
                />
                <HeroSlider></HeroSlider>
            </section>
            {/* <section className="container-fluid section-module">
                <SectionTitle
                    title="Figma UI/UX Showcase"
                    subtitle="Choice (Elevate) Hotel Group redesign"
                    buttonText='Visit website'
                    buttonHref='https://www.choicehotelgroup.ie'
                    buttonClassName='button btn btn-primary'
                />
                <FigmaEmbed
                    embedUrl="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FyMRckWqcI7scF3rgBlpREN%2FPresentation%3Fnode-id%3D3%253A2%26scaling%3Dmin-zoom%26page-id%3D0%253A1%26starting-point-node-id%3D3%253A2"
                    title="Internal System Updates"
                    height="90vh"
                />
            </section> */}
            {/* <section className="container-fluid section-module  ">
                <SectionTitle
                    title="Internal System Updates: Figma UI/UX Case Studies"
                    subtitle="New Blocks for Hotel websites"
                />
                <FigmaEmbed
                    embedUrl="https://embed.figma.com/proto/ZSXEJcAzWC539Wr703q072/New-Blocks?node-id=66-616&p=f&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&embed-host=share"
                    title="Internal System Updates"
                    height="90vh"
                />
            </section> */}
        </div>
    </>
}

export default Home