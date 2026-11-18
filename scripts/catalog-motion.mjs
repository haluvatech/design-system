import { gsap } from 'gsap';

export function revealHeading(heading) {
  gsap.fromTo(heading, { opacity: 0.65, y: 3 }, {
    opacity: 1, y: 0, duration: 0.18, ease: 'power2.out', clearProps: 'transform,opacity'
  });
}
