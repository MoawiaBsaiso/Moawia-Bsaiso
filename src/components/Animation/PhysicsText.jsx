import React, { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import { useLenis } from '@studio-freight/react-lenis';
import './style.scss';

const lines = [
  { text: 'GOOD SOFTWARE', white: true },
  { text: 'IS NOT JUST CODE', white: false },
  { text: 'THAT RUNS, BUT', white: false },
  { text: 'SOMETHING PEOPLE', white: true },
  { text: 'CAN TRUST AND USE.', white: true },
];

const PhysicsText = () => {
  const sceneRef = useRef(null);
  const engineRef = useRef(null);
  const renderRef = useRef(null);
  const runnerRef = useRef(null);
  const canvasRef = useRef(null);

  const allBodiesRef = useRef([]);
  const initialPositionsRef = useRef([]);
  const isDroppedRef = useRef(false);
  const rafIdRef = useRef(null);

  const lenis = useLenis();

  async function waitForStableLayout() {
    if (document.readyState !== 'complete') {
      await new Promise((r) =>
        window.addEventListener('load', r, { once: true })
      );
    }
    if (document.fonts?.ready) {
      await document.fonts.ready;
    } else if (document.fonts?.load) {
      try {
        await document.fonts.load('900 100px "Sofia Sans Condensed"');
      } catch {}
    }
    await new Promise((r) => requestAnimationFrame(() => r()));
  }

  useEffect(() => {
    let destroyed = false;
    let cleanupFn = null;

    const init = async () => {
      await waitForStableLayout();
      if (destroyed) return;

      const width = window.innerWidth;
      const height = window.innerHeight;
      const BASE_WIDTH = 1920;
      const scale = width / BASE_WIDTH;

      const BASE_FONT_SIZE = width > 1100 ? 170 : 230;
      const BASE_CHAR_HEIGHT = width > 1100 ? 150 : 250;
      const BASE_LINE_SPACING = width > 1100 ? 140 : 200;
      const BASE_CHAR_SPACING = -80;

      const FONT_SIZE = BASE_FONT_SIZE * scale;
      const CHAR_HEIGHT = BASE_CHAR_HEIGHT * scale;
      const LINE_SPACING = BASE_LINE_SPACING * scale;
      const adjustedCharSpacing = BASE_CHAR_SPACING * scale;

      let totalTextHeight = LINE_SPACING * lines.length;
      let verticalScale =
        totalTextHeight > height ? height / totalTextHeight : 1;

      const adjustedFontSize = FONT_SIZE * verticalScale;
      const adjustedCharHeight = CHAR_HEIGHT * verticalScale;
      const adjustedLineSpacing = LINE_SPACING * verticalScale;
      const offsetY = 150 * verticalScale;

      const STRENGTH_POWER = width > 768 ? 0.08 : 0.03;

      try {
        if (document.fonts?.load) {
          await document.fonts.load(
            `900 ${Math.max(60, adjustedFontSize)}px "Sofia Sans Condensed"`
          );
        }
      } catch {}

      if (!canvasRef.current)
        canvasRef.current = document.createElement('canvas');
      const measureCtx = canvasRef.current.getContext('2d');
      measureCtx.font = `900 ${adjustedFontSize}px "Sofia Sans Condensed", sans-serif`;
      measureCtx.textAlign = 'left';
      measureCtx.textBaseline = 'alphabetic';

      const { Engine, Render, World, Bodies, Events, Runner, Body } = Matter;

      const engine = Engine.create({
        positionIterations: 8,
        velocityIterations: 6,
      });
      engineRef.current = engine;

      const render = Render.create({
        element: sceneRef.current,
        engine,
        options: {
          width,
          height,
          pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
          wireframes: false,
          background: '#101010',
        },
      });
      renderRef.current = render;

      engine.gravity.y = 3;

      const FLOOR_H = Math.max(16, 0.12 * adjustedCharHeight);
      const floorY = height + FLOOR_H / 2;
      const floor = Bodies.rectangle(width / 2, floorY, width * 2, FLOOR_H, {
        isStatic: true,
        restitution: 0,
        friction: 1,
        frictionStatic: 1,
        render: { visible: false },
      });

      const wallW = 40;
      const leftWall = Bodies.rectangle(
        -wallW / 2,
        height / 2,
        wallW,
        height * 2,
        {
          isStatic: true,
          render: { visible: false },
        }
      );
      const rightWall = Bodies.rectangle(
        width + wallW / 2,
        height / 2,
        wallW,
        height * 2,
        {
          isStatic: true,
          render: { visible: false },
        }
      );

      World.add(engine.world, [floor, leftWall, rightWall]);

      const DROP_THRESHOLD = 0.20;
      const REASSEMBLE_THRESHOLD = 0.10;

      let yOffset = offsetY;
      const allBodies = [];
      const initialPositions = [];

      const advance = (text, i) =>
        measureCtx.measureText(text.slice(0, i)).width;
      const tracking = adjustedCharSpacing * 0.1;

      lines.forEach((line) => {
        const text = line.text;
        const chars = [...text];

        // Measure total line width to center horizontally
        const lineWidth = advance(text, chars.length) + tracking * (chars.length - 1);
        const lineStartX = width / 2 - lineWidth / 2;

        chars.forEach((char, i) => {
          const wPrev = advance(text, i);
          const wNext = advance(text, i + 1);
          const charWidth = Math.max(1, wNext - wPrev + tracking);

          const cx = lineStartX + wPrev + tracking * i + charWidth / 2;

          const body = Bodies.rectangle(
            cx,
            yOffset,
            charWidth,
            adjustedCharHeight,
            {
              restitution: 0.2,
              friction: 0.03,
              frictionAir: 0.02,
              density: 0.0005,
              render: { fillStyle: 'transparent', strokeStyle: 'transparent' },
            }
          );

          body.customChar = char;
          body.customColor = line.white ? '#ffffff' : '#a9a9a9';
          Body.setStatic(body, true);

          World.add(engine.world, body);
          allBodies.push(body);
          initialPositions.push({ x: body.position.x, y: body.position.y });
        });

        yOffset += adjustedLineSpacing;
      });

      allBodiesRef.current = allBodies;
      initialPositionsRef.current = initialPositions;

      const afterRender = () => {
        const ctx = render.context;
        allBodiesRef.current.forEach((body) => {
          const { position, angle, customChar, customColor } = body;
          ctx.save();
          ctx.translate(position.x, position.y);
          ctx.rotate(angle);
          ctx.fillStyle = customColor;
          ctx.font = `900 ${adjustedFontSize}px "Sofia Sans Condensed", sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(customChar, 0, 0);
          ctx.restore();
        });
      };
      Events.on(render, 'afterRender', afterRender);

      const cancelRaf = () => {
        if (rafIdRef.current) {
          cancelAnimationFrame(rafIdRef.current);
          rafIdRef.current = null;
        }
      };

      const mouseRadius = width > 768 ? 130 : 80;
      const mouseRadiusSq = mouseRadius * mouseRadius;

      const handleMouseMove = (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        allBodiesRef.current.forEach((body) => {
          if (body.isStatic) return;
          const dx = body.position.x - mouseX;
          const dy = body.position.y - mouseY;
          const d2 = dx * dx + dy * dy;
          if (d2 < mouseRadiusSq) {
            const d = Math.sqrt(d2) || 1;
            const factor = 1 - d / mouseRadius;
            const strength = STRENGTH_POWER * factor;
            Matter.Body.applyForce(body, body.position, {
              x: (dx / d) * strength,
              y: (dy / d) * strength,
            });
          }
        });
      };

      const reassemble = () => {
        cancelRaf();
        isDroppedRef.current = false;

        // Freeze bodies in place so gravity doesn't pull them off line during lerp
        allBodiesRef.current.forEach((body) => {
          Matter.Body.setStatic(body, true);
        });

        const startPositions = allBodiesRef.current.map((b) => ({
          x: b.position.x,
          y: b.position.y,
        }));
        const targets = initialPositionsRef.current;
        const duration = 600;
        const startTime = performance.now();

        const easeOut = (t) => 1 - Math.pow(1 - t, 3);

        const step = (now) => {
          const t = Math.min(1, (now - startTime) / duration);
          const et = easeOut(t);

          allBodiesRef.current.forEach((body, i) => {
            const sx = startPositions[i].x;
            const sy = startPositions[i].y;
            const tx = targets[i].x;
            const ty = targets[i].y;

            Matter.Body.setPosition(body, {
              x: sx + (tx - sx) * et,
              y: sy + (ty - sy) * et,
            });
            Matter.Body.setAngle(body, 0);
            Matter.Body.setVelocity(body, { x: 0, y: 0 });
            Matter.Body.setAngularVelocity(body, 0);
          });

          if (t < 1) {
            rafIdRef.current = requestAnimationFrame(step);
          } else {
            window.removeEventListener('mousemove', handleMouseMove);
          }
        };

        rafIdRef.current = requestAnimationFrame(step);
      };

      const dropLetters = () => {
        if (isDroppedRef.current) return;
        isDroppedRef.current = true;

        allBodiesRef.current.forEach((body, i) => {
          setTimeout(() => {
            Matter.Body.setStatic(body, false);
            const fx = (Math.random() - 0.5) * 0.006;
            const fy = Math.random() * 0.0015;
            Matter.Body.applyForce(body, body.position, { x: fx, y: fy });
          }, i * 12);
        });

        window.addEventListener('mousemove', handleMouseMove);
      };

      const runner = Runner.create();
      runnerRef.current = runner;
      Runner.run(runner, engine);
      Render.run(render);

      const onLenScroll = () => {
        const triggerEl =
          document.querySelector('.physics-section') ||
          document.querySelector('.about-first__wrapper');
        if (!triggerEl) return;

        const rect = triggerEl.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const sectionHeight = rect.height;
        const pinDistance = sectionHeight - viewportHeight;

        if (pinDistance <= 0) return;

        const progress = Math.max(0, Math.min(1, -rect.top / pinDistance));

        if (progress >= DROP_THRESHOLD) {
          dropLetters();
        } else if (progress <= REASSEMBLE_THRESHOLD && isDroppedRef.current) {
          reassemble();
        }
      };

      lenis.on('scroll', onLenScroll);
      onLenScroll(); // initial check

      cleanupFn = () => {
        lenis.off('scroll', onLenScroll);
        cancelRaf();
        try {
          Events.off(render, 'afterRender', afterRender);
        } catch {}
        try {
          Render.stop(render);
        } catch {}
        if (render?.canvas && render.canvas.parentNode) {
          render.canvas.parentNode.removeChild(render.canvas);
        }
        try {
          World.clear(engine.world, false);
        } catch {}
        try {
          Matter.Engine.clear(engine);
        } catch {}
        if (runnerRef.current) {
          try {
            Runner.stop(runnerRef.current);
          } catch {}
          runnerRef.current = null;
        }
        window.removeEventListener('mousemove', handleMouseMove);
      };
    };

    init();

    return () => {
      destroyed = true;
      if (cleanupFn) cleanupFn();
    };
  }, [lenis]);

  return (
    <div
      className='canvas-text'
      ref={sceneRef}
      style={{ opacity: 1 }}>
      <div className='canvas-text__bg' />
    </div>
  );
};

export default PhysicsText;
