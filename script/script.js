// main.js

window.addEventListener("DOMContentLoaded", () => {
  gsap.from(".navbar", { y: -100, duration: 1, ease: "bounce" });
  gsap.from(".hero-section h1", { opacity: 0, y: 50, duration: 1, delay: 0.5 });
  gsap.from(".hero-section p", { opacity: 0, y: 50, duration: 1, delay: 0.7 });
  gsap.from(".hero-section a", { opacity: 0, y: 50, duration: 1, delay: 0.9 });

  gsap.utils.toArray("section").forEach((section) => {
    gsap.from(section, {
      scrollTrigger: {
        trigger: section,
        start: "top 80%",
      },
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power2.out",
    });
  });
});
