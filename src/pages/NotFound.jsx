import { Link } from 'react-router-dom';
import '../css/NotFound.css'

function NotFound() {
    return <div className="notFound">
        <section className='container-fluid section-module top-section no-animation section-last'>
            <h1 className="display-1 fw-bold">Page Not Found</h1>
            <h2 className="mb-3">Looks like this page took an unscheduled detour.</h2>
            <p className="mb-4">
                The link might be outdated, or the page has been moved while I'm updating my work. Let's get you back on track.
            </p>
            <Link to="/" className="btn btn-primary">
                Back to Home
            </Link>
        </section>

    </div>
}
export default NotFound