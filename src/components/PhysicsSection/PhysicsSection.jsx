import { useEffect, useRef, useCallback } from 'react';
import { useLenis } from '@studio-freight/react-lenis';
import PhysicsText from '../Animation/PhysicsText';
import './style.scss';

const lineEntries = [
  { start: 0.00, end: 0.18 },
  { start: 0.14, end: 0.32 },
  { start: 0.28, end: 0.46 },
];

const ease = (t) => 1 - Math.pow(1 - t, 3);

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));

const fadeOutRange = (p, start, end) => {
  const t = (p - start) / (end - start);
  return clamp(1 - ease(t));
};

const PhysicsSection = () => {
  const sectionRef = useRef(null);
  const lineRefs = [useRef(null), useRef(null), useRef(null)];
  const lenis = useLenis();
  const rafRef = useRef(null);

  const update = useCallback(() => {
    const el = sectionRef.current;
    if (!el || !lenis) return;

    const rect = el.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const sectionHeight = rect.height;
    const pinDistance = sectionHeight - viewportHeight;

    if (pinDistance <= 0) return;

    // Progress through the pinned sticky zone:
    // 0 = section top at viewport top, 1 = section scrolled fully past viewport top
    const progress = clamp(-rect.top / pinDistance);

    lineRefs.forEach((ref, i) => {
      const elLine = ref.current;
      if (!elLine) return;
      const { start, end } = lineEntries[i];
      const opacity = fadeOutRange(progress, start, end);
      const translateY = (1 - opacity) * 25;
      elLine.style.opacity = String(opacity);
      elLine.style.transform = `translateY(${translateY}px)`;
      elLine.style.filter = `blur(${(1 - opacity) * 4}px)`;
    });
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return;

    lenis.on('scroll', update);
    update();

    const raf = () => {
      update();
      rafRef.current = requestAnimationFrame(raf);
    };
    rafRef.current = requestAnimationFrame(raf);

    return () => {
      lenis.off('scroll', update);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [lenis, update]);

  return (
    <section className="physics-section" ref={sectionRef}>
      <div className="physics-section__wrapper">
        <div className="container">
          <div className="about-first__wrapper">
            <div className="about-first-top">
              <p ref={lineRefs[0]}>
                <span>2/5</span>
              </p>
              <p ref={lineRefs[1]}>
                <span>for me</span>
              </p>
              <p ref={lineRefs[2]}>
                <span>mindset/2</span>
              </p>
            </div>
            <div className="about-first-middle">
              <PhysicsText />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhysicsSection;
