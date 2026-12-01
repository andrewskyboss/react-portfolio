import { useEffect } from 'react';

export default function useIntersectionObserver(selector, animationClass = 'add-animation') {
    useEffect(() => {
        // Check if IntersectionObserver is supported
        if (!('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting || entry.intersectionRatio > 0) {
                    entry.target.classList.add(animationClass);
                } else {
                    entry.target.classList.remove(animationClass);
                }
            });
        }, {
            threshold: 0.1 // Trigger when at least 10% of the element is visible
        });

        // Query all elements matching the selector in the current DOM
        const elements = document.querySelectorAll(selector);
        elements.forEach((el) => observer.observe(el));

        // Cleanup observer on unmount
        return () => {
            elements.forEach((el) => observer.observe(el));
            observer.disconnect();
        };
    }, [selector, animationClass]);
}