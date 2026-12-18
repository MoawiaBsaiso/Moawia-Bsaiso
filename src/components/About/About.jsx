import RevealLines from '../Animation/RevealLines';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import './style.scss';
import { useEffect, useRef } from 'react';
import useTitleAnimation from '../Animation/useTitleAnimation';
import { about } from '../../data/site';

gsap.registerPlugin(ScrollTrigger);

const smoothScrollToId = (id) => {
  const scroller =
    window.innerWidth < 1100
      ? document.querySelector('.scroll-container')
      : window;

  const target = document.getElementById(id);
  if (!target) return;

  const headerEl = document.querySelector('.header');
  const offsetY = headerEl ? headerEl.offsetHeight : 0;

  gsap.to(scroller, {
    duration: 0.8,
    ease: 'power3.out',
    scrollTo: { y: target, offsetY, autoKill: true },
    overwrite: 'auto',
  });
};

const ArrowIcon = ({ stroke = '#aaaaaa' }) => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width='21'
    height='21'
    viewBox='0 0 21 21'
    fill='none'>
    <path
      d='M1.81213 19.1203L19.4395 1.43779M5.76584 1.24781L19.6484 1.2279L19.6922 15.1104'
      stroke={stroke}
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

const About = () => {
  let wrapperRef = useRef(null);
  useTitleAnimation();

  const handleContactClick = (e) => {
    e.preventDefault();
    smoothScrollToId('footer');
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.about-second__top > h4 > span', {
        y: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-second__top',
          start: 'top 95%',
          end: 'top 65%',
          scrub: 1,
          scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
        },
      });

      const lines = gsap.utils.toArray('.text-first__text-wrapper > span');
      const firstTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.about-second__top .text-first',
          start: 'top 95%',
          end: 'top 35%',
          scrub: 1,
          scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
        },
      });

      firstTl
        .to(
          '.text-first__img > img',
          {
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
            scale: 1,
            ease: 'none',
          },
          0
        )
        .to(
          lines.slice().reverse(),
          {
            y: 0,
            rotate: 0,
            stagger: 0.1,
            ease: 'none',
          },
          0.05
        );

      const linesSecond = gsap.utils.toArray(
        '.text-second__text-wrapper > span'
      );
      const secondTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.about-second__top .text-second',
          start: 'top 95%',
          end: 'top 45%',
          scrub: 1,
          scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
        },
      });

      secondTl
        .to(
          '.text-second h3',
          {
            opacity: 1,
            ease: 'none',
          },
          0
        )
        .to(
          linesSecond.slice().reverse(),
          {
            y: 0,
            rotate: 0,
            stagger: 0.1,
            ease: 'none',
          },
          0.05
        );

      gsap.to('.about-second-title', {
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-second-title',
          start: 'top 95%',
          end: 'top 55%',
          scrub: 1,
          scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
        },
      });

      if (window.innerWidth > 1100) {
        gsap.to('.text-third__img img', {
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
          scale: 1,
          stagger: 0.15,
          ease: 'none',
          scrollTrigger: {
            trigger: '.text-third__wrapper',
            start: 'top 95%',
            end: 'top 45%',
            scrub: 1,
            scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
          },
        });
      }

      if (window.innerWidth < 1100) {
        gsap.to('.about-mobile-text', {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about-mobile-text',
            start: 'top 95%',
            end: 'top 55%',
            scrub: 1,
            scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
          },
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        className='about'
        id='about'>
        <h2 className='about-title animation-title'>{about.title}</h2>
        <div
          className='about__wrapper'
          ref={wrapperRef}>
          <div className='container'>
            <div className='about-second__wrapper'>
              <div className='about-second__top'>
                <h4>
                  <span>{about.title}</span>
                </h4>
                <div className='about-second-text text-first'>
                  <div className='text-first__img'>
                    <img
                      src={about.image}
                      alt='Moawia Bsaiso'
                    />
                  </div>
                  <p className='text-first__text'>
                    {about.hello.map((line, i) => (
                      <span
                        className='text-first__text-wrapper'
                        key={i}>
                        <span>{line}</span>
                      </span>
                    ))}
                  </p>
                </div>

                <div className='about-second-text text-second'>
                  <h3>
                    {about.experience.label}
                    <ArrowIcon />
                  </h3>
                  <div className='text-second__text'>
                    {window.innerWidth > 1100 ? (
                      about.experience.lines.map((line, i) => (
                        <span
                          className='text-second__text-wrapper'
                          key={i}>
                          <span>{line}</span>
                        </span>
                      ))
                    ) : (
                      <p className='about-mobile-text'>
                        {about.experience.text}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className='about-second-title'>
                <h2>
                  {about.statement[0]}
                  <br />
                  {about.statement[1]}
                  <br />
                  {about.statement[2]}
                </h2>
              </div>
              <div className='about-second-text text-first abs-t'>
                {window.innerWidth > 1100 ? (
                  <RevealLines lines={about.summary.lines} />
                ) : (
                  <p className='anim-sec'>{about.summary.text}</p>
                )}
              </div>
              <div className='about-second-text text-second ast-s'>
                <h3>
                  {about.philosophy.label}
                  <ArrowIcon />
                </h3>
                {window.innerWidth > 1100 ? (
                  <RevealLines lines={about.philosophy.lines} />
                ) : (
                  <p className='anim-sec'>{about.philosophy.text}</p>
                )}
              </div>
              <div className='about-second-text text-third'>
                <div className='text-third__wrapper'>
                  {window.innerWidth > 1100 ? (
                    <>
                      <div className='text-third__img'>
                        <img
                          src={about.workflow.imageFirst}
                          alt='Clean, structured workflow'
                        />
                      </div>
                      <div className='text-third__img'>
                        <img
                          src={about.workflow.imageSecond}
                          alt='AI-assisted development workflow'
                        />
                      </div>
                    </>
                  ) : null}
                  <div className='text-third__title'>
                    <h3>
                      {about.workflow.label}
                      <ArrowIcon />
                    </h3>
                    {window.innerWidth > 1100 ? (
                      <RevealLines lines={about.workflow.lines} />
                    ) : (
                      <p className='anim-sec'>{about.workflow.text}</p>
                    )}
                  </div>
                </div>
              </div>
              {window.innerWidth > 1100 ? (
                <div className='about-second-text text-four'>
                  <a
                    href='#footer'
                    onClick={handleContactClick}
                    className='link-line about-link'>
                    {about.contact.label}
                    <ArrowIcon />
                  </a>
                  <p>
                    <RevealLines lines={about.contact.lines} />
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
