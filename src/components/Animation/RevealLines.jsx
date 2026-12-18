import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const RevealLines = ({ lines = [], className = '' }) => {
  const innerRefs = useRef([]);
  const containerRef = useRef(null);

  useEffect(() => {
    if (innerRefs.current.length === 0 || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const reversed = [...innerRefs.current].reverse();

      gsap.fromTo(
        reversed,
        { yPercent: -220 },
        {
          yPercent: 0,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 95%',
            end: 'top 55%',
            scrub: 1,
            scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [lines]);

  return (
    <div ref={containerRef} className='reveal-lines-block'>
      {lines.map((line, i) => (
        <span
          key={i}
          className={`reveal-line ${className}`}
          style={{
            display: 'block',
            overflow: 'hidden',
            whiteSpace: 'normal',
          }}>
          <span
            ref={(el) => {
              if (el) innerRefs.current[i] = el;
            }}
            style={{
              display: 'inline-block',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}>
            {line}
          </span>
        </span>
      ))}
    </div>
  );
};

export default RevealLines;
