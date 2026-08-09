// Lenis Smooth Scroll
const lenis = new Lenis();
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

// Register GSAP Plugin
gsap.registerPlugin(ScrollTrigger);

// Hero Animation
gsap.from(".split", {
    y: 100, opacity: 0, duration: 1.5, ease: "power4.out"
});

// Pinning Section Animation
gsap.to(".pin-text", {
    scrollTrigger: {
        trigger: ".pin-section",
        start: "top top",
        end: "+=200%",
        pin: true,
        scrub: 1
    },
    scale: 1.5,
    filter: "blur(10px)",
    opacity: 0
});

// Reveal Text Animation
gsap.utils.toArray(".reveal").forEach(text => {
    gsap.from(text, {
        scrollTrigger: {
            trigger: text,
            start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.3
    });
});