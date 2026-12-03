import './Footer.css';
import MarqueeSlider from '../MarqueeSlider/MarqueeSlider';
import { techStackItems } from '../MarqueeSlider/techStackData';
import SectionTitle from '../SectionTitle/SectionTitle';

function Footer() {
    return (
        <footer className="container-fluid">
            <div className="row footer-container">
                <SectionTitle
                    // title="Live UI/UX Showcase"
                    // subtitle="My projects showcase"
                    description="Selected Hospitality Projects"
                    secondaryDescription=""
                />
                <MarqueeSlider
                    items={techStackItems}
                    direction="left"
                    speed={75}
                    className="marqueeSection"
                    align="centre"
                />
                <div className="container-fluid social-links-container">
                    <ul className="list-inline social-links text-center">
                        <li className="list-inline-item">
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://www.linkedin.com/in/andrew-cybossky"
                                aria-label="Go to LinkedIn website"
                                title="Go to LinkedIn website"
                            >
                                <i className="fab fa-linkedin-in" aria-hidden="true"></i>
                                <span className="sr-only">LinkedIn</span>
                            </a>
                        </li>
                        <li className="list-inline-item">
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://github.com/andrewskyboss"
                                aria-label="Go to Github website"
                                title="Go to Github website"
                            >
                                <i className="fab fa-github" aria-hidden="true"></i>
                                <span className="sr-only">Github</span>
                            </a>
                        </li>
                        <li className="list-inline-item">
                            <a
                                target="_blank"
                                rel="noopener noreferrer"
                                href="https://codepen.io/newcapulet/pens/showcase"
                                aria-label="Go to Codepen website"
                                title="Go to Codepen website"
                            >
                                <i className="fab fa-codepen" aria-hidden="true"></i>
                                <span className="sr-only">Codepen</span>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}
export default Footer