import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './NavBar.css';

function NavBar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navRef = useRef(null);

    // Toggle menu open/closed
    const handleToggleMenu = (e) => {
        e.stopPropagation();
        setIsMenuOpen((prev) => !prev);
    };

    // Close menu when clicking a link
    const handleLinkClick = () => {
        setIsMenuOpen(false);
    };

    // Close menu when clicking outside the navigation component
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (navRef.current && !navRef.current.contains(e.target)) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => {
            document.removeEventListener('click', handleClickOutside);
        };
    }, []);

    return (
        <nav className="navbar" ref={navRef}>
            <div className="header-tags left">
                <button
                    type="button"
                    className={`header-tag main-menu-trigger ${isMenuOpen ? 'main-menu-visible' : ''}`}
                    onClick={handleToggleMenu}
                    aria-label="Toggle navigation menu"
                >
                    <div className="menu-hamburger">
                        <span className="menu-hamburger-bars">
                            <i></i>
                            <i></i>
                            <i></i>
                        </span>
                    </div>
                </button>
            </div>
            <div
                className={`menu-header-containers ${isMenuOpen ? 'visible' : ''}`}
                id="main-menu-level-one"
            >
                <ul className="menu-header">
                    <li className="menu-item">
                        <Link to="/" className="menu-link" onClick={handleLinkClick}>
                            <svg className="menu-link-icon-svg home" viewBox="0 0 264.19 282" xmlns="http://www.w3.org/2000/svg">
                                <path className="st1" d="M251.33,121.88l27,31.49c5.21,6.08,2.93,11-5.1,11H256.42a14.54,14.54,0,0,0-14.53,14.53v96.55A14.53,14.53,0,0,1,227.34,290H181a14.53,14.53,0,0,1-14.54-14.53v-51A14.54,14.54,0,0,0,152,210h-38A14.54,14.54,0,0,0,99.38,224.5v51A14.53,14.53,0,0,1,84.83,290H72.66a14.52,14.52,0,0,1-14.53-14.53V178.92a14.56,14.56,0,0,0-14.55-14.53H26.8c-8,0-10.31-4.94-5.1-11L81.12,84l59.45-69.39c5.22-6.11,13.68-6.11,18.9,0L184,43.2c5.22,6.09,9.45,6.27,9.45.4S199.92,33,208,33h19.37A14.53,14.53,0,0,1,241.89,47.5V96.32C241.89,104.33,246.12,115.78,251.33,121.88Z" transform="translate(-17.91 -9)" />
                            </svg>
                            <span className="menu-item-title">Home</span>
                        </Link>
                    </li>
                    <li className="menu-item">
                        <Link to="/about" className="menu-link" onClick={handleLinkClick}>
                            <svg className="menu-link-icon-svg" viewBox="0 0 281.66 197.24" xmlns="http://www.w3.org/2000/svg">
                                <path className="st1" d="M21.2,121l132.1,66.4L290,118.7,157.9,52.2Zm224.9,20.8V207s-41.6,33.3-93,33.3-93-33.3-93-33.3V140.4M21.2,121v77.3l13.9,26.8L21.2,247.8,10,222l11.2-23.7" transform="translate(-9.45 -51.64)" />
                            </svg>
                            <span className="menu-item-title">About Me</span>
                        </Link>
                    </li>
                    <li className="menu-item">
                        <Link to="/contact" className="menu-link" onClick={handleLinkClick}>
                            <svg className="menu-link-icon-svg" viewBox="0 0 281.1 176.2" xmlns="http://www.w3.org/2000/svg">
                                <path className="st1"
                                    d="M276.3,237.6H23.7c-7.6,0-13.7-5.9-13.7-13.1V75.5c0-7.2,6.1-13.1,13.7-13.1H276.4c7.5,0,13.7,5.9,13.7,13.1V224.6C290,231.8,283.9,237.6,276.3,237.6ZM266,96.2,160.1,171c-5.6,4-14.7,4-20.3,0L31.8,94.6m168.9,72.7,65.3,47M31.8,212.8l65.8-46.6" transform="translate(-9.5 -61.9)">
                                </path>
                            </svg>
                            <span className="menu-item-title">Contact</span>
                        </Link>
                    </li>
                    <li className="menu-item">
                        <Link to="/test" className="menu-link" onClick={handleLinkClick}>
                            <svg className="menu-link-icon-svg" viewBox="0 0 281.1 260" xmlns="http://www.w3.org/2000/svg">
                                <path className="st1"
                                    d="M209,163.3l-53.37,53a7.24,7.24,0,0,1-10.24,0L91,162.17M150,20.25V218.43m-140,0v48.22c0,7.2,6.1,13.1,13.7,13.1h252.6c7.6,0,13.7-5.8,13.8-13V218.43" transform="translate(-9.45 -20.25)">
                                </path>
                            </svg>
                            <span className="menu-item-title">Test</span>
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}

export default NavBar;