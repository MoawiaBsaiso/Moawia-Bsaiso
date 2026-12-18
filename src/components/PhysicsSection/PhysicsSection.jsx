import { useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import PhysicsText from '../Animation/PhysicsText';
import './style.scss';

gsap.registerPlugin(ScrollTrigger);

const PhysicsSection = () => {
  useEffect(() => {
    const tween = gsap.to('.about-first-top span', {
      yPercent: 100,
      stagger: 0.1,
      scrollTrigger: {
        trigger: '.physics-section',
        start: 'top -150%',
        end: 'top -200%',
        scrub: 1,
        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section className="physics-section">
      <div className="physics-section__wrapper">
        <div className="container">
          <div className="about-first__wrapper">
            <div className="about-first-top">
              <p>
                <span>2/5</span>
              </p>
              <p>
                <span>for me</span>
              </p>
              <p>
                <span>dsgn/2</span>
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
