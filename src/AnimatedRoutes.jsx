import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layouts/Layout';
import MainPage from './components/MainPage/MainPage';
import NotFound from './components/NotFound/NotFound';
import ProjectPage from './components/Projects/ProjectPage';
import Sent from './components/Sent/Sent';
import { AnimatePresence } from 'framer-motion';

import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';
import useGATracking from './useGATracking';

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

const AnimatedRoutes = ({ heroVisible, setHeroVisible }) => {
  const location = useLocation();

  useGATracking();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  const onExitComplete = () => {
    const useCustom = window.innerWidth < 1100;
    const scroller = useCustom
      ? document.querySelector('.scroll-container')
      : window;

    gsap.set(scroller, { scrollTo: 0 });
  };

  useEffect(() => {
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [location.pathname]);

  return (
    <AnimatePresence
      mode='wait'
      initial={false}
      onExitComplete={onExitComplete}>
      <Routes
        location={location}
        key={location.pathname}>
        <Route
          path='/'
          element={<Layout />}>
          <Route
            index
            element={
              <MainPage
                heroVisible={heroVisible}
                setHeroVisible={setHeroVisible}
              />
            }
          />
          <Route
            path='projects/:slug'
            element={<ProjectPage />}
          />
          <Route
            path='sent'
            element={<Sent />}
          />
          <Route
            path='*'
            element={<NotFound />}
          />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

export default AnimatedRoutes;
