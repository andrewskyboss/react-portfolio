import { useEffect } from 'react';

export default function useScrollClass(threshold = 50) {
    useEffect(() => {
        const handleScrollClass = () => {
            if (window.scrollY > threshold) {
                document.body.classList.add('scrolled');
            } else {
                document.body.classList.remove('scrolled');
            }
        };

        // Run once on mount to check initial scroll position
        handleScrollClass();

        // Add scroll listener with passive performance optimization
        window.addEventListener('scroll', handleScrollClass, { passive: true });

        // Cleanup listener on unmount
        return () => {
            window.removeEventListener('scroll', handleScrollClass);
            document.body.classList.remove('scrolled'); // Clean up body class if component unmounts
        };
    }, [threshold]);
}