'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);

function scrollEffects() {
  gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

  // hero: name and portrait leave at different speeds
  const hero = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 };
  gsap.to('.hero-copy', { y: -90, ease: 'none', scrollTrigger: hero });
  gsap.to('.portrait-wrap', { y: 110, scale: 0.92, ease: 'none', scrollTrigger: { ...hero } });

  // headings rise out of a mask
  all('h2 > span').forEach((el) => {
    gsap.from(el, { yPercent: 110, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: el.parentElement, start: 'top 88%' } });
  });

  // about: words fill in as they are read
  gsap.from('.fill .w', { opacity: 0.2, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.fill', start: 'top 78%', end: 'bottom 55%', scrub: 0.4 } });

  // panels open out to full size
  all('.panel-wrap').forEach((wrap) => {
    gsap.from(wrap.firstElementChild, {
      scale: 0.86, y: 60, borderRadius: 64, ease: 'none',
      scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'top 30%', scrub: 0.5 },
    });
  });

  all('.reveal').forEach((el) => {
    gsap.from(el, { y: 48, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  all('.stagger').forEach((group) => {
    gsap.from(group.children, { y: 28, autoAlpha: 0, stagger: 0.07, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: group, start: 'top 88%' } });
  });
  gsap.from('.line', { scaleY: 0, ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 75%', end: 'bottom 60%', scrub: true } });

  // skills: scrolling speeds the strip up, and scrolling back reverses it
  const strip = gsap.to('.track', { xPercent: -100, duration: 32, ease: 'none', repeat: -1 });
  strip.totalTime(32 * 100); // headroom so it can run backwards
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      const boost = gsap.utils.clamp(-6, 6, self.getVelocity() / 250);
      gsap.timeline({ overwrite: true })
        .to(strip, { timeScale: boost || 1, duration: 0.2, overwrite: true })
        .to(strip, { timeScale: self.direction, duration: 1.2 });
    },
  });
}

/** Mouse effects. Returns a cleanup function. */
function pointerEffects(root: HTMLElement) {
  const stop = new AbortController();
  const on = (el: HTMLElement | Window, type: string, fn: (e: PointerEvent) => void) =>
    el.addEventListener(type, fn as EventListener, { signal: stop.signal, passive: true });
  const soft = { duration: 0.7, ease: 'power3.out' };

  // portrait tilts towards the pointer
  const hero = root.querySelector<HTMLElement>('.hero')!;
  const portrait = root.querySelector<HTMLElement>('.portrait')!;
  gsap.set(portrait, { transformPerspective: 900 });
  const tiltX = gsap.quickTo(portrait, 'rotationX', soft);
  const tiltY = gsap.quickTo(portrait, 'rotationY', soft);

  // letters of the name move away from the pointer
  const letters = all('.letter').map((el) => ({
    el, x: gsap.quickTo(el, 'x', soft), y: gsap.quickTo(el, 'y', soft),
  }));

  on(hero, 'pointermove', (e) => {
    tiltY((e.clientX / innerWidth - 0.5) * 16);
    tiltX((0.5 - e.clientY / innerHeight) * 12);
    // read every position before moving anything; subtract the current offset to get the resting place
    const pushes = letters.map(({ el }) => {
      const box = el.getBoundingClientRect();
      const dx = box.left + box.width / 2 - Number(gsap.getProperty(el, 'x')) - e.clientX;
      const dy = box.top + box.height / 2 - Number(gsap.getProperty(el, 'y')) - e.clientY;
      const distance = Math.hypot(dx, dy) || 1;
      const force = Math.max(0, 1 - distance / 170) * 22;
      return [(dx / distance) * force, (dy / distance) * force];
    });
    letters.forEach((l, i) => { l.x(pushes[i][0]); l.y(pushes[i][1]); });
  });
  on(hero, 'pointerleave', () => {
    tiltX(0); tiltY(0);
    letters.forEach((l) => { l.x(0); l.y(0); });
  });

  // buttons lean towards the pointer
  all('.magnetic').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    const area = el.parentElement!; // stays still while the button moves
    on(area, 'pointermove', (e) => {
      const box = area.getBoundingClientRect();
      x((e.clientX - box.left - box.width / 2) * 0.1);
      y((e.clientY - box.top - box.height / 2) * 0.25);
    });
    on(area, 'pointerleave', () => { x(0); y(0); });
  });

  // light inside the dark panels follows the pointer
  all('.panel').forEach((panel) => {
    on(panel, 'pointermove', (e) => {
      const box = panel.getBoundingClientRect();
      gsap.to(panel, {
        '--mx': `${((e.clientX - box.left) / box.width) * 100}%`,
        '--my': `${((e.clientY - box.top) / box.height) * 100}%`,
        duration: 0.8, ease: 'power3.out', overwrite: 'auto',
      });
    });
  });

  return () => stop.abort();
}

export default function Animations({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // highlight the current section in the nav
    all('main section[id]').forEach((section) => {
      ScrollTrigger.create({
        trigger: section, start: 'top 50%', end: 'bottom 50%',
        toggleClass: { targets: `[data-nav="${section.id}"]`, className: 'active' },
      });
    });

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .from('.char', { yPercent: 115, stagger: 0.028, duration: 0.9 })
        .fromTo('.portrait-wrap', { clipPath: 'inset(100% 0% 0% 0% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.2, ease: 'power3.inOut', clearProps: 'clipPath' }, 0)
        .from('.portrait img', { scale: 1.7, duration: 1.6 }, 0.1)
        .from('.intro', { y: 24, autoAlpha: 0, stagger: 0.09, duration: 0.7 }, 0.55);
      scrollEffects();
    });
    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => pointerEffects(root.current!));

    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, { scope: root });

  return <div ref={root}>{children}</div>;
}
