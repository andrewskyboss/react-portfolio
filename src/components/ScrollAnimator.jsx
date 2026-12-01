import useIntersectionObserver from '../hooks/useIntersectionObserver';

function ScrollAnimator() {
  // Pass your target CSS selectors here. 
  // It will automatically watch any current and future elements matching these classes.
  useIntersectionObserver('.section-module, .work-history-item--trigger, .skills-item');

  return null;
}
export default ScrollAnimator