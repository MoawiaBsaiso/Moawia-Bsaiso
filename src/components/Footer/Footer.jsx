import Time from '../../Time';
import AnimatedLink from '../Animation/AnimatedLink';
import { useCopy } from '../Animation/CopyContext';
import { profile, socials } from '../../data/site';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useLocation, useNavigate } from 'react-router-dom';
import './style.scss';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const isExternal = (href) => /^https?:\/\//.test(href);

const ArrowIcon = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    width='21'
    height='21'
    viewBox='0 0 21 21'
    fill='none'>
    <path
      d='M1.81213 19.1203L19.4395 1.43779M5.76584 1.24781L19.6484 1.2279L19.6922 15.1104'
      stroke='#101010'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

const Footer = () => {
  const { copy } = useCopy();
  const location = useLocation();
  const navigate = useNavigate();

  const handleClick = (e) => {
    copy(profile.email, e);
  };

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

  const handleAnchor = (e, id) => {
    e.preventDefault();

    if (location.pathname === '/') {
      smoothScrollToId(id);
    } else {
      sessionStorage.setItem('pendingAnchor', id);
      navigate(`/#${id}`);
    }
  };

  useEffect(() => {
    gsap.fromTo(
      '.footer-title span',
      { yPercent: 150 },
      {
        yPercent: 0,
        ease: 'power2.out',
        stagger: { each: 0.03, from: 'center' },
        scrollTrigger: {
          trigger: '.footer',
          start: 'top 30%',
          end: 'bottom bottom',
          scrub: 5,
          scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
        },
      }
    );

    gsap.to('.footer-behance', {
      scrollTrigger: {
        trigger: '.footer',
        start: 'top 30%',
        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
      },
      opacity: 1,
      duration: 1.5,
    });

    gsap.to('.footer-reserved', {
      scrollTrigger: {
        trigger: '.footer',
        start: 'top 30%',
        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
      },
      opacity: 1,
      delay: 0.8,
      duration: 1.5,
    });
  }, []);

  return (
    <footer
      className='footer'
      id='footer'>
      <div className='container'>
        <div className='footer__wrapper'>
          <a
            href={profile.phoneHref}
            className='footer-phone footer-line-animation'>
            {profile.phone}
          </a>

          <a
            href={`mailto:${profile.email}`}
            className='footer-email footer-line-animation'
            onClick={handleClick}>
            {profile.email}
          </a>

          <div className='footer__social'>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={isExternal(social.href) ? '_blank' : undefined}
                rel={isExternal(social.href) ? 'noopener noreferrer' : undefined}
                className='link-line'>
                {social.label}
                <ArrowIcon />
              </a>
            ))}
          </div>

          <div className='footer-pages-location'>
            <div className='footer-pages'>
              <AnimatedLink
                text='about me'
                onClick={(e) => handleAnchor(e, 'about')}
                to='/'
              />
              <AnimatedLink
                text='services'
                onClick={(e) => handleAnchor(e, 'services')}
                to='/'
              />
              <AnimatedLink
                text='works'
                onClick={(e) => handleAnchor(e, 'works')}
                to='/'
              />
            </div>

            <div className='footer-location'>
              <p>Location:</p>
              <p>
                {profile.location}
                <br />
                {profile.availability}
              </p>
            </div>
          </div>

          <div className='footer-behance'>
            {socials.map((social) => (
              <AnimatedLink
                key={social.label}
                text={social.label}
                to={social.href}
                target={isExternal(social.href) ? '_blank' : undefined}
              />
            ))}
          </div>

          <h2 className='footer-title'>
            {profile.displayName.split('').map((char, i) => (
              <span key={i}>{char === ' ' ? '\u00A0' : char}</span>
            ))}
          </h2>

          <div className='footer-reserved'>
            <div className='footer-reserved__time'>
              <Time />
            </div>
            <a
              href={profile.github}
              className='footer-reserved__dev'
              target='_blank'
              rel='noreferrer'>
              github - <span>M</span>
              <span>B</span>
            </a>
            <div className='footer-reserved__reserved'>
              2026 All rights reserved. {profile.name}
              <br />
              Any reproduction, distribution, or use of the materials without
              permission is prohibited.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
