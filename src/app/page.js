"use client";
import { useEffect } from "react";
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import Lenis from "lenis";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useScrollContext } from "./context/ScrollContext";
import Portfolio from "./Pages/Portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const { setNavbarScrolled,setActiveSectionId } = useScrollContext();
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smooth: true });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on("scroll", ScrollTrigger.update);
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value) {
        return arguments.length ? lenis.scrollTo(value) : lenis.scroll;
      },
      getBoundingClientRect() {
        return {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: window.innerHeight,
        };
      },
    });

    ScrollTrigger.create({
      trigger: "#home-page",
      start: "bottom-top",
      onLeave: () => setNavbarScrolled(true),
      onEnterBack: () => setNavbarScrolled(false),
    });
    ScrollTrigger.create({
      trigger: "#home-page",
      start: "top top",
      end: "bottom center",
      onToggle: (self) => {
        if (self.isActive) {
          setActiveSectionId("home-page");
        }
      }, // User scrolled to the very top
    });
    ScrollTrigger.create({
      trigger: "#about", // Target the root element of AboutPage
      start: "top top", // Trigger when the top of AboutPage hits the center of the viewport
      end: "bottom center", // Ends when the bottom of AboutPage hits the center
      onToggle: (self) => {
        if (self.isActive) {
          setActiveSectionId("about");
        }
      },
    });
    ScrollTrigger.create({
      trigger: "#portfolio",
      start: "top center",
      end: "bottom center",
      onToggle: (self) => {
        if (self.isActive) {
          setActiveSectionId("portfolio");
        }
      },
    });

    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [setNavbarScrolled]);
  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      <HomePage id="home-page" />
      <AboutPage id="about" />
      <Portfolio id="portfolio" />
      {/* <AboutDemo /> */}
    </div>
  );
}
