"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

type FadeProps = {
  variant: "fade" | "fade-left" | "fade-right";
  delay?: number;
  inView?: boolean;
  className?: string;
  children: ReactNode;
};

const Fade = ({ variant, delay = 0, inView = false, className, children }: FadeProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let tween: gsap.core.Tween | undefined;

    const hidden =
      variant === "fade"
        ? { autoAlpha: 0, y: 28 }
        : { autoAlpha: 0, x: variant === "fade-right" ? -56 : 56 };

    const play = () => {
      tween = gsap.fromTo(node, hidden, {
        autoAlpha: 1,
        x: 0,
        y: 0,
        duration: 0.8,
        delay,
        ease: "power2.out",
        onComplete: () => gsap.set(node, { clearProps: "transform" }),
      });
    };

    if (!inView) {
      play();
      return () => {
        tween?.kill();
        gsap.set(node, { clearProps: "opacity,visibility,transform" });
      };
    }

    gsap.set(node, hidden);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        play();
        observer.disconnect();
      },
      { threshold: 0.2 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      tween?.kill();
      gsap.set(node, { clearProps: "opacity,visibility,transform" });
    };
  }, [variant, delay, inView]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

export default Fade;
