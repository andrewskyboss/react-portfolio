import '../css/Contact.css'
import SectionTitle from '../components/SectionTitle/SectionTitle'
import ContactForm from '../components/ContactForm/ContactForm'
import { useNavigate } from 'react-router-dom'
import { createWeb3FormsSender } from '../services/emailProviders'

const sendToWeb3Forms = createWeb3FormsSender();

function Contact() {
    const navigate = useNavigate();


    return <div className="contact">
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
}

export default Contact