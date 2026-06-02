import { useEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ScrollFloat = ({
  children,
  scrollContainerRef,
  containerClassName = "",
  textClassName = "",
  animationDuration = 1,
  ease = "back.inOut(2)",
  scrollStart = "center bottom+=50%",
  scrollEnd = "bottom bottom-=40%",
  stagger = 0.03
}) => {

  const containerRef = useRef(null);

  const splitText = useMemo(() => {

    const text =
      typeof children === "string"
        ? children
        : "";

    return text.split("").map((char, index) => (

      <span
        className="inline-block word"
        key={index}
      >
        {char === " " ? "\u00A0" : char}
      </span>

    ));

  }, [children]);

  useEffect(() => {
    const el = containerRef.current;

    if (!el) return;

    const scroller = scrollContainerRef && scrollContainerRef.current ? scrollContainerRef.current : window;

    const ctx = gsap.context(() => {
      const charElements = el.querySelectorAll('.inline-block');
      if (!charElements || charElements.length === 0) return;

      // initial state for smooth rendering
      gsap.set(charElements, {
        willChange: 'opacity, transform',
        opacity: 0,
        y: 40,
        scaleY: 1.08,
        transformOrigin: '50% 0%'
      });

      const tl = gsap.timeline({
        defaults: { duration: animationDuration, ease },
        scrollTrigger: {
          trigger: el,
          scroller,
          start: scrollStart,
          end: scrollEnd,
          scrub: true,
          invalidateOnRefresh: true
        }
      });

      tl.to(charElements, {
        opacity: 1,
        y: 0,
        scaleY: 1,
        stagger,
        force3D: true,
        overwrite: 'auto'
      }, 0);

    }, el);

    return () => ctx.revert();

  }, [
    scrollContainerRef,
    animationDuration,
    ease,
    scrollStart,
    scrollEnd,
    stagger
  ]);

  return (

    <h2
      ref={containerRef}
      className={`my-5 overflow-hidden ${containerClassName}`}
    >

      <span
        className={`inline-block text-[clamp(1.6rem,4vw,3rem)] leading-[1.5] ${textClassName}`}
      >
        {splitText}
      </span>

    </h2>

  );
};

export default ScrollFloat;