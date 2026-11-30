
"use client";

import { useEffect } from "react";

export default function PortfolioScripts() {
  useEffect(() => {
    let lenis = null;
    let rafId = null;
    let testimonialInterval = null;
    let scrubFrame = null;

    const abortController = new AbortController();
    const { signal } = abortController;

    // Smooth scroll
    const Lenis = window.Lenis;

    if (
      Lenis &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
      });

      const raf = (time) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };

      rafId = requestAnimationFrame(raf);
    }

    // Smooth anchor scrolling
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener(
        "click",
        (event) => {
          const id = anchor.getAttribute("href");

          if (!id || id.length < 2) return;

          const element = document.querySelector(id);

          if (!element) return;

          event.preventDefault();
          document.body.classList.remove("nav-open");

          if (lenis) {
            lenis.scrollTo(element, { offset: -80 });
          } else {
            element.scrollIntoView({ behavior: "smooth" });
          }
        },
        { signal }
      );
    });

    // Mobile menu
    const menuBtn = document.getElementById("menuBtn");

    menuBtn?.addEventListener(
      "click",
      () => {
        document.body.classList.toggle("nav-open");
      },
      { signal }
    );

    // Intro animation
    const introFrame = requestAnimationFrame(() => {
      document.body.classList.add("loaded");
    });

    // Testimonials
    const cards = [...document.querySelectorAll(".testi-card")];
    const count = document.getElementById("tCount");
    const nextBtn = document.getElementById("nextT");
    const prevBtn = document.getElementById("prevT");

    let testimonialIndex = 0;

    const showTestimonial = (index) => {
      if (!cards.length) return;

      testimonialIndex =
        (index + cards.length) % cards.length;

      cards.forEach((card, i) => {
        card.classList.toggle("active", i === testimonialIndex);
      });

      if (count) {
        count.textContent =
          `0${testimonialIndex + 1} / 0${cards.length}`;
      }
    };

    nextBtn?.addEventListener(
      "click",
      () => showTestimonial(testimonialIndex + 1),
      { signal }
    );

    prevBtn?.addEventListener(
      "click",
      () => showTestimonial(testimonialIndex - 1),
      { signal }
    );

    if (cards.length > 1) {
      showTestimonial(0);

      testimonialInterval = window.setInterval(() => {
        showTestimonial(testimonialIndex + 1);
      }, 6500);
    }

    // Scroll effects
    const progress = document.getElementById("ttProg");
    const header = document.querySelector(".header");
    const toTop = document.getElementById("toTop");
    const photo = document.querySelector(".hero-photo");



  

    // General scroll effects
    const onScroll = () => {
      const y = window.scrollY;

      const max =
        document.documentElement.scrollHeight - window.innerHeight;

      // Scroll progress circle
      if (progress && max > 0) {
        progress.style.strokeDashoffset =
          164 - 164 * (y / max);
      }

      // Header scroll effect
      header?.classList.toggle("scrolled", y > 40);

      // Back to top visibility
      toTop?.classList.toggle("show", y > 500);
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
      signal,
    });

    onScroll();



    // Back to top
    toTop?.addEventListener(
      "click",
      (event) => {
        event.preventDefault();

        if (lenis) {
          lenis.scrollTo(0);
        } else {
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });
        }
      },
      { signal }
    );

    // 3D tilt
    const hero = document.querySelector(".hero");

    if (
      hero &&
      photo &&
      window.matchMedia("(pointer: fine)").matches
    ) {
      hero.addEventListener(
        "mousemove",
        (event) => {
          const rect = photo.getBoundingClientRect();

          if (!rect.width || !rect.height) return;

          const x =
            (event.clientX - rect.left) / rect.width - 0.5;

          const y =
            (event.clientY - rect.top) / rect.height - 0.5;

          photo.style.setProperty(
            "--rx",
            `${(-y * 8).toFixed(2)}deg`
          );

          photo.style.setProperty(
            "--ry",
            `${(x * 10).toFixed(2)}deg`
          );
        },
        { signal }
      );

      hero.addEventListener(
        "mouseleave",
        () => {
          photo.style.setProperty("--rx", "0deg");
          photo.style.setProperty("--ry", "0deg");
        },
        { signal }
      );
    }

    // Contact form


    // Cleanup
    return () => {
      abortController.abort();

      cancelAnimationFrame(introFrame);

      if (scrubFrame !== null) {
        cancelAnimationFrame(scrubFrame);
      }

      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }

      if (testimonialInterval !== null) {
        clearInterval(testimonialInterval);
      }

      lenis?.destroy();

      document.body.classList.remove("loaded");
    };
  }, []);

  return null;
}
