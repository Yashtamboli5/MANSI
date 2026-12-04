// ======================================================
// SHUBHINVITE - DATE REVEAL AND GLOBAL FLORAL ANIMATION
// MANSI & TUSHAR
// PERFORMANCE OPTIMIZED
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    // ==================================================
    // 1. ELEMENTS
    // ==================================================

    const body = document.body;

    const heartWrap = document.getElementById("scratchHeartWrap");

    const canvas = document.getElementById("scratchCanvas");

    const scratchHint = document.getElementById("scratchHint");

    const burstContainer = document.getElementById("heartFlowerBurst");

    const petalStage = document.getElementById("globalPetalStage");

    const dateFlower = document.querySelector(".medium-down-flower");

    if (!heartWrap || !canvas || !petalStage) {
        console.error("ShubhInvite: Date reveal elements are missing.");
        return;
    }

    const ctx = canvas.getContext("2d", {
        willReadFrequently: true
    });

    if (!ctx || !window.gsap) {
        console.error("ShubhInvite: Canvas or GSAP unavailable.");
        return;
    }

    // ==================================================
    // 2. CONFIGURATION
    // ==================================================

    const HEART_WIDTH = 300;
    const HEART_HEIGHT = 270;

    const SCRATCH_RADIUS = 19;

    const REVEAL_THRESHOLD = 0.58;

    const flowerRoot = "assets/images/flowers/";

    const isMobile = window.matchMedia(
        "(max-width: 600px)"
    ).matches;

    const isTablet = window.matchMedia(
        "(min-width: 601px) and (max-width: 1024px)"
    ).matches;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const PETAL_COUNT = reducedMotion
        ? 0
        : isMobile
            ? 8
            : isTablet
                ? 16
                : 24;

    // ==================================================
    // 3. DATE FLOWER ERROR CHECK
    // ==================================================

    if (dateFlower) {

        dateFlower.addEventListener("error", () => {

            console.error(
                "Date flower image could not load."
            );

        });

    }

    // ==================================================
    // 4. SCROLL CONTROL
    // ==================================================

    let envelopeOpened = false;

    if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
    }

    function lockScrolling() {

        envelopeOpened = false;

        body.classList.add("invitation-locked");

        body.classList.remove("invitation-unlocked");

        document.documentElement.style.overflow = "hidden";

        body.style.overflow = "hidden";

        window.scrollTo(0, 0);

    }

    function unlockScrolling() {

        if (envelopeOpened) return;

        envelopeOpened = true;

        body.classList.remove("invitation-locked");

        body.classList.add("invitation-unlocked");

        document.documentElement.style.overflow = "";

        body.style.overflow = "";

        setTimeout(() => {

            startGlobalPetals();

        }, 0);

        console.log(
            "Envelope opened. Page scrolling unlocked."
        );

    }

    lockScrolling();

    window.addEventListener(
        "shubhInvite:envelopeOpened",
        unlockScrolling
    );

    window.addEventListener("pageshow", () => {

        if (!envelopeOpened) {
            lockScrolling();
        }

    });

    // ==================================================
    // 5. GLOBAL PETAL ASSETS
    // ==================================================

    const petalImages = [

        "rose-petals.png",
        "rose-petals 01.png",
        "rose-petals 02.png",
        "rose-petals 03.png",
        "rose-petals 04.png",
        "rose-petals 05.png",

        "blossom-small.png",
        "blossom-small 01.png",
        "blossom-small 02.png",
        "Small blossoms 02.png",
        "Small blossoms 03.png",
        "Small blossoms 04.png",
        "Small blossoms 05.png"

    ];

    let petalsStarted = false;

    const activePetalTweens = [];

    // ==================================================
    // 6. HELPER
    // ==================================================

    function random(min, max) {

        return Math.random() * (max - min) + min;

    }

    // ==================================================
    // 7. CREATE GLOBAL PETAL
    // ==================================================

    function createGlobalPetal(index) {

        const petal = document.createElement("img");

        const filename = petalImages[
            index % petalImages.length
        ];

        petal.src =
            flowerRoot + encodeURIComponent(filename);

        petal.className = "global-falling-petal";

        petal.alt = "";

        petal.draggable = false;

        petal.decoding = "async";

        petal.style.width = random(13, 25) + "px";

        petal.style.left = random(0, 100) + "%";

        petalStage.appendChild(petal);

        petal.addEventListener("error", () => {

            console.error(
                "Missing flower image:",
                filename
            );

            petal.remove();

        });

        animateGlobalPetal(petal);

    }

    // ==================================================
    // 8. FALLING PETAL ANIMATION
    // ==================================================

    function animateGlobalPetal(petal) {

        if (!petal.isConnected) return;

        const tween = gsap.fromTo(

            petal,

            {
                y: -100,

                x: 0,

                rotation: random(0, 360),

                opacity: 0

            },

            {

                y: () => window.innerHeight + 100,

                x: () => random(-80, 80),

                rotation: () => random(180, 540),

                opacity: () => random(0.45, 0.8),

                duration: () => random(12, 19),

                ease: "none",

                repeat: -1,

                repeatRefresh: true

            }

        );

        activePetalTweens.push(tween);

        if (document.hidden) {
            tween.pause();
        }

    }

    // ==================================================
    // 9. START GLOBAL PETALS
    // ==================================================

    function startGlobalPetals() {

        if (petalsStarted || PETAL_COUNT === 0) {
            return;
        }

        petalsStarted = true;

        petalStage.classList.add("active");

        for (let i = 0; i < PETAL_COUNT; i++) {

            createGlobalPetal(i);

        }

        console.log(
            `${PETAL_COUNT} optimized falling petals started.`
        );

    }

    // ==================================================
    // 10. PAUSE PETALS WHEN TAB IS HIDDEN
    // ==================================================

    document.addEventListener(
        "visibilitychange",
        () => {

            activePetalTweens.forEach((tween) => {

                if (document.hidden) {

                    tween.pause();

                } else {

                    tween.resume();

                }

            });

        }
    );

    // ==================================================
    // 11. HEART CANVAS SIZE
    // ==================================================

    function resizeCanvas() {

        const rect = heartWrap.getBoundingClientRect();

        if (!rect.width || !rect.height) return;

        const dpr = Math.min(
            window.devicePixelRatio || 1,
            isMobile ? 1.5 : 2
        );

        canvas.width = Math.round(
            rect.width * dpr
        );

        canvas.height = Math.round(
            rect.height * dpr
        );

        canvas.style.width = rect.width + "px";

        canvas.style.height = rect.height + "px";

        ctx.setTransform(

            canvas.width / HEART_WIDTH,

            0,

            0,

            canvas.height / HEART_HEIGHT,

            0,

            0

        );

        buildHeartSamplePoints();

        drawScratchHeart();

    }

    // ==================================================
    // 12. HEART SHAPE
    // ==================================================

    function createHeartPath() {

        const path = new Path2D();

        path.moveTo(150, 240);

        path.bezierCurveTo(
            120, 215,
            30, 155,
            30, 90
        );

        path.bezierCurveTo(
            30, 25,
            100, 10,
            150, 65
        );

        path.bezierCurveTo(
            200, 10,
            270, 25,
            270, 90
        );

        path.bezierCurveTo(
            270, 155,
            180, 215,
            150, 240
        );

        path.closePath();

        return path;

    }

    // ==================================================
    // 13. DRAW SCRATCH HEART
    // ==================================================

    function drawScratchHeart() {

        ctx.globalCompositeOperation = "source-over";

        ctx.clearRect(
            0,
            0,
            HEART_WIDTH,
            HEART_HEIGHT
        );

        const heart = createHeartPath();

        const gradient = ctx.createLinearGradient(
            45, 10, 255, 250
        );

        gradient.addColorStop(0, "#f9c1c8");

        gradient.addColorStop(0.45, "#f39baa");

        gradient.addColorStop(1, "#dc7187");

        ctx.fillStyle = gradient;

        ctx.shadowColor = "rgba(183, 110, 105, 0.2)";

        ctx.shadowBlur = 12;

        ctx.shadowOffsetY = 6;

        ctx.fill(heart);

        ctx.shadowColor = "transparent";

        ctx.shadowBlur = 0;

        ctx.shadowOffsetY = 0;

        const gold = ctx.createLinearGradient(
            20, 20, 270, 230
        );

        gold.addColorStop(0, "#f6df9c");

        gold.addColorStop(0.5, "#bd8a42");

        gold.addColorStop(1, "#f5d78d");

        ctx.strokeStyle = gold;

        ctx.lineWidth = 4;

        ctx.stroke(heart);

        ctx.strokeStyle =
            "rgba(255, 240, 205, 0.65)";

        ctx.lineWidth = 1.2;

        ctx.stroke(heart);

        ctx.save();

        ctx.fillStyle = "#b98542";

        ctx.textAlign = "center";

        ctx.textBaseline = "middle";

        ctx.shadowColor =
            "rgba(255, 242, 207, 0.7)";

        ctx.shadowBlur = 4;

        ctx.font = "32px Playball, cursive";

        ctx.fillText(
            "Scratch Here",
            150,
            128
        );

        ctx.font = "15px serif";

        ctx.fillText("✦", 85, 127);

        ctx.fillText("✦", 215, 127);

        ctx.restore();

    }

    // ==================================================
    // 14. SCRATCH VARIABLES
    // ==================================================

    let isScratching = false;

    let scratchFinished = false;

    let scratchMoves = 0;

    let previousPoint = null;

    let progressCheckPending = false;

    // Cached logical heart points and their canvas pixel indexes.
    // Rebuilt only when the canvas is resized.
    let heartSamplePoints = [];

    // ==================================================
    // 15. GET POINTER POSITION
    // ==================================================

    function getCanvasPosition(event) {

        const rect = canvas.getBoundingClientRect();

        return {

            x: (
                (event.clientX - rect.left) /
                rect.width
            ) * HEART_WIDTH,

            y: (
                (event.clientY - rect.top) /
                rect.height
            ) * HEART_HEIGHT

        };

    }

    // ==================================================
    // 16. SCRATCH HEART
    // ==================================================

    function eraseHeart(event) {

        if (!isScratching || scratchFinished) {
            return;
        }

        const currentPoint = getCanvasPosition(event);

        const heartPath = createHeartPath();

        ctx.save();

        ctx.clip(heartPath);

        ctx.globalCompositeOperation = "destination-out";

        ctx.lineWidth = SCRATCH_RADIUS * 2;

        ctx.lineCap = "round";

        ctx.lineJoin = "round";

        ctx.beginPath();

        if (previousPoint) {

            ctx.moveTo(
                previousPoint.x,
                previousPoint.y
            );

        } else {

            ctx.moveTo(
                currentPoint.x,
                currentPoint.y
            );

        }

        ctx.lineTo(
            currentPoint.x,
            currentPoint.y
        );

        ctx.stroke();

        ctx.restore();

        previousPoint = currentPoint;

        scratchMoves++;

        if (scratchMoves % (isMobile ? 12 : 6) === 0) {

            scheduleProgressCheck();

        }

    }

    // ==================================================
    // 17. SCHEDULE SCRATCH PROGRESS CHECK
    // ==================================================

    function scheduleProgressCheck() {

        if (progressCheckPending || scratchFinished) {
            return;
        }

        progressCheckPending = true;

        requestAnimationFrame(() => {

            progressCheckPending = false;

            checkScratchProgress();

        });

    }

    // ==================================================
    // 18. CACHE HEART SAMPLE POINTS
    // ==================================================

    function buildHeartSamplePoints() {

        const heartPath = createHeartPath();

        const scaleX = canvas.width / HEART_WIDTH;

        const scaleY = canvas.height / HEART_HEIGHT;

        const points = [];

        for (let y = 10; y < HEART_HEIGHT - 10; y += 4) {

            for (let x = 20; x < HEART_WIDTH - 20; x += 4) {

                if (!ctx.isPointInPath(heartPath, x, y)) {
                    continue;
                }

                const pixelX = Math.floor(x * scaleX);

                const pixelY = Math.floor(y * scaleY);

                const pixelIndex = (
                    pixelY * canvas.width + pixelX
                ) * 4;

                points.push(pixelIndex);

            }

        }

        heartSamplePoints = points;

    }

    // ==================================================
    // 19. CHECK SCRATCH PROGRESS
    // ==================================================

    function checkScratchProgress() {

        if (scratchFinished || heartSamplePoints.length === 0) {
            return;
        }

        const imageData = ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        );

        const data = imageData.data;

        let scratchedPixels = 0;

        for (let i = 0; i < heartSamplePoints.length; i++) {

            if (data[heartSamplePoints[i] + 3] < 30) {
                scratchedPixels++;
            }

        }

        const progress = scratchedPixels / heartSamplePoints.length;

        if (progress >= REVEAL_THRESHOLD) {
            revealWeddingDate();
        }

    }

    // ==================================================
    // 20. POINTER EVENTS
    // ==================================================

    canvas.addEventListener("pointerdown", (event) => {

        if (scratchFinished) return;

        event.preventDefault();

        isScratching = true;

        previousPoint = getCanvasPosition(event);

        canvas.setPointerCapture(event.pointerId);

        eraseHeart(event);

    });

    canvas.addEventListener("pointermove", (event) => {

        if (!isScratching || scratchFinished) return;

        event.preventDefault();

        eraseHeart(event);

    });

    function stopScratching() {

        if (!isScratching) return;

        isScratching = false;

        previousPoint = null;

        if (!scratchFinished) {

            checkScratchProgress();

        }

    }

    canvas.addEventListener(
        "pointerup",
        stopScratching
    );

    canvas.addEventListener(
        "pointercancel",
        stopScratching
    );

    canvas.addEventListener(
        "lostpointercapture",
        stopScratching
    );

    // ==================================================
    // 21. REVEAL WEDDING DATE
    // ==================================================

    function revealWeddingDate() {

        if (scratchFinished) return;

        scratchFinished = true;

        isScratching = false;

        previousPoint = null;

        console.log(
            "Wedding date revealed: 28 December 2026"
        );

        canvas.style.pointerEvents = "none";

        gsap.to(canvas, {

            opacity: 0,

            duration: 1.1,

            ease: "power2.inOut",

            onComplete: () => {

                canvas.style.display = "none";

                canvas.style.opacity = "1";

            }

        });

        if (scratchHint) {

            scratchHint.classList.add("hidden");

        }

        setTimeout(() => {

            startFlowerBurst();

        }, 450);

    }

    // ==================================================
    // 22. CELEBRATION FLOWER ASSETS
    // ==================================================

    const burstFlowers = [

        "rose-large.png",

        "flower-medium.png",

        "flower-medium-02.png",

        "blossom-small.png",

        "blossom-small 01.png",

        "Small blossoms 03.png",

        "Small blossoms 04.png",

        "long rose 01.png",

        "long rose 02.png",

        "leaves-green.png"

    ];

    let burstStarted = false;

    // ==================================================
    // 23. FLOWER BURST
    // ==================================================

    function startFlowerBurst() {

        if (burstStarted || !burstContainer) {
            return;
        }

        burstStarted = true;

        const burstCount = reducedMotion
            ? 0
            : isMobile
                ? 8
                : isTablet
                    ? 12
                    : 18;

        for (let i = 0; i < burstCount; i++) {

            const filename = burstFlowers[
                i % burstFlowers.length
            ];

            const flower = document.createElement("img");

            flower.src =
                flowerRoot + encodeURIComponent(filename);

            flower.className = "burst-flower";

            flower.alt = "";

            flower.draggable = false;

            flower.decoding = "async";

            const side = i % 2 === 0 ? -1 : 1;

            const xDistance =
                side * random(90, 230);

            const yDistance =
                random(-170, 30);

            flower.style.setProperty(
                "--flower-size",
                random(25, 48) + "px"
            );

            burstContainer.appendChild(flower);

            flower.addEventListener("error", () => {

                console.error(
                    "Missing celebration flower:",
                    filename
                );

                flower.remove();

            });

            gsap.fromTo(

                flower,

                {

                    x: 0,

                    y: 0,

                    scale: 0.2,

                    rotation: 0,

                    opacity: 0

                },

                {

                    x: xDistance,

                    y: yDistance,

                    scale: random(0.8, 1.3),

                    rotation: random(-160, 160),

                    opacity: 1,

                    duration: random(0.65, 1),

                    ease: "back.out(1.5)",

                    onComplete: () => {

                        gsap.to(flower, {

                            opacity: 0,

                            scale: 0.5,

                            y: yDistance - 35,

                            duration: 0.8,

                            delay: 0.3,

                            onComplete: () => {

                                flower.remove();

                            }

                        });

                    }

                }

            );

        }

    }

    // ==================================================
    // 24. DATE SECTION WIPE ANIMATION
    // ==================================================

    const wipeElements = document.querySelectorAll(

        ".date-heading, .heart-instruction, .date-flower-decoration"

    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            (entries, observerInstance) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "wipe-visible"
                        );

                        observerInstance.unobserve(
                            entry.target
                        );

                    }

                });

            },

            {
                threshold: 0.15
            }

        );

        wipeElements.forEach((element) => {

            observer.observe(element);

        });

        // ==================================================
        // 25. HEART APPEARANCE
        // ==================================================

        const heartObserver = new IntersectionObserver(

            (entries, observerInstance) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        heartWrap.classList.add(
                            "wipe-visible"
                        );

                        observerInstance.unobserve(
                            entry.target
                        );

                        resizeCanvas();

                    }

                });

            },

            {
                threshold: 0.15
            }

        );

        heartObserver.observe(heartWrap);

    } else {

        wipeElements.forEach((element) => {

            element.classList.add("wipe-visible");

        });

        heartWrap.classList.add("wipe-visible");

        resizeCanvas();

    }

    // ==================================================
    // 26. INITIALIZE CANVAS
    // ==================================================

    if (document.fonts && document.fonts.ready) {

        document.fonts.ready.then(() => {

            resizeCanvas();

        });

    } else {

        resizeCanvas();

    }

    // ==================================================
    // 27. HANDLE WINDOW RESIZE
    // ==================================================

    let resizeTimer = null;

    window.addEventListener("resize", () => {

        if (scratchFinished || scratchMoves > 0) {
            return;
        }

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {

            resizeCanvas();

        }, 150);

    });

    // ==================================================
    // 28. INITIALIZATION COMPLETE
    // ==================================================

    console.log(
        "ShubhInvite: Optimized date reveal initialized.",
        {
            petalCount: PETAL_COUNT,
            mobile: isMobile,
            tablet: isTablet
        }
    );

});