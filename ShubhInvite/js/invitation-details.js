
/* =====================================================
   SHUBHINVITE - INVITATION DETAILS ANIMATION
   MANSI & TUSHAR
   OPTIMIZED SEQUENTIAL REVEAL
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // =================================================
    // 1. GET INVITATION ELEMENTS
    // =================================================

    const invitationSection = document.getElementById(
        "invitationDetailsSection"
    );

    const invitationCard = document.getElementById(
        "invitationCard"
    );

    if (!invitationSection || !invitationCard) {

        console.error(
            "ShubhInvite: Invitation section or card not found."
        );

        return;
    }


    // =================================================
    // 2. SELECT REVEAL ELEMENTS
    // =================================================

    const revealElements = Array.from(
        invitationCard.querySelectorAll(".invite-reveal-item")
    );

    if (revealElements.length === 0) {

        console.warn(
            "ShubhInvite: No invitation reveal elements found."
        );

        return;
    }


    // =================================================
    // 3. ANIMATION SETTINGS
    // =================================================

    const ANIMATION_DURATION = 1.2;

    const ANIMATION_STAGGER = 0.35;

    let animationStarted = false;


    // =================================================
    // 4. REDUCED MOTION SUPPORT
    // =================================================

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    function revealAllImmediately() {

        revealElements.forEach((element) => {

            element.classList.add("is-revealed");

            element.style.transitionDelay = "0s";

        });

        console.log(
            "ShubhInvite: Invitation displayed without animation."
        );

    }


    if (prefersReducedMotion) {

        revealAllImmediately();

        return;

    }


    // =================================================
    // 5. SEQUENTIAL REVEAL ANIMATION
    // =================================================

    function startInvitationAnimation() {

        if (animationStarted) return;

        animationStarted = true;

        console.log(
            "ShubhInvite: Starting sequential invitation reveal."
        );


        revealElements.forEach((element, index) => {

            const delay = index * ANIMATION_STAGGER;

            element.style.transitionDuration =
                `${ANIMATION_DURATION}s`;

            element.style.transitionDelay =
                `${delay}s`;

            element.classList.add("is-revealed");

            console.log(
                `Invitation element ${index + 1} revealed.`
            );

        });


        console.log(
            "ShubhInvite: Invitation reveal sequence started."
        );

    }


    // =================================================
    // 6. BROWSER SUPPORT CHECK
    // =================================================

    if (!("IntersectionObserver" in window)) {

        startInvitationAnimation();

        return;

    }


    // =================================================
    // 7. OBSERVE INVITATION SECTION
    // =================================================

    const invitationObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting && !animationStarted) {

                    startInvitationAnimation();

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            root: null,

            rootMargin: "0px 0px -8% 0px",

            threshold: 0
        }

    );


    // =================================================
    // 8. START OBSERVING
    // =================================================

    invitationObserver.observe(invitationSection);


    // =================================================
    // 9. INITIALIZATION
    // =================================================

    console.log(
        "ShubhInvite: Invitation animation initialized."
    );

    console.log(
        "Total elements in reveal sequence:",
        revealElements.length
    );

});
