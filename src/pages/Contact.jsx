import SeoMeta from '../components/Seometa/SeoMeta'
import '../css/Contact.css'
import SectionTitle from '../components/SectionTitle/SectionTitle'
import ContactForm from '../components/ContactForm/ContactForm'
import { useNavigate } from 'react-router-dom'
import { createWeb3FormsSender } from '../services/emailProviders'
import { PORTFOLIO_URL, personSchema } from '../data/personSchema';

const contactSchema = {
    '@context': 'https://schema.org',
    '@graph': [
        personSchema,
        {
            '@type': 'ContactPage',
            '@id': `${PORTFOLIO_URL}/#contact`,
            url: `${PORTFOLIO_URL}/#/contact`,
            name: 'Contact | Andrej Cybovskij (Andrew Cybossky) — UX/UI & Frontend Designer',
            mainEntity: { '@id': personSchema['@id'] },
        },
    ],
};

const sendToWeb3Forms = createWeb3FormsSender();

function Contact() {
    const navigate = useNavigate();

    return <>
        <SeoMeta
            title="Contact | Andrej Cybovskij (Andrew Cybossky) — UX/UI & Frontend Designer"
            description="Get in touch with Andrej Cybovskij (Andrew Cybossky) regarding Senior UX/UI Design, Product Design, Web Design, and React Frontend roles in Ireland or remote."
            path="/contact"
            pageImage="images/adrift-01.jpg"
            schema={contactSchema}
        />
        <div className="contact">
            <section className="container-fluid section-module no-animation section-last">
                <SectionTitle
                    title="Get in Touch"
                    subtitle="Let's Work Together"
                    description=""
                />
                <ContactForm
                    onSubmitForm={sendToWeb3Forms}
                    onSuccess={({ name }) => {
                        navigate('/thank-you', { state: { name } });
                    }}
                />
            </section>

        </div>
    </>
}

export default Contact