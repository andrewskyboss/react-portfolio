import '../css/ThankYou.css'
import SectionTitle from '../components/SectionTitle/SectionTitle';
import { useLocation, Link } from 'react-router-dom';

function ThankYou() {
    const location = useLocation();
    const senderName = location.state?.name;
    const greetingText = `Thank You${senderName ? `, ${senderName}` : ''}!`;


    return <div className="thankYou">
        <section className="container-fluid section-module no-animation section-last">
            <SectionTitle
                title={greetingText}
                subtitle="Your message has been received. I will get back to you shortly."
            />
            <Link to="/" className="btn btn-primary mt-3">
                Back to Home
            </Link>
        </section>

    </div>
}
export default ThankYou