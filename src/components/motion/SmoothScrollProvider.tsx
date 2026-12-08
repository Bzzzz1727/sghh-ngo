"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface SmoothScrollContextValue {
  isScrolled: boolean;
  scrollDirection: "up" | "down";
  scrollLocked: boolean;
  setScrollLocked: (locked: boolean) => void;
  scrollToTop: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  isScrolled: false,
  scrollDirection: "up",
  scrollLocked: false,
  setScrollLocked: () => {},
  scrollToTop: () => {},
});

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("up");
  const [scrollLocked, setScrollLockedState] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setIsScrolled(false);
    setScrollDirection("up");
  }

  const setScrollLocked = useCallback((locked: boolean) => {
    setScrollLockedState(locked);
    if (lenisRef.current) {
      if (locked) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const updateNavState = (currentY: number) => {
      const scrolled = currentY > 36;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));

      if (Math.abs(currentY - lastScrollY.current) > 8) {
        const dir = currentY > lastScrollY.current && currentY > 140 ? "down" : "up";
        setScrollDirection((prev) => (prev !== dir ? dir : prev));
        lastScrollY.current = currentY;
      }

      if (progressBarRef.current) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(1, Math.max(0, currentY / docHeight)) : 0;
        progressBarRef.current.style.transform = `scaleX(${pct})`;
      }
    };

    if (reducedMotion) {
      const onNativeScroll = () => updateNavState(window.scrollY);
      window.addEventListener("scroll", onNativeScroll, { passive: true });
      return () => window.removeEventListener("scroll", onNativeScroll);
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

    const onLenisScroll = () => {
      ScrollTrigger.update();
      updateNavState(lenis.scroll);
    };
    lenis.on("scroll", onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      gsap.ticker.remove(tick);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset scroll to top & recalculate triggers on route transitions
  useEffect(() => {
    lastScrollY.current = 0;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <SmoothScrollContext.Provider
      value={{
        isScrolled,
        scrollDirection,
        scrollLocked,
        setScrollLocked,
        scrollToTop,
      }}
    >
      {/* Subtle Documentary Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[#B96F35] transition-transform duration-75 will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
