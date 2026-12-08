'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Animations({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // highlight the current section in the nav
    gsap.utils.toArray<HTMLElement>('main section[id]').forEach((section) => {
      ScrollTrigger.create({
        trigger: section, start: 'top 50%', end: 'bottom 50%',
        toggleClass: { targets: `[data-nav="${section.id}"]`, className: 'active' },
      });
    });

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.nav', { yPercent: -100, autoAlpha: 0, duration: 0.6 })
        .from('.char', { yPercent: 110, autoAlpha: 0, stagger: 0.025, duration: 0.6 }, '-=0.2')
        .from('.intro', { y: 20, autoAlpha: 0, stagger: 0.1, duration: 0.5 }, '-=0.3')
        .from('.avatar', { scale: 0.6, rotate: -12, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.6)' }, 0.3);

      gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        gsap.from(el, { y: 40, autoAlpha: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
      });

      gsap.utils.toArray<HTMLElement>('.stagger').forEach((group) => {
        gsap.from(group.children, { y: 24, autoAlpha: 0, stagger: 0.07, duration: 0.6, ease: 'power2.out', scrollTrigger: { trigger: group, start: 'top 88%' } });
      });

      gsap.from('.line', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 75%', end: 'bottom 60%', scrub: true } });

      gsap.to('.blob.one', { y: 260, x: -60, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 1 } });
      gsap.to('.blob.two', { y: -300, x: 80, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 1 } });
    });
  }, { scope: root });

  return <div ref={root}>{children}</div>;
}
