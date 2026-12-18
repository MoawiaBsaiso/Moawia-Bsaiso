import { useCopy } from '../Animation/CopyContext';
import { NavLink } from 'react-router-dom';
import { hero, profile } from '../../data/site';
import './style.scss';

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

const Hero = () => {
  const { copy } = useCopy();

  const handleClick = (e) => {
    copy(profile.email, e);
  };

  const digits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

  return (
    <section className='hero'>
      <div className='container'>
        <div className='hero__wrapper'>
          <h1 className='hero-title'>
            <div className='hero-title__number'>
              <div className='hero-title__number-wrap hero-title__number-first'>
                {digits.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
              <span className='hero-title__number-second'>,</span>
              <div className='hero-title__number-wrap hero-title__number-third'>
                {digits.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
              <div className='hero-title__number-wrap hero-title__number-four'>
                {digits.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
              <div className='hero-title__number-wrap hero-title__number-five'>
                {digits.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </div>
            {hero.title.map((word, wordIndex) => (
              <div
                className='hero-word'
                key={`word-${wordIndex}`}>
                {word.split('').map((char, index) => (
                  <span
                    key={`${wordIndex}-${index}`}
                    className='hero-letter'>
                    {char}
                  </span>
                ))}
              </div>
            ))}
          </h1>
          <div className='hero-designer'>
            <div className='hero-designer__descr'>
              {hero.roles.map((role, i) => (
                <p key={i}>
                  <span>{role}</span>
                </p>
              ))}
            </div>
            <div className='hero-designer__img'>
              <img
                src={hero.image}
                alt={hero.imageAlt}
              />
            </div>
          </div>
          <div className='hero-based'>
            <span>based</span>
            <span>in</span>
            <span>{hero.basedIn}</span>
          </div>
          <div className='hero-description'>
            <p>{hero.description[0]}</p>
            <p>{hero.description[1]}</p>
          </div>
          <NavLink
            to={hero.recentWork.to}
            className='hero-recent'>
            <span>
              {hero.recentWork.label}
              <ArrowIcon />
            </span>
            <span>{hero.recentWork.title}</span>
          </NavLink>
          <a
            href={`mailto:${profile.email}`}
            className='hero-collab'
            onClick={handleClick}>
            <span>
              {hero.collab.label}
              <ArrowIcon />
            </span>
            <span className='link-line'>{hero.collab.emailLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
