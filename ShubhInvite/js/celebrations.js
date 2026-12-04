// ==========================================
// SHUBHINVITE - CELEBRATIONS ANIMATION
// TRANSFORM + OPACITY OPTIMIZATION
// MANSI & TUSHAR
// ==========================================

(function () {

    "use strict";

    // ==========================================
    // 1. GET ELEMENTS
    // ==========================================

    const section = document.getElementById("celebrationsSection");
    const card = document.getElementById("celebrationsCard");

    if (!section || !card) {

        console.warn("ShubhInvite: Celebrations section not found.");

        return;
    }

    const revealItems = Array.from(
        card.querySelectorAll(".celebration-reveal-item")
    );

    const hasGSAP = typeof window.gsap !== "undefined";

    const isMobile = window.matchMedia(
        "(max-width: 600px)"
    ).matches;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // ==========================================
    // 2. SHOW ALL ELEMENTS
    // ==========================================

    function showAllItems() {

        revealItems.forEach((item) => {

            gsap.set(item, {

                opacity: 1,

                visibility: "visible",

                y: 0,

                clearProps: "transform"

            });

        });

    }


    // ==========================================
    // 3. FALLBACK
    // ==========================================

    if (!hasGSAP || reducedMotion) {

        revealItems.forEach((item) => {

            item.style.opacity = "1";

            item.style.visibility = "visible";

            item.style.transform = "none";

        });

        return;
    }


    // ==========================================
    // 4. INITIAL STATE
    // ==========================================

    gsap.set(revealItems, {

        opacity: 0,

        visibility: "hidden",

        y: isMobile ? 8 : 18

    });


    // ==========================================
    // 5. ANIMATION SETTINGS
    // ==========================================

    let animationStarted = false;

    const revealDuration = isMobile ? 0.55 : 0.85;

    const revealEase = "power2.out";


    // ==========================================
    // 6. START CELEBRATIONS ANIMATION
    // ==========================================

    function startCelebrationAnimation() {

        if (animationStarted) return;

        animationStarted = true;

        const timeline = gsap.timeline({

            defaults: {
                ease: revealEase
            },

            onComplete: function () {

                showAllItems();

                console.log(
                    "ShubhInvite: Celebrations animation completed."
                );

            }

        });


        // ======================================
        // TOP FLOWERS
        // ======================================

        const topFlower = card.querySelector(
            ".celebration-top-flower"
        );

        if (topFlower) {

            timeline.to(topFlower, {

                opacity: 1,

                visibility: "visible",

                y: 0,

                duration: revealDuration

            });

        }


        // ======================================
        // CELEBRATIONS HEADING
        // ======================================

        const heading = card.querySelector(
            ".celebrations-heading"
        );

        if (heading) {

            timeline.to(heading, {

                opacity: 1,

                visibility: "visible",

                y: 0,

                duration: 0.65

            }, "-=0.15");

        }


        // ======================================
        // EVENT PANELS
        // ======================================

        const events = card.querySelectorAll(
            ".celebration-event"
        );

        const eventDividers = card.querySelectorAll(
            ".celebration-event-divider"
        );

        events.forEach((event, index) => {

            timeline.to(event, {

                opacity: 1,

                visibility: "visible",

                y: 0,

                duration: revealDuration

            }, index === 0 ? "-=0.1" : "+=0.08");


            // Event divider

            if (eventDividers[index]) {

                timeline.to(
                    eventDividers[index],
                    {

                        opacity: 1,

                        visibility: "visible",

                        y: 0,

                        duration: 0.4

                    },
                    "-=0.15"
                );

            }

        });


        // ======================================
        // BOTTOM ORNAMENT
        // ======================================

        const bottomOrnament = card.querySelector(
            ".celebration-bottom-ornament"
        );

        if (bottomOrnament) {

            timeline.to(bottomOrnament, {

                opacity: 1,

                visibility: "visible",

                y: 0,

                duration: 0.5

            }, "+=0.05");

        }


        // ======================================
        // BOTTOM FLOWERS
        // ======================================

        const bottomFlower = card.querySelector(
            ".celebration-bottom-flower"
        );

        if (bottomFlower) {

            timeline.to(bottomFlower, {

                opacity: 1,

                visibility: "visible",

                y: 0,

                duration: revealDuration

            }, "-=0.15");

        }


        // ======================================
        // FINAL SAFETY
        // ======================================

        timeline.call(() => {

            showAllItems();

        });

    }


    // ==========================================
    // 7. INTERSECTION OBSERVER
    // ==========================================

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            (entries) => {

                entries.forEach((entry) => {

                    if (
                        entry.isIntersecting &&
                        !animationStarted
                    ) {

                        startCelebrationAnimation();

                        observer.disconnect();

                    }

                });

            },

            {

                threshold: 0.08,

                rootMargin: "0px 0px -30px 0px"

            }

        );

        observer.observe(section);

    } else {

        startCelebrationAnimation();

    }


    // ==========================================
    // 8. IMAGE ERROR CHECK
    // ==========================================

    const images = card.querySelectorAll("img");

    images.forEach((img) => {

        img.addEventListener("error", function () {

            console.error(
                "Celebrations image could not be loaded:",
                this.src
            );

        });

    });


    // ==========================================
    // 9. INITIALIZATION
    // ==========================================

    console.log(
        "ShubhInvite: Celebrations animation initialized."
    );

})();