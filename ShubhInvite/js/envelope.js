// ==========================================
// SHUBHINVITE - ENVELOPE OPENING ANIMATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const seal = document.getElementById("openSeal");
    const envelope = document.getElementById("envelopeWrapper");
    const base = document.getElementById("envelopeBase");
    const leftFlap = document.getElementById("leftFlap");
    const rightFlap = document.getElementById("rightFlap");
    const liner = document.getElementById("innerLiner");
    const instruction = document.getElementById("openingInstruction");
    const insideMessage = document.getElementById("insideMessage");


    // ==========================================
    // CHECK REQUIRED ELEMENTS
    // ==========================================

    if (!window.gsap) {
        console.error("GSAP was not loaded.");
        return;
    }

    if (
        !seal || !envelope || !base ||
        !leftFlap || !rightFlap ||
        !liner || !instruction || !insideMessage
    ) {
        console.error("Some envelope HTML elements are missing.");
        return;
    }


    let isOpened = false;


    // ==========================================
    // INITIAL SETTINGS
    // ==========================================

    gsap.set(envelope, {
        autoAlpha: 0,
        y: 28,
        scale: 0.97
    });

    gsap.set(liner, {
        autoAlpha: 0
    });

    gsap.set([leftFlap, rightFlap], {
        autoAlpha: 0,
        rotationY: 0,
        transformPerspective: 1400,
        force3D: true
    });

    gsap.set(insideMessage, {
        autoAlpha: 0,
        y: 25
    });


    // ==========================================
    // ENVELOPE APPEARANCE
    // ==========================================

    gsap.to(envelope, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 1.8,
        ease: "power2.out"
    });


    // ==========================================
    // SEAL HOVER EFFECT
    // ==========================================

    const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (canHover) {

        seal.addEventListener("mouseenter", () => {

            if (isOpened) return;

            gsap.to(seal, {
                scale: 1.035,
                duration: 0.5,
                ease: "power2.out"
            });

        });

        seal.addEventListener("mouseleave", () => {

            if (isOpened) return;

            gsap.to(seal, {
                scale: 1,
                duration: 0.5,
                ease: "power2.out"
            });

        });

    }


    // ==========================================
    // SEAL CLICK EVENT
    // ==========================================

    seal.addEventListener("click", openEnvelope);


    // ==========================================
    // OPEN ENVELOPE FUNCTION
    // ==========================================

    function openEnvelope() {

        if (isOpened) return;

        isOpened = true;

        envelope.classList.add("opened");

        seal.disabled = true;


        // ======================================
        // STEP 1: START PETALS IMMEDIATELY
        // ======================================

        window.dispatchEvent(
            new Event("shubhInvite:flapsOpening")
        );


        // ======================================
        // CREATE ANIMATION TIMELINE
        // ======================================

        const timeline = gsap.timeline();


        // ======================================
        // STEP 2: HIDE OPENING INSTRUCTION
        // ======================================

        timeline.to(instruction, {
            autoAlpha: 0,
            y: 8,
            duration: 0.7,
            ease: "power1.inOut"
        });


        // ======================================
        // STEP 3: GOLDEN SEAL DISAPPEARS
        // ======================================

        timeline.to(seal, {
            scale: 0.82,
            rotation: 10,
            y: -10,
            autoAlpha: 0,
            duration: 1.2,
            ease: "power2.inOut"
        }, "+=0.1");


        // ======================================
        // STEP 4: PREPARE ENVELOPE FLAPS
        // ======================================

        timeline.set([leftFlap, rightFlap], {
            autoAlpha: 1,
            rotationY: 0
        });


        // ======================================
        // STEP 5: HIDE CLOSED ENVELOPE
        // ======================================

        timeline.to(base, {
            autoAlpha: 0,
            duration: 0.65,
            ease: "power1.inOut"
        });


        // ======================================
        // STEP 6: REVEAL FLORAL INTERIOR
        // ======================================

        timeline.to(liner, {
            autoAlpha: 1,
            duration: 1.8,
            ease: "power2.inOut"
        }, "<");


        // ======================================
        // STEP 7: OPEN BOTH FLAPS TOGETHER
        // ======================================

        timeline.to(leftFlap, {
            rotationY: -115,
            duration: 1,
            ease: "power2.inOut",
            transformOrigin: "left center"
        }, "+=0.25");

        timeline.to(rightFlap, {
            rotationY: 115,
            duration: 1,
            ease: "power2.inOut",
            transformOrigin: "right center"
        }, "<");


        // ======================================
        // STEP 8: SHOW INVITATION MESSAGE
        // AFTER BOTH FLAPS OPEN
        // ======================================

        timeline.to(insideMessage, {
            autoAlpha: 1,
            y: 0,
            duration: 1.5,
            ease: "power2.out"
        });


        // ======================================
        // STEP 9: SHOW FLOWERS AFTER MESSAGE
        // ======================================

        timeline.call(() => {

            window.dispatchEvent(
                new Event("shubhInvite:envelopeOpened")
            );

        });

    }

});