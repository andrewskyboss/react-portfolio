import { Link } from 'react-router-dom';
import styles from './AnimatedLogo.module.css';

export default function AnimatedLogo({
    firstName = 'Andrew',
    lastName = 'Cybossky',
    to = '/',
    className = ''
}) {
    const firstInitial = firstName.charAt(0);
    const firstRest = firstName.slice(1).split('');

    const lastInitial = lastName.charAt(0);
    const lastRest = lastName.slice(1).split('');

    return (
        <div className={`header-logo ${styles.headerLogo} ${className}`}>
            <Link
                to={to}
                className={styles.logoLink}
                title={`${firstName} ${lastName} - Logo`}
                aria-label={`${firstName} ${lastName} - Home`}
            >
                {/* First Name: "A" + sliding "ndrew" */}
                <span className={styles.wordGroup}>
                    <span className={styles.initial}>{firstInitial}</span>
                    <span className={styles.restWrapper} aria-hidden="true">
                        {firstRest.map((char, index) => (
                            <span
                                key={`first-${index}`}
                                className={styles.letter}
                                style={{
                                    '--enter-delay': `${index * 35}ms`,
                                    '--exit-delay': `${(firstRest.length - 1 - index) * 25}ms`
                                }}
                            >
                                {char}
                            </span>
                        ))}
                    </span>
                </span>

                {/* Space between first and last name that expands on hover */}
                <span className={styles.wordSpacer} aria-hidden="true">
                    &nbsp;
                </span>

                {/* Last Name: "C" + sliding "ybossky" */}
                <span className={styles.wordGroup}>
                    <span className={styles.initial}>{lastInitial}</span>
                    <span className={styles.restWrapper} aria-hidden="true">
                        {lastRest.map((char, index) => (
                            <span
                                key={`last-${index}`}
                                className={styles.letter}
                                style={{
                                    '--enter-delay': `${(firstRest.length + index) * 35}ms`,
                                    '--exit-delay': `${(lastRest.length - 1 - index) * 25}ms`
                                }}
                            >
                                {char}
                            </span>
                        ))}
                    </span>
                </span>
            </Link>
        </div>
    );
}