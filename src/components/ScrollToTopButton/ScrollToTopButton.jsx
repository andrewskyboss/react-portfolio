import { useState, useEffect } from 'react';
import './ScrollToTopButton.css';

function ScrollToTopButton() {
    const [showButton, setShowButton] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowButton(true);
            } else {
                setShowButton(false);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <div
            className={`btt-button btn btn-outline-primary scrolling-up ${showButton ? 'show' : ''
                }`}
        >
            <a
                className="btt-link"
                href="#"
                onClick={scrollToTop}
                aria-label="Scroll back to top"
            >
                <i className="fas fa-arrow-up text-black mx-auto my-auto" aria-hidden="true"></i>
            </a>
        </div>
    );
}

export default ScrollToTopButton