import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import styles from '../Header.module.css';

export default function InlineNav({ links = [], isOpen, onClose }) {
    const [openDropdownId, setOpenDropdownId] = useState(null);
    const location = useLocation();

    const toggleSubmenu = (id) => {
        setOpenDropdownId((prev) => (prev === id ? null : id));
    };

    const handleLinkClick = () => {
        setOpenDropdownId(null);
        if (onClose) onClose();
    };

    return (
        <nav
            id="primary-navigation"
            className={`navbar-container ${styles.navbarContainer} ${isOpen ? styles.navOpen : ''
                }`}
            aria-label="Primary Navigation"
        >
            <ul className={styles.navList}>
                {links.map((link) => {
                    const hasChildren = Array.isArray(link.children) && link.children.length > 0;
                    const isDropdownOpen = openDropdownId === link.id;
                    const isChildActive =
                        hasChildren &&
                        link.children.some((child) => location.pathname === child.path);

                    if (!hasChildren) {
                        return (
                            <li key={link.id || link.path} className={styles.navItem}>
                                <NavLink
                                    to={link.path}
                                    onClick={handleLinkClick}
                                    className={({ isActive }) =>
                                        `${styles.navLink} ${isActive ? styles.activeLink : ''}`
                                    }
                                >
                                    {link.label}
                                </NavLink>
                            </li>
                        );
                    }

                    return (
                        <li
                            key={link.id}
                            className={`${styles.navItem} ${styles.hasDropdown} ${isDropdownOpen ? styles.dropdownOpen : ''
                                }`}
                            onMouseEnter={() => {
                                if (window.innerWidth > 991) setOpenDropdownId(link.id);
                            }}
                            onMouseLeave={() => {
                                if (window.innerWidth > 991) setOpenDropdownId(null);
                            }}
                        >
                            <div className={styles.dropdownHeader}>
                                {link.path ? (
                                    <NavLink
                                        to={link.path}
                                        onClick={handleLinkClick}
                                        className={({ isActive }) =>
                                            `${styles.navLink} ${isActive || isChildActive ? styles.activeLink : ''
                                            }`
                                        }
                                    >
                                        {link.label}
                                    </NavLink>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => toggleSubmenu(link.id)}
                                        className={`${styles.navLink} ${styles.dropdownTextBtn} ${isChildActive ? styles.activeLink : ''
                                            }`}
                                    >
                                        {link.label}
                                    </button>
                                )}

                                <button
                                    type="button"
                                    className={styles.dropdownToggle}
                                    onClick={() => toggleSubmenu(link.id)}
                                    aria-expanded={isDropdownOpen}
                                    aria-label={`Toggle ${link.label} submenu`}
                                >
                                    <span
                                        className={`${styles.chevron} ${isDropdownOpen ? styles.chevronOpen : ''
                                            }`}
                                    />
                                </button>
                            </div>

                            <ul
                                className={`${styles.subNavList} ${isDropdownOpen ? styles.subNavOpen : ''
                                    }`}
                            >
                                {link.children.map((subItem) => (
                                    <li key={subItem.id || subItem.path} className={styles.subNavItem}>
                                        <NavLink
                                            to={subItem.path}
                                            onClick={handleLinkClick}
                                            className={({ isActive }) =>
                                                `${styles.subNavLink} ${isActive ? styles.activeSubLink : ''
                                                }`
                                            }
                                        >
                                            {subItem.label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}