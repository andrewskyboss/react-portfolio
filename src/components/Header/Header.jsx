import { useState, useEffect } from 'react';
import AnimatedLogo from './AnimatedLogo/AnimatedLogo';
import InlineNav from './InlineNav/InlineNav';
import { navLinks } from '../../data/navigationData';
import styles from './Header.module.css';

export default function Header({
    firstName = 'Andrew',
    lastName = 'Cybosskiy',
    links = navLinks,
    customNav = null
}) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Close mobile menu when resizing back to desktop (> 991px)
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 991) {
                setIsMobileMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleResize, { passive: true });
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Close mobile menu on Escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setIsMobileMenuOpen(false);
            }
        };

        if (isMobileMenuOpen) {
            document.addEventListener('keydown', handleKeyDown);
        }
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isMobileMenuOpen]);

    // Lock body scroll when mobile drawer is open
    useEffect(() => {
        document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    return (
        <header className={styles.siteHeader}>
            <div className={`header-container ${styles.headerContainer}`}>
                {/* Left: Brand Logo */}
                <AnimatedLogo firstName={firstName} lastName={lastName} />

                {/* Desktop Inline Navigation / Mobile Slide-In Drawer */}
                {customNav ? (
                    customNav
                ) : (
                    <InlineNav
                        links={links}
                        isOpen={isMobileMenuOpen}
                        onClose={closeMobileMenu}
                    />
                )}

                {/* Top-Right Mobile Trigger (visible <= 991px) */}
                <div className={`header-tags right ${styles.headerTagsRight}`}>
                    <button
                        type="button"
                        className={styles.mobileTrigger}
                        onClick={toggleMobileMenu}
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="primary-navigation"
                        aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    >
                        <span
                            className={`${styles.hamburgerLine} ${isMobileMenuOpen ? styles.lineTopOpen : ''
                                }`}
                        />
                        <span
                            className={`${styles.hamburgerLine} ${isMobileMenuOpen ? styles.lineMidOpen : ''
                                }`}
                        />
                        <span
                            className={`${styles.hamburgerLine} ${isMobileMenuOpen ? styles.lineBotOpen : ''
                                }`}
                        />
                    </button>
                </div>
            </div>

            {/* Backdrop overlay for mobile menu */}
            {isMobileMenuOpen && (
                <div
                    className={styles.mobileBackdrop}
                    onClick={closeMobileMenu}
                    aria-hidden="true"
                />
            )}
        </header>
    );
}