window.addEventListener("load", () => {
  const stage = document.querySelector("#motionStage");
  if (!stage || !window.gsap || !window.ScrollTrigger) {
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const meter = document.querySelector(".scroll-meter span");
  const mascotButtons = gsap.utils.toArray(".mascot");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  gsap.registerPlugin(ScrollTrigger);

  const colorMap = {
    a: "#d93232",
    sun: "#f7b731",
    tassel: "#1378bf",
    hand: "#ef5da8",
    palm: "#1d9b6c",
    megaphone: "#d93232",
    spark: "#f7b731",
  };

  gsap.set(mascotButtons, { autoAlpha: 0, scale: 0.82, y: 24 });

  gsap.timeline({ defaults: { ease: "power3.out" } }).to(
    mascotButtons,
    {
      autoAlpha: 1,
      scale: 1,
      y: 0,
      duration: 0.9,
      stagger: 0.07,
      ease: "back.out(1.65)",
    },
    0,
  );

  if (!prefersReducedMotion) {
    runIdleLoops();
    buildScrollTimelines();
  }

  mascotButtons.forEach((button) => {
    const type = button.dataset.mascot;
    const img = button.querySelector("img");

    button.addEventListener("pointerenter", () => hoverMascot(type, img));
    button.addEventListener("pointerleave", () => resetMascot(img));
    button.addEventListener("click", () => clickMascot(type, button, img));
  });

  function runIdleLoops() {
    const loopSettings = {
      a: { y: -10, rotate: 2, duration: 2.3 },
      sun: { y: -16, rotate: 360, duration: 11, ease: "none" },
      tassel: { y: -8, rotate: -7, duration: 1.8 },
      hand: { y: -12, rotate: 6, duration: 1.45 },
      palm: { y: -9, rotate: 5, duration: 2.4 },
      megaphone: { y: -11, rotate: -4, duration: 1.7 },
      spark: { y: -18, rotate: 10, scale: 1.06, duration: 1.1 },
    };

    mascotButtons.forEach((button) => {
      const shell = button.querySelector(".mascot-shell");
      const settings = loopSettings[button.dataset.mascot];
      gsap.to(shell, {
        y: settings.y,
        rotation: settings.rotate,
        scale: settings.scale || 1,
        duration: settings.duration,
        ease: settings.ease || "sine.inOut",
        repeat: -1,
        yoyo: settings.ease !== "none",
      });
    });

    gsap.to(".orbit-one", { rotation: 360, duration: 58, repeat: -1, ease: "none" });
    gsap.to(".orbit-two", { rotation: -360, duration: 42, repeat: -1, ease: "none" });
    gsap.to(".orbit-three", { scale: 1.12, duration: 2.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
  }

  function buildScrollTimelines() {
    const stageTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".stage-section",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        onUpdate: (self) => gsap.to(meter, { scaleX: self.progress, duration: 0.12, overwrite: true }),
      },
    });

    stageTimeline
      .to(".orbit-one", { scale: 0.72, borderColor: "rgba(217, 50, 50, 0.35)", duration: 1 }, 0)
      .to(".orbit-two", { scale: 1.34, borderColor: "rgba(19, 120, 191, 0.35)", duration: 1 }, 0)
      .to(".mascot-a", { x: "1vw", y: "-3vh", scale: 1.22, rotation: 0, duration: 1 }, 0)
      .to(".mascot-sun", { x: "-22vw", y: "18vh", rotation: 170, duration: 1 }, 0)
      .to(".mascot-spark", { x: "26vw", y: "14vh", rotation: -95, duration: 1 }, 0)
      .to(".mascot-tassel", { x: "25vw", y: "-18vh", rotation: 17, duration: 1 }, 0)
      .to(".mascot-hand", { x: "-33vw", y: "-9vh", rotation: -16, duration: 1 }, 0)
      .to(".mascot-palm", { x: "47vw", y: "-16vh", rotation: -10, duration: 1 }, 0)
      .to(".mascot-megaphone", { x: "-42vw", y: "-34vh", rotation: 10, duration: 1 }, 0)
      .to(".mascot-a", { x: "-34vw", y: "14vh", scale: 0.92, rotation: -18, duration: 1 }, 1)
      .to(".mascot-sun", { x: "7vw", y: "35vh", scale: 1.08, rotation: 380, duration: 1 }, 1)
      .to(".mascot-spark", { x: "-22vw", y: "28vh", scale: 1.26, rotation: 180, duration: 1 }, 1)
      .to(".mascot-tassel", { x: "47vw", y: "9vh", rotation: -12, duration: 1 }, 1)
      .to(".mascot-hand", { x: "-11vw", y: "-25vh", rotation: 18, duration: 1 }, 1)
      .to(".mascot-palm", { x: "15vw", y: "-37vh", scale: 0.84, rotation: 13, duration: 1 }, 1)
      .to(".mascot-megaphone", { x: "-8vw", y: "5vh", scale: 1.24, rotation: -9, duration: 1 }, 1)
      .to(".mascot-a", { x: "18vw", y: "-21vh", scale: 1.12, rotation: 8, duration: 1 }, 2)
      .to(".mascot-sun", { x: "-36vw", y: "-5vh", scale: 0.9, rotation: 720, duration: 1 }, 2)
      .to(".mascot-spark", { x: "1vw", y: "-23vh", scale: 1.04, rotation: 310, duration: 1 }, 2)
      .to(".mascot-tassel", { x: "-6vw", y: "25vh", scale: 1.18, rotation: 21, duration: 1 }, 2)
      .to(".mascot-hand", { x: "9vw", y: "22vh", scale: 1.18, rotation: -12, duration: 1 }, 2)
      .to(".mascot-palm", { x: "-22vw", y: "-4vh", scale: 1.08, rotation: -5, duration: 1 }, 2)
      .to(".mascot-megaphone", { x: "23vw", y: "-16vh", rotation: 14, duration: 1 }, 2)
      .to(".mascot-a", { x: "0vw", y: "0vh", scale: 1.34, rotation: 0, duration: 1 }, 3)
      .to(".mascot-sun", { x: "-21vw", y: "-11vh", scale: 0.76, rotation: 940, duration: 1 }, 3)
      .to(".mascot-spark", { x: "18vw", y: "-12vh", scale: 0.88, rotation: -230, duration: 1 }, 3)
      .to(".mascot-tassel", { x: "-21vw", y: "14vh", scale: 0.8, rotation: -14, duration: 1 }, 3)
      .to(".mascot-hand", { x: "21vw", y: "10vh", scale: 0.82, rotation: 13, duration: 1 }, 3)
      .to(".mascot-palm", { x: "-33vw", y: "30vh", scale: 0.9, rotation: 10, duration: 1 }, 3)
      .to(".mascot-megaphone", { x: "32vw", y: "29vh", scale: 0.92, rotation: -12, duration: 1 }, 3);

    gsap.to(".parade-track-one", {
      xPercent: -36,
      ease: "none",
      scrollTrigger: {
        trigger: ".parade-section",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    gsap.fromTo(
      ".parade-track-two",
      { xPercent: -34 },
      {
        xPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".parade-section",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );

    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".finale-section",
          start: "top 72%",
          end: "bottom bottom",
          scrub: 1,
        },
      })
      .from(".finale-image", {
        x: () => gsap.utils.random(-260, 260),
        y: () => gsap.utils.random(-210, 210),
        rotation: () => gsap.utils.random(-120, 120),
        scale: 0.45,
        autoAlpha: 0,
        stagger: 0.05,
        duration: 1,
        ease: "power2.out",
      })
      .to(".finale-orbit", { rotation: 70, duration: 1 }, 0)
      .to(".finale-sun", { rotation: 520, duration: 1 }, 0)
      .to(".finale-spark", { rotation: -420, scale: 1.18, duration: 1 }, 0);
  }

  function hoverMascot(type, img) {
    const moves = {
      a: { y: -13, scale: 1.13, rotation: 4 },
      sun: { scale: 1.2, rotation: 38 },
      tassel: { x: 4, rotation: -13, scale: 1.08 },
      hand: { y: -8, rotation: 16, scale: 1.09 },
      palm: { x: -6, rotation: 10, scale: 1.08 },
      megaphone: { x: 10, rotation: -8, scale: 1.1 },
      spark: { y: -10, rotation: -14, scale: 1.22 },
    };

    gsap.to(img, {
      ...moves[type],
      duration: 0.32,
      ease: "back.out(2)",
      overwrite: true,
    });
  }

  function resetMascot(img) {
    gsap.to(img, {
      x: 0,
      y: 0,
      scale: 1,
      rotation: 0,
      duration: 0.55,
      ease: "elastic.out(1, 0.55)",
      overwrite: true,
    });
  }

  function clickMascot(type, button, img) {
    const clickTimelines = {
      a: () =>
        gsap
          .timeline()
          .to(img, { y: -36, scale: 1.2, duration: 0.22, ease: "power3.out" })
          .to(img, { y: 0, scale: 1, duration: 0.72, ease: "bounce.out" }),
      sun: () =>
        gsap
          .timeline()
          .to(img, { rotation: "+=210", scale: 1.28, duration: 0.36, ease: "power2.out" })
          .to(img, { scale: 1, duration: 0.52, ease: "elastic.out(1, 0.45)" }),
      tassel: () =>
        gsap
          .timeline()
          .to(img, { rotation: 24, duration: 0.18, ease: "power2.out" })
          .to(img, { rotation: -22, duration: 0.2, ease: "power1.inOut" })
          .to(img, { rotation: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" }),
      hand: () =>
        gsap
          .timeline()
          .to(img, { rotation: -18, x: -7, duration: 0.14 })
          .to(img, { rotation: 18, x: 7, duration: 0.14, repeat: 3, yoyo: true })
          .to(img, { rotation: 0, x: 0, duration: 0.35, ease: "power2.out" }),
      palm: () =>
        gsap
          .timeline()
          .to(img, { rotation: 18, x: 10, duration: 0.22, ease: "sine.out" })
          .to(img, { rotation: -13, x: -8, duration: 0.28, ease: "sine.inOut" })
          .to(img, { rotation: 0, x: 0, duration: 0.55, ease: "elastic.out(1, 0.45)" }),
      megaphone: () =>
        gsap
          .timeline()
          .to(img, { x: 12, rotation: -10, scale: 1.1, duration: 0.12 })
          .to(img, { x: -10, rotation: 8, duration: 0.1, repeat: 4, yoyo: true })
          .to(img, { x: 0, rotation: 0, scale: 1, duration: 0.35, ease: "power2.out" }),
      spark: () =>
        gsap
          .timeline()
          .to(img, { scale: 1.35, rotation: 55, duration: 0.2, ease: "power3.out" })
          .to(img, { scale: 1, rotation: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" }),
    };

    clickTimelines[type]();

    if (type === "megaphone") {
      soundWave(button);
    } else {
      burst(button, colorMap[type], type === "spark" ? 18 : 12);
    }
  }

  function burst(button, color, count) {
    const origin = getButtonCenter(button);
    const dots = [];

    for (let index = 0; index < count; index += 1) {
      const dot = document.createElement("span");
      dot.className = "burst-dot";
      dot.style.setProperty("--dot-color", color);
      dot.style.left = `${origin.x}px`;
      dot.style.top = `${origin.y}px`;
      stage.appendChild(dot);
      dots.push(dot);
    }

    gsap.to(dots, {
      x: () => gsap.utils.random(-130, 130),
      y: () => gsap.utils.random(-125, 125),
      scale: () => gsap.utils.random(0.2, 1.25),
      opacity: 0,
      duration: 0.78,
      stagger: 0.012,
      ease: "power3.out",
      onComplete: () => dots.forEach((dot) => dot.remove()),
    });
  }

  function soundWave(button) {
    const origin = getButtonCenter(button);
    const waves = [];

    for (let index = 0; index < 4; index += 1) {
      const wave = document.createElement("span");
      wave.className = "sound-wave";
      wave.style.left = `${origin.x}px`;
      wave.style.top = `${origin.y}px`;
      stage.appendChild(wave);
      waves.push(wave);
    }

    gsap.fromTo(
      waves,
      { xPercent: -50, yPercent: -50, scale: 0.35, opacity: 0.7 },
      {
        x: () => gsap.utils.random(70, 145),
        y: () => gsap.utils.random(-42, 42),
        scale: 4,
        opacity: 0,
        duration: 0.9,
        stagger: 0.08,
        ease: "power2.out",
        onComplete: () => waves.forEach((wave) => wave.remove()),
      },
    );
  }

  function getButtonCenter(button) {
    const stageRect = stage.getBoundingClientRect();
    const rect = button.getBoundingClientRect();

    return {
      x: rect.left + rect.width / 2 - stageRect.left,
      y: rect.top + rect.height / 2 - stageRect.top,
    };
  }
});
