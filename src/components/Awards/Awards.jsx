// Awards.jsx
import "./style.scss";
import useTitleAnimation from "../Animation/useTitleAnimation";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { highlights } from "../../data/site";

const Awards = () => {
  useTitleAnimation();

  const scopeRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const root = scopeRef.current;
      if (!root) return;

      const blocks = gsap.utils.toArray(root.querySelectorAll(".awards-block"));
      const cleanups = [];

      const HIDE_TOP = "polygon(0 0, 100% 0, 100% 0, 0 0)";
      const SHOW = "polygon(0 0, 100% 0, 100% 100%, 0 100%)";
      const HIDE_BOTTOM = "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)";

      const mq = window.matchMedia("(max-width: 620px)");

      const preview = root.querySelector(".awards-preview");
      const previewWrap = preview?.querySelector(".awards-preview__wrap");
      if (!preview || !previewWrap) return;

      // âœ… ذ؟ذµر€ذµذ½ذ¾رپذ¸ذ¼ ذ؛ذ°ذ¶ذ´ر‹ذ¹ .awards-block__img-wrap ذ² preview
      const wrapsByIndex = [];

      blocks.forEach((block, i) => {
        const img = block.querySelector(".awards-block__img");
        const wrap = block.querySelector(".awards-block__img-wrap");
        if (!wrap) return;

        wrapsByIndex[i] = wrap;

        // desktop/tablet: ذ¼ذ¾ذ¶ذµذ¼ ذ´ذµر€ذ¶ذ°ر‚رŒ ذ²رپذµ ذ²ذ½رƒر‚ر€ذ¸ previewWrap رپذ»ذ¾رڈذ¼ذ¸
        previewWrap.appendChild(wrap);

        if (img) img.setAttribute("data-moved", "true");
      });

      // -----------------------------
      // âœ… ONLY CLIP-PATH ANIMATIONS
      // -----------------------------

      const getAnimConfig = () => {
        const isMobile = mq.matches;

        return {
          openDur: isMobile ? 1.25 : 1.2,
          closeDur: isMobile ? 1.05 : 1.0,
          imgScaleInDur: isMobile ? 0.9 : 0.8,
          imgScaleOutDur: isMobile ? 0.85 : 0.8,
          stagger: isMobile ? 0.06 : 0.05,

          // âœ… ذ½ذµذ±ذ¾ذ»رŒرˆذ¾ذ¹ رپذ´ذ²ذ¸ذ³, ر‡ر‚ذ¾ذ±ر‹ ذ½ذµ ذ±ر‹ذ»ذ¾ ذ؛ذ°رˆذ¸
          openDelayMobile: isMobile ? 0.8 : 0.0,

          hoverDelay: 500,
        };
      };

      const prepWrapHidden = (wrap) => {
        if (!wrap) return;
        const pics = wrap.querySelectorAll(".awards-block__img-picture");
        const imgs = wrap.querySelectorAll(".awards-block__img-picture img");
        gsap.set(pics, { clipPath: HIDE_TOP });
        gsap.set(imgs, { scale: 1.3 });
      };

      const tlClose = (wrap) => {
        if (!wrap) return gsap.timeline();

        const { closeDur, imgScaleOutDur, stagger } = getAnimConfig();
        const pics = wrap.querySelectorAll(".awards-block__img-picture");
        const imgs = wrap.querySelectorAll(".awards-block__img-picture img");

        gsap.killTweensOf([pics, imgs]);

        const tl = gsap.timeline();
        tl.to(
          pics,
          {
            clipPath: HIDE_BOTTOM,
            duration: closeDur,
            ease: "power3.inOut",
            stagger,
            overwrite: "auto",
          },
          0,
        );

        tl.to(
          imgs,
          {
            scale: 1.3,
            duration: imgScaleOutDur,
            ease: "power3.inOut",
            stagger,
            overwrite: "auto",
          },
          0,
        );

        // âœ… ذ؟ذ¾رپذ»ذµ ذ·ذ°ذ؛ر€ر‹ر‚ذ¸رڈ ذ²ذ¾ذ·ذ²ر€ذ°ر‰ذ°ذµذ¼ ذ² HIDE_TOP
        tl.add(() => {
          gsap.set(pics, { clipPath: HIDE_TOP });
          gsap.set(imgs, { scale: 1.3 });
        });

        return tl;
      };

      const tlOpen = (wrap, { immediate = false } = {}) => {
        if (!wrap) return gsap.timeline();

        const { openDur, imgScaleInDur, stagger } = getAnimConfig();
        const pics = wrap.querySelectorAll(".awards-block__img-picture");
        const imgs = wrap.querySelectorAll(".awards-block__img-picture img");

        gsap.killTweensOf([pics, imgs]);

        if (immediate) {
          gsap.set(pics, { clipPath: SHOW });
          gsap.set(imgs, { scale: 1 });
          return gsap.timeline();
        }

        gsap.set(pics, { clipPath: HIDE_TOP });
        gsap.set(imgs, { scale: 1.3 });

        const tl = gsap.timeline();
        tl.to(
          pics,
          {
            clipPath: SHOW,
            duration: openDur,
            ease: "power3.out",
            stagger,
            overwrite: "auto",
          },
          0,
        );

        tl.to(
          imgs,
          {
            scale: 1,
            duration: imgScaleInDur,
            ease: "power3.out",
            stagger,
            overwrite: "auto",
          },
          0,
        );

        return tl;
      };

      // ------------------------------------------------
      // âœ… MOBILE DOM POOL: ر‡ر‚ذ¾ذ±ر‹ wraps ذ½ذµ "رپر‚ذµذ؛ذ¾ذ¼"
      // ------------------------------------------------
      const pool = document.createElement("div");
      pool.style.display = "none";
      preview.appendChild(pool);

      const syncMobileDom = (activeWrap) => {
        if (!mq.matches) return;

        wrapsByIndex.forEach((w) => {
          if (!w) return;
          if (w.parentNode !== pool) pool.appendChild(w);
        });

        if (activeWrap) previewWrap.appendChild(activeWrap);
      };

      // âœ… scroll ذ²ذ؛ذ»رژر‡ذ°ذµذ¼ ر‚ذ¾ذ»رŒذ؛ذ¾ ذµرپذ»ذ¸ ذ؛ذ¾ذ½ر‚ذµذ½ر‚ ر€ذµذ°ذ»رŒذ½ذ¾ رˆذ¸ر€ذµ
      const updatePreviewScroll = () => {
        if (!mq.matches) {
          preview.classList.remove("is-scrollable");
          preview.style.overflowX = "";
          preview.scrollLeft = 0;
          return;
        }

        const activeWrap =
          activeIndex !== null ? wrapsByIndex[activeIndex] : wrapsByIndex[0];

        if (!activeWrap) {
          preview.classList.remove("is-scrollable");
          preview.style.overflowX = "hidden";
          preview.scrollLeft = 0;
          return;
        }

        // ذ´ذ°ر‘ذ¼ DOM ذ؟ر€ذ¸ذ¼ذµذ½ذ¸ر‚رŒرپرڈ
        requestAnimationFrame(() => {
          const needScroll = preview.scrollWidth > preview.clientWidth + 1;
          preview.classList.toggle("is-scrollable", needScroll);
          preview.style.overflowX = needScroll ? "auto" : "hidden";
          if (!needScroll) preview.scrollLeft = 0;
        });
      };

      // init: ذ²رپذµ رپذ؛ر€ر‹ر‚ر‹
      wrapsByIndex.forEach(prepWrapHidden);

      let activeIndex = null;
      let mobileSwitchTL = null;

      const setActive = (index, { immediate = false } = {}) => {
        const nextWrap = wrapsByIndex[index];
        if (!nextWrap) return;

        // underline on mobile
        if (mq.matches) {
          blocks.forEach((b, i) =>
            b.classList.toggle("is-active", i === index),
          );
        }

        const isMobile = mq.matches;

        // DESKTOP
        if (!isMobile) {
          if (activeIndex !== null && activeIndex !== index) {
            tlClose(wrapsByIndex[activeIndex]);
          }
          activeIndex = index;
          tlOpen(nextWrap, { immediate });
          updatePreviewScroll();
          return;
        }

        // MOBILE
        if (mobileSwitchTL) {
          mobileSwitchTL.kill();
          mobileSwitchTL = null;
        }

        const prevWrap =
          activeIndex !== null ? wrapsByIndex[activeIndex] : null;
        activeIndex = index;

        const { openDelayMobile } = getAnimConfig();

        // âœ… ذ² DOM ذ´ذµر€ذ¶ذ¸ذ¼ ر‚ذ¾ذ»رŒذ؛ذ¾ ذ¾ذ´ذ¸ذ½ wrap
        syncMobileDom(nextWrap);

        // âœ… ذ؟ذµر€ذµرپر‡ر‘ر‚ overflow
        updatePreviewScroll();

        mobileSwitchTL = gsap.timeline();

        if (prevWrap && prevWrap !== nextWrap) {
          // ر‡ر‚ذ¾ذ±ر‹ ذ؛ذ¾ر€ر€ذµذ؛ر‚ذ½ذ¾ ذ·ذ°ذ؛ر€ر‹ر‚رŒ â€” ذ½ذ° ذ²ر€ذµذ¼رڈ ذ´ذ¾ذ±ذ°ذ²ذ¸ذ¼ prevWrap ذ¾ذ±ر€ذ°ر‚ذ½ذ¾ ذ² previewWrap
          previewWrap.appendChild(prevWrap);

          mobileSwitchTL.add(tlClose(prevWrap), 0);

          // ذ؟ذ¾رپذ»ذµ close â€” ذ²ذ¾ذ·ذ²ر€ذ°ر‰ذ°ذµذ¼ prevWrap ذ² pool (ذ¸ذ½ذ°ر‡ذµ ذ±رƒذ´ذµر‚ رپر‚ذµذ؛)
          mobileSwitchTL.add(() => {
            if (prevWrap.parentNode !== pool) pool.appendChild(prevWrap);
          }, ">-0.001");
        }

        mobileSwitchTL.add(tlOpen(nextWrap, { immediate }), openDelayMobile);

        mobileSwitchTL.eventCallback("onComplete", () => {
          mobileSwitchTL = null;
          updatePreviewScroll();
        });
      };

      // âœ… initial state
      if (mq.matches && wrapsByIndex[0]) {
        syncMobileDom(wrapsByIndex[0]);
        setActive(0, { immediate: true });
      } else {
        // ذ´ذµرپذ؛ر‚ذ¾ذ؟: ذ؟ر€ذ¾رپر‚ذ¾ ذ½ذµ ذ´ذ°ر‘ذ¼ ذ³ذ¾ر€ذ¸ذ·ذ¾ذ½ر‚ذ°ذ»رŒذ½ذ¾ذ¼رƒ رپذ؛ر€ذ¾ذ»ذ»رƒ ذ¶ذ¸ر‚رŒ
        updatePreviewScroll();
      }

      // resize watcher
      const onResize = () => {
        // ذ؟ر€ذ¸ ذ؟ذµر€ذµر…ذ¾ذ´ذµ ذ´ذµرپذ؛ر‚ذ¾ذ؟ <-> ذ¼ذ¾ذ±ذ°ذ¹ذ» ذ½رƒذ¶ذ½ذ¾ ذ؟ذµر€ذµرپذ¾ذ±ر€ذ°ر‚رŒ DOM
        if (mq.matches) {
          const current =
            activeIndex !== null ? wrapsByIndex[activeIndex] : wrapsByIndex[0];
          syncMobileDom(current);
        } else {
          // ذ´ذµرپذ؛ر‚ذ¾ذ؟: ذ¼ذ¾ذ¶ذ½ذ¾ ذ²ذµر€ذ½رƒر‚رŒ ذ²رپذµ wraps ذ² previewWrap رپذ»ذ¾رڈذ¼ذ¸
          wrapsByIndex.forEach((w) => {
            if (!w) return;
            if (w.parentNode !== previewWrap) previewWrap.appendChild(w);
          });
        }
        updatePreviewScroll();
      };

      window.addEventListener("resize", onResize);
      cleanups.push(() => window.removeEventListener("resize", onResize));

      // events
      blocks.forEach((block, index) => {
        let enterTimer = null;

        const onEnter = () => {
          if (mq.matches) return;
          if (enterTimer) clearTimeout(enterTimer);

          enterTimer = window.setTimeout(() => {
            setActive(index, { immediate: false });
          }, getAnimConfig().hoverDelay);

          block.__enterTimer = enterTimer;
        };

        const onLeave = () => {
          if (mq.matches) return;
          if (enterTimer) clearTimeout(enterTimer);
          enterTimer = null;
          block.__enterTimer = null;

          if (activeIndex !== null) {
            tlClose(wrapsByIndex[activeIndex]);
            activeIndex = null;
            updatePreviewScroll();
          }
        };

        const onClick = () => {
          if (!mq.matches) return;

          setActive(index, { immediate: false });

          // ذµرپذ»ذ¸ رپذ؛ر€ذ¾ذ»ذ» ذ½رƒذ¶ذµذ½ â€” رƒذ²ذ¾ذ´ذ¸ذ¼ ذ² ذ½ذ°ر‡ذ°ذ»ذ¾
          preview.scrollTo({ left: 0, behavior: "smooth" });

          block.scrollIntoView({
            behavior: "smooth",
            inline: "center",
            block: "nearest",
          });
        };

        block.addEventListener("mouseenter", onEnter);
        block.addEventListener("mouseleave", onLeave);
        block.addEventListener("click", onClick);

        cleanups.push(() => {
          if (enterTimer) clearTimeout(enterTimer);
          block.__enterTimer = null;
          block.removeEventListener("mouseenter", onEnter);
          block.removeEventListener("mouseleave", onLeave);
          block.removeEventListener("click", onClick);
        });
      });

      cleanups.push(() => {
        if (pool && pool.parentNode) pool.parentNode.removeChild(pool);
      });

      return () => cleanups.forEach((fn) => fn());
    }, scopeRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="awards">
      <div className="container">
        <div className="awards__title">
          <h2 className="animation-title">{highlights.title}</h2>
          <div className="awards__title-span">
            <span>{highlights.index}</span>
          </div>
        </div>

        <div className="awards__text">
          <p>
            {highlights.intro.first[0]} <br />
            {highlights.intro.first[1]}{" "}
            <span>{highlights.intro.first[2]}</span>
          </p>
          <p>
            <span>{highlights.intro.second[0]}</span> <br />
            {highlights.intro.second[1]}
          </p>
        </div>

        <div ref={scopeRef} className="awards-wrap">
          <div className="awards-preview" aria-hidden="true">
            <div className="awards-preview__wrap" />
          </div>

          <div className="awards__blocks">
            {highlights.items.map((item) => (
              <div className="awards-block link-line" key={item.title}>
                <div className="awards-block__title">
                  <img src={item.icon} alt="" />
                  <h3>
                    {item.title}
                    <span>{item.tag}</span>
                  </h3>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 21 21"
                    fill="none"
                  >
                    <path
                      d="M1.81213 19.1203L19.4395 1.43779M5.76584 1.24781L19.6484 1.2279L19.6922 15.1104"
                      stroke="#101010"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="awards-block__img">
                  <div className="awards-block__img-wrap">
                    {item.images.map((image, imageIndex) => (
                      <div className="awards-block__img-picture" key={imageIndex}>
                        <img src={image} alt={`${item.title} ${imageIndex + 1}`} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="awards-article">
          {highlights.article.label}{" "}
          <a
            href={highlights.article.href}
            target="_blank"
            className="link-line"
            rel="noreferrer"
          >
            {highlights.article.linkText}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Awards;
