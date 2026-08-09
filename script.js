gsap.registerPlugin(ScrollTrigger);

// 1. Lenis Smooth Scroll
const lenis = new Lenis({ lerp: 0.07 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

// 2. Hero Reveal Timeline
const heroTL = gsap.timeline();
heroTL.from(".split", {
    y: 120,
    duration: 1.5,
    ease: "power4.out",
    stagger: 0.2
}).to(".fade-in", {
    opacity: 1,
    y: -10,
    duration: 1
}, "-=1");

// 3. Stats Counter Animation (Triggers when scrolled into view)
gsap.utils.toArray(".counter").forEach(counter => {
    const target = +counter.getAttribute('data-target');
    gsap.to(counter, {
        scrollTrigger: {
            trigger: counter,
            start: "top 85%",
        },
        innerText: target,
        duration: 2,
        snap: { innerText: 1 },
        ease: "power1.inOut"
    });
});

// 4. Pinning Section Text Effect
gsap.to(".pin-text", {
    scrollTrigger: {
        trigger: ".pin-section",
        start: "top top",
        end: "+=150%",
        pin: true,
        scrub: 1
    },
    scale: 0.8,
    opacity: 1,
    filter: "blur(0px)",
    color: "#00ffcc"
});

// 5. Grid Items Reveal
gsap.from(".grid-item", {
    scrollTrigger: {
        trigger: ".feature-grid",
        start: "top 70%",
    },
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 1,
    ease: "power3.out"
});