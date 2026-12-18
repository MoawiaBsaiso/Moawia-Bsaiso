import React, { useState, useEffect } from 'react';
import useTitleAnimation from '../Animation/useTitleAnimation';
import { services } from '../../data/site';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import './style.scss';

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [isDesktop, setIsDesktop] = useState(false);
  useTitleAnimation();

  useEffect(() => {
    gsap.to('.services-block', {
      scrollTrigger: {
        trigger: '.services',
        start: 'top 20%',
        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
      },
      opacity: 1,
      duration: 1.5,
      stagger: 0.1,
    });
  }, []);

  useEffect(() => {
    const checkWidth = () => setIsDesktop(window.innerWidth > 768);
    checkWidth();
    window.addEventListener('resize', checkWidth);
    return () => window.removeEventListener('resize', checkWidth);
  }, []);

  const handleClick = (i) => {
    if (!isDesktop) {
      setActiveIndex(activeIndex === i ? null : i);
    }
  };

  const blocks = services;

  return (
    <section
      className='services'
      id='services'>
      <div className='container'>
        <div className='services__title'>
          <h2 className='animation-title'>services</h2>
          <div className='services__title-span'>
            <span>services/{blocks.length}</span>
          </div>
        </div>
      </div>
      <div
        className='services__wrapper'
        onMouseLeave={() => setActiveIndex(null)}>
        {blocks.map((block, i) => (
          <div
            key={i}
            className={`services-block ${!isDesktop ? 'mobile' : ''}`}
            style={
              isDesktop
                ? {
                    width:
                      activeIndex === null
                        ? '640rem'
                        : activeIndex === i
                        ? '900rem'
                        : '510rem',
                  }
                : {
                    maxHeight: activeIndex === i ? '1000px' : '55px',
                    background: activeIndex === i ? undefined : '#f5f5f5',
                  }
            }
            onMouseEnter={() => isDesktop && setActiveIndex(i)}
            onClick={() => handleClick(i)}>
            <h4
              className='services-block__number'
              style={{
                opacity: !isDesktop && activeIndex !== i ? 1 : undefined,
              }}>
              {block.number}
            </h4>

            <h3
              className='services-block__title'
              style={{
                transform:
                  !isDesktop && activeIndex !== i
                    ? 'translate(0, 4px)'
                    : undefined,
              }}>
              <span>{block.title}</span>
            </h3>

            <h3 className='services-block__second-title'>
              <span>
                <span>{'//'}</span> {block.title}
              </span>
            </h3>

            <div className='services-block__second-middle'>
              <ul className='services-block__list'>
                {block.list.map((item, idx) => (
                  <li key={idx}>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className='services-block__img'>
                <img
                  src={block.img}
                  alt={block.title}
                />
              </div>
            </div>

            <p className='services-block__text'>{block.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
