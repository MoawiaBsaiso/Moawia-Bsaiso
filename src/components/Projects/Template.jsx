// Template.jsx
import './style.scss';
import useTitleAnimation from '../Animation/useTitleAnimation';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useEffect, useLayoutEffect, useRef, useState, useMemo } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const labels = ['CHALLENGE', 'SERVICE', 'INDUSTRY', 'STACK'];

const Arrow = () => (
  <svg
    xmlns='http://www.w3.org/2000/svg'
    viewBox='0 0 35 35'
    fill='none'
    aria-hidden>
    <path
      d='M10.8554 11.4273L24.4842 22.8598M14.7927 23.8603L24.6458 22.9956L23.7979 13.141'
      stroke='#AAA8A8'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

const Template = ({
  mainImage,
  title,
  services = [],
  barcodeTitle,
  barcode,
  sections = [],
  caseBackgroundMain,
  caseBackgroundTopTitle,
  caseBackgroundTopImage,
  caseBackgroundMiddleTitle,
  caseBackgroundMiddleImage,
  caseDSGNThree,
  caseDSGNThreeTitle,
  caseDSGNFourTitle,
  caseDSGNFourImg,
  caseDSGNFourBg,
  caseDSGNFiveTitle,
  caseDSGNFiveImg,
  caseDSGNSixTitle,
  caseDSGNSixImg,
  caseDSGNSevenImg,
  caseDSGNSevenVideo,
  caseDSGNSevenTitle,
  caseDSGNSevenBg,
  moreWorks = [],
  websiteLink,
  websiteText = 'visit website',
  theme = '',
}) => {
  useTitleAnimation();

  // единые опции для кастомного скроллера (без null/undefined)
  const ST = useRef(
    window.innerWidth < 1100 ? { scroller: '.scroll-container' } : {}
  );

  // === split-тайтл ("Kyiv\nfashion\nweek") ===
  const dsgn4TitleRef = useRef(null);

  // ВСЕ ScrollTrigger'ы / твины — в одном useLayoutEffect с cleanup
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1) Заголовок из слов: слова въезжают сверху
      if (dsgn4TitleRef.current && caseDSGNFourTitle) {
        const words = dsgn4TitleRef.current.querySelectorAll('.word__inner');
        gsap.set(words, { yPercent: -120 });
        gsap
          .timeline({
            scrollTrigger: {
              trigger: dsgn4TitleRef.current,
              start: 'top 100%',
              end: 'top 50%',
              scrub: 1,
              ...ST.current,
            },
          })
          .to(words, { yPercent: 0, ease: 'none', stagger: 0.2 }, 0);
      }

      // 2) Тёмные заголовки — добавить класс при входе во вьюпорт
      gsap.utils.toArray('.case-title-dark').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 80%',
          onEnter: () => el.classList.add('case-dark-title-active'),
          onEnterBack: () => el.classList.add('case-dark-title-active'),
          ...ST.current,
        });
      });

      // 3) Ревил картинок .animated-img
      gsap.utils.toArray('.animated-img').forEach((el) => {
        gsap.to(el, {
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
          duration: 1.7,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'top 0%',
            ...ST.current,
          },
        });
      });

      // 4) Стартовый ревил вверху
      gsap.to('.case-image', {
        duration: 1.7,
        ease: 'power4.inOut',
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
      });

      gsap.to('.case-image>img', {
        duration: 1.7,
        delay: 0.3,
        ease: 'power4.inOut',
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        scale: 1,
      });

      gsap.fromTo(
        '.case-back',
        { opacity: 0, ease: 'power4.inOut' },
        {
          opacity: 1,
          ease: 'power4.inOut',
        }
      );

      // 5) Параллакс фоны
      gsap.fromTo(
        '.case-background-main img',
        { yPercent: -15, ease: 'none' },
        {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: '.case-background-main',
            scrub: true,
            ...ST.current,
          },
        }
      );
      gsap.fromTo(
        '.case-dsgn7__bg img',
        { yPercent: -15, ease: 'none' },
        {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: '.case-dsgn7__bg',
            scrub: true,
            ...ST.current,
          },
        }
      );
    });

    // корректный refresh после реального лейаута
    requestAnimationFrame(() => ScrollTrigger.refresh());
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    const imgs = Array.from(document.querySelectorAll('.case img')).filter(
      (img) => !img.complete
    );
    const onImg = () => ScrollTrigger.refresh();
    imgs.forEach((img) => img.addEventListener('load', onImg, { once: true }));

    return () => {
      imgs.forEach((img) => img.removeEventListener('load', onImg));
      ctx.revert(); // убираем ВСЕ триггеры/твины, созданные внутри
    };
  }, [caseDSGNFourTitle]);

  // ===== Tooltip для MORE WORKS =====
  const tooltipRef = useRef(null);
  const tooltipTextRef = useRef(null);
  const tooltipTL = useRef(null);
  const gridRef = useRef(null);

  const moveTooltip = (e) => {
    gsap.to(tooltipRef.current, {
      x: e.clientX + 40,
      y: e.clientY,
      duration: 0.8,
      ease: 'power3.out',
    });
  };

  const swapText = (text) => {
    const box = tooltipRef.current;
    const textEl = tooltipTextRef.current;
    if (!box || !textEl) return;

    gsap.killTweensOf(box);
    gsap.set(box, { autoAlpha: 1 });

    if (textEl.textContent === text) return;

    if (tooltipTL.current) tooltipTL.current.kill();
    const tl = gsap.timeline();
    tooltipTL.current = tl;

    tl.to(textEl, { yPercent: -100, duration: 0.18, ease: 'power2.in' })
      .add(() => {
        textEl.textContent = text;
      })
      .set(textEl, { yPercent: 100 })
      .to(textEl, { yPercent: 0, duration: 0.22, ease: 'power2.out' });
  };

  const enterTooltip = (e, text) => {
    swapText(text);
    moveTooltip(e);
  };

  const leaveGrid = () => {
    const box = tooltipRef.current;
    if (!box) return;
    gsap.to(box, { autoAlpha: 0, duration: 0.2, ease: 'power2.out' });
  };

  useEffect(() => {
    // сразу и на следующий кадр — чтобы гарантированно после монтирования
    window.dispatchEvent(new Event('darkzones-ready'));
    requestAnimationFrame(() =>
      window.dispatchEvent(new Event('darkzones-ready'))
    );
  }, []);

  const location = useLocation();
  const navigate = useNavigate();

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setCurrentSlide(0);
  }, [location.pathname]);

  const itemsPerSlide = isMobile ? 2 : 3;

  const slides = useMemo(() => {
    const chunks = [];
    for (let i = 0; i < moreWorks.length; i += itemsPerSlide) {
      chunks.push(moreWorks.slice(i, i + itemsPerSlide));
    }
    return chunks;
  }, [moreWorks, itemsPerSlide]);

  const totalSlides = slides.length;

  useEffect(() => {
    if (currentSlide >= totalSlides && totalSlides > 0) {
      setCurrentSlide(totalSlides - 1);
    }
  }, [totalSlides, currentSlide]);

  const handlePrev = () => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => Math.min(totalSlides - 1, prev + 1));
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

  const btnRef = useRef(null);

  useEffect(() => {
    const btn = btnRef.current;

    ScrollTrigger.create({
      trigger: '.dark-zone',
      start: 'top 5%',
      end: 'bottom center',
      ...ST.current,
      onEnter: () => btn.classList.add('case-back-white'),
      onEnterBack: () => btn.classList.add('case-back-white'),
      onLeave: () => btn.classList.remove('case-back-white'),
      onLeaveBack: () => btn.classList.remove('case-back-white'),
    });
  }, []);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ delay: 0.8 }}
        className={`case ${theme}`.trim()}>
        <div className='container'>
          <NavLink
            ref={btnRef}
            className='case-back'
            onClick={(e) => handleAnchor(e, 'works')}
            to='/'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              width='20'
              height='16'
              viewBox='0 0 20 16'
              fill='none'>
              <path
                d='M18.5738 7.6158L0.784935 7.55245M7.54209 14.5716L0.573936 7.55185L7.58172 0.57166'
                stroke='#ffffff'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
            <span>back</span>
          </NavLink>
          <div className='case-image'>
            <img
              src={mainImage}
              alt={title}
            />
          </div>

          {window.innerWidth > 1100 ? (
            <h1 className='case-title animation-title'>{title}</h1>
          ) : (
            <h1 className='case-title'>
              <span>{title}</span>
            </h1>
          )}

          <div className='case-services'>
            <ul>
              {labels.map((label, i) => (
                <li
                  className='case-meta__col'
                  key={label}>
                  <div className='case-meta__label'>
                    {label} <Arrow />
                  </div>
                  <div className='case-meta__value'>{services[i] ?? ''}</div>
                </li>
              ))}
            </ul>
          </div>

          <div className='barcode'>
            <h2 className='barcode__title'>{barcodeTitle}</h2>
            <img
              src={barcode}
              alt=''
            />
          </div>

          <div className='case-description'>
            {sections.map((s, i) => (
              <div
                className='case-meta__col'
                key={i}>
                <div className='case-meta__label'>
                  {s.label} <Arrow />
                </div>
                <div className='case-meta__value'>
                  {(s.text || []).filter(Boolean).map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
            {websiteLink && (
              <a
                href={websiteLink}
                target='_blank'
                rel='noopener noreferrer'
                className='header-contact link-line'>
                {websiteText}
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='21'
                  height='21'
                  viewBox='0 0 21 21'
                  fill='none'>
                  <path
                    d='M1.81213 19.1203L19.4395 1.43779M5.76584 1.24781L19.6484 1.2279L19.6922 15.1104'
                    stroke='rgb(239, 239, 239)'
                    strokeWidth='2'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </a>
            )}
          </div>
        </div>

        <div className='dark-zone'>
          <div className='case-background'>
            <div className='case-background-main'>
              <img src={caseBackgroundMain} alt="" />
            </div>
            <div className='container'>
              <div className='case-background-top case-background-block'>
                <h2 className='case-title-dark'>
                  <span>{caseBackgroundTopTitle}</span>
                </h2>
                <div className='case-background__top-image'>
                  <img
                    className='animated-img'
                    src={caseBackgroundTopImage}
                    alt=""
                  />
                </div>
              </div>

              <div className='case-background-middle case-background-block'>
                <h2 className='case-title-dark'>
                  <span>{caseBackgroundMiddleTitle}</span>
                </h2>
                <div className='case-background__top-image-second'>
                  <img
                    className='animated-img'
                    src={caseBackgroundMiddleImage}
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>

          <div className='case-dsgn3'>
            <div className='container'>
              <div className='case-dsgn3__wrapper'>
                <div>
                  <img src={caseDSGNThree} alt="" />
                </div>
                <h2 className='case-title-dark'>
                  <span>{caseDSGNThreeTitle}</span>
                </h2>
              </div>
            </div>
          </div>

          <div className='case-dsgn4'>
            {caseDSGNFourBg ? (
              <div className='case-dsgn4__bg'>
                <img src={caseDSGNFourBg} alt="" />
              </div>
            ) : null}

            <div className='container'>
              <div className='case-dsgn4__wrapper'>
                {/* split-слова: span.word > span.word__inner */}
                <h2
                  className='breaks case-split-title'
                  ref={dsgn4TitleRef}>
                  {String(caseDSGNFourTitle || '')
                    .split('\n')
                    .flatMap((line, li, arr) => [
                      ...line
                        .trim()
                        .split(/\s+/)
                        .filter(Boolean)
                        .map((w, wi) => (
                          <span
                            className='word'
                            key={`${li}-${wi}`}>
                            <span className='word__inner'>{w}</span>
                          </span>
                        )),
                      li < arr.length - 1 ? <br key={`br-${li}`} /> : null,
                    ])}
                </h2>

                <div className='case-dsgn4__img'>
                  <img src={caseDSGNFourImg} alt="" />
                </div>
              </div>
            </div>
          </div>

          <div className='case-dsgn5'>
            <div className='container'>
              <div className='case-dsgn5__wrapper'>
                <h2 className='case-title-dark'>
                  <span>{caseDSGNFiveTitle}</span>
                </h2>
                <div className='case-dsgn5__img'>
                  <img
                    className='animated-img'
                    src={caseDSGNFiveImg}
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>

          <div className='case-dsgn6'>
            <div className='container'>
              <div className='case-dsgn6__wrapper'>
                <h2 className='case-title-dark'>
                  <span>{caseDSGNSixTitle}</span>
                </h2>
                <div className='case-dsgn6__img'>
                  <img
                    className='animated-img'
                    src={caseDSGNSixImg}
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>

          <div className='case-dsgn7'>
            <div className='case-dsgn7__bg'>
              <img src={caseDSGNSevenBg} alt="" />
            </div>
            <div className='container'>
              <div className='case-dsgn7__wrapper'>
                <div className='case-dsgn7__img'>
                  {caseDSGNSevenVideo ? (
                    <video
                      className='case-dsgn7__media'
                      src={caseDSGNSevenVideo}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload='metadata'
                    />
                  ) : (
                    <img
                      className='case-dsgn7__media'
                      src={caseDSGNSevenImg}
                      alt=""
                    />
                  )}
                </div>
                <h2 className='case-title-dark'>
                  <span>{caseDSGNSevenTitle}</span>
                </h2>
              </div>
            </div>
          </div>
        </div>

        {moreWorks.length > 0 && (
          <div className='case-more-works'>
            <div className='container'>
              <h2 className='case-more-works__title animation-title'>
                MORE WORKS
              </h2>

              <div className='case-more-works__slider'>
                <div
                  className='case-more-works__track-wrapper'
                  ref={gridRef}
                  onMouseMove={moveTooltip}
                  onMouseLeave={leaveGrid}>
                  <div
                    className='case-more-works__track'
                    style={{
                      transform: `translateX(-${currentSlide * 100}%)`,
                    }}>
                    {slides.map((slideItems, slideIdx) => (
                      <ul
                        className='case-more-works__slide'
                        key={slideIdx}>
                        {slideItems.map(({ to, img, alt }, i) => (
                          <li
                            className='case-more-works__item'
                            key={i}>
                            <NavLink
                              to={to}
                              className='case-more-works__link'
                              onMouseEnter={(e) => enterTooltip(e, alt || '')}>
                              <img
                                src={img}
                                alt={alt || ''}
                                loading='lazy'
                              />
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </div>

                <div className='case-more-works__controls'>
                  <button
                    type='button'
                    className={`case-more-works__arrow case-more-works__arrow--prev ${
                      currentSlide === 0 ? 'is-disabled' : ''
                    }`}
                    onClick={handlePrev}
                    disabled={currentSlide === 0}
                    aria-label='Previous works'>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='26'
                      height='22'
                      viewBox='0 0 26 22'
                      fill='none'>
                      <path
                        d='M0.999219 11.9753C0.446935 11.9747 -0.000429988 11.5264 2.98023e-06 10.9741C0.000434041 10.4218 0.448501 9.97467 1.00078 9.97533L1 10.9753L0.999219 11.9753ZM24.7194 10.0038C25.2717 10.0045 25.7191 10.4527 25.7187 11.005C25.7182 11.5573 25.2702 12.0045 24.7179 12.0038L24.7187 11.0038L24.7194 10.0038ZM14.951 1.68141C14.5745 1.27718 14.5969 0.644419 15.001 0.268098C15.405 -0.108221 16.0378 -0.085596 16.4143 0.318635L15.6827 1.00002L14.951 1.68141ZM25 11.0039L25.7316 10.3225C26.0895 10.7067 26.0895 11.302 25.7316 11.6859L25 11.0039ZM16.4143 21.682C16.0378 22.0859 15.405 22.108 15.001 21.7314C14.5969 21.3547 14.5745 20.7219 14.951 20.318L15.6827 21L16.4143 21.682ZM1 10.9753L1.00078 9.97533L24.7194 10.0038L24.7187 11.0038L24.7179 12.0038L0.999219 11.9753L1 10.9753ZM15.6827 1.00002L16.4143 0.318635L25.7316 10.3225L25 11.0039L24.2684 11.6853L14.951 1.68141L15.6827 1.00002ZM25 11.0039L25.7316 11.6859L16.4143 21.682L15.6827 21L14.951 20.318L24.2684 10.3219L25 11.0039Z'
                        fill='currentColor'
                      />
                    </svg>
                  </button>

                  <span className='case-more-works__more-label'>MORE</span>

                  <button
                    type='button'
                    className={`case-more-works__arrow case-more-works__arrow--next ${
                      currentSlide >= totalSlides - 1 ? 'is-disabled' : ''
                    }`}
                    onClick={handleNext}
                    disabled={currentSlide >= totalSlides - 1}
                    aria-label='Next works'>
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='26'
                      height='22'
                      viewBox='0 0 26 22'
                      fill='none'>
                      <path
                        d='M0.999219 11.9753C0.446935 11.9747 -0.000429988 11.5264 2.98023e-06 10.9741C0.000434041 10.4218 0.448501 9.97467 1.00078 9.97533L1 10.9753L0.999219 11.9753ZM24.7194 10.0038C25.2717 10.0045 25.7191 10.4527 25.7187 11.005C25.7182 11.5573 25.2702 12.0045 24.7179 12.0038L24.7187 11.0038L24.7194 10.0038ZM14.951 1.68141C14.5745 1.27718 14.5969 0.644419 15.001 0.268098C15.405 -0.108221 16.0378 -0.085596 16.4143 0.318635L15.6827 1.00002L14.951 1.68141ZM25 11.0039L25.7316 10.3225C26.0895 10.7067 26.0895 11.302 25.7316 11.6859L25 11.0039ZM16.4143 21.682C16.0378 22.0859 15.405 22.108 15.001 21.7314C14.5969 21.3547 14.5745 20.7219 14.951 20.318L15.6827 21L16.4143 21.682ZM1 10.9753L1.00078 9.97533L24.7194 10.0038L24.7187 11.0038L24.7179 12.0038L0.999219 11.9753L1 10.9753ZM15.6827 1.00002L16.4143 0.318635L25.7316 10.3225L25 11.0039L24.2684 11.6853L14.951 1.68141L15.6827 1.00002ZM25 11.0039L25.7316 11.6859L16.4143 21.682L15.6827 21L14.951 20.318L24.2684 10.3219L25 11.0039Z'
                        fill='currentColor'
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Курсорная плашка */}
              <div
                className='case-tooltip'
                ref={tooltipRef}>
                <span
                  className='case-tooltip__text'
                  ref={tooltipTextRef}></span>
              </div>
            </div>
          </div>
        )}
      </motion.div>

      <motion.div
        className='slide-page-transition'
        initial={{ y: '-100%' }}
        animate={{ y: '100%' }}
        transition={{ duration: 1.3, ease: [0.79, 0.08, 0.35, 0.96] }}
      />
    </>
  );
};

export default Template;
