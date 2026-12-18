import { useEffect, useState } from 'react';
import { profile } from './data/site';

const Time = () => {
  const [time, setTime] = useState('');
  const [offset, setOffset] = useState('GMT+2');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const gazaTime = now.toLocaleTimeString('en-GB', {
        timeZone: 'Asia/Gaza',
        hour: '2-digit',
        minute: '2-digit',
      });
      const zonePart = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Gaza',
        timeZoneName: 'shortOffset',
      })
        .formatToParts(now)
        .find((part) => part.type === 'timeZoneName');

      setTime(gazaTime);
      if (zonePart?.value) setOffset(zonePart.value.replace('GMT', 'GMT'));
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className='kyiv-clock'>
      <h2>{profile.location.toLowerCase()}:</h2>
      <p>
        ({offset}) {time}
      </p>
    </div>
  );
};

export default Time;
