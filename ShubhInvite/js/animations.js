// ==========================================
// SHUBHINVITE - PREMIUM FLORAL ANIMATION
// WITH WEDDING COUPLE WHEEL REVEAL
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    const floralStage = document.getElementById("floralStage");
    const insideFrameImage = document.getElementById("insideFrameImage");

    if (!floralStage || !window.gsap) {
        console.error("Floral stage or GSAP is missing.");
        return;
    }

    const ROOT = "assets/images/flowers/";

    // ==========================================
    // ALL FLOWER ASSETS
    // ==========================================

    const assets = {

        petals: [
            "rose-petals.png",
            "rose-petals 01.png",
            "rose-petals 02.png",
            "rose-petals 03.png",
            "rose-petals 04.png",
            "rose-petals 05.png"
        ],

        blossoms: [
            "blossom-small.png",
            "blossom-small 01.png",
            "blossom-small 02.png",
            "Small blossoms 02.png",
            "Small blossoms 03.png",
            "Small blossoms 04.png",
            "Small blossoms 05.png"
        ],

        roses: [
            "rose-large.png",
            "long rose 01.png",
            "long rose 02.png",
            "long rose 03.png"
        ],

        leaves: [
            "leaves-green.png",
            "leaves-green 01.png",
            "leaves-green 02.png",
            "leaves-green 03.png"
        ],

        butterflies: [
            "butterflies.png",
            "butterflies 01.png",
            "butterflies 02.png"
        ],

        corners: [
            "left corner flower at below.png",
            "left corner flower at upper side.png",
            "right corner flower at lower side.png",
            "right corner upper flower.png"
        ]

    };


    // ==========================================
    // RANDOM FUNCTION
    // ==========================================

    function random(min, max) {
        return Math.random() * (max - min) + min;
    }


    // ==========================================
    // CREATE IMAGE
    // ==========================================

    function createImage(filename, className) {

        const img = document.createElement("img");

        img.src = ROOT + encodeURIComponent(filename)
            .replace(/%2F/g, "/");

        img.className = `floral-element ${className}`;

        img.alt = "";

        img.draggable = false;

        img.addEventListener("error", () => {

            console.error("Flower image not found:", filename);

            img.remove();

        });

        floralStage.appendChild(img);

        return img;
    }


    // ==========================================
    // FLORAL REVEAL TIMING
    // ==========================================

    let revealDelay = 0;

    const FLOWER_STAGGER = 0.35;

    const FLOWER_DURATION = 0.4;


    // ==========================================
    // FOUR CORNER FLOWERS
    // ==========================================

    function createCornerFlowers() {

        const positions = [

            // TOP LEFT
            {
                image: assets.corners[1],
                left: "0.5%",
                top: "0.5%",
                origin: "top left"
            },

            // TOP RIGHT
            {
                image: assets.corners[3],
                right: "0.5%",
                top: "0.5%",
                origin: "top right"
            },

            // BOTTOM LEFT
            {
                image: assets.corners[0],
                left: "0.5%",
                bottom: "0.5%",
                origin: "bottom left"
            },

            // BOTTOM RIGHT
            {
                image: assets.corners[2],
                right: "0.5%",
                bottom: "0.5%",
                origin: "bottom right"
            }

        ];


        positions.forEach((item, index) => {

            const flower = createImage(
                item.image,
                "corner-flower"
            );

            Object.assign(flower.style, {

                position: "absolute",

                width: "clamp(100px, 29vw, 150px)",

                maxWidth: "32%",

                height: "auto",

                maxHeight: "17%",

                objectFit: "contain",

                display: "block",

                margin: "0",

                zIndex: "5",

                pointerEvents: "none",

                left: item.left || "auto",

                right: item.right || "auto",

                top: item.top || "auto",

                bottom: item.bottom || "auto",

                transformOrigin: item.origin

            });


            // CORNER FLOWERS APPEAR ONE BY ONE

            gsap.fromTo(
                flower,
                {
                    opacity: 0,
                    scale: 0.85
                },
                {
                    opacity: 0.9,
                    scale: 1,
                    duration: FLOWER_DURATION,
                    delay: revealDelay,
                    ease: "power2.out",

                    onComplete: () => {

                        // START WHEEL REVEAL AFTER FIRST CORNER FLOWER

                        if (index === 0) {

                            window.dispatchEvent(
                                new Event("shubhInvite:firstCornerFlowerAppeared")
                            );

                        }

                    }
                }
            );

            revealDelay += FLOWER_STAGGER;

        });

    }


    // ==========================================
    // DECORATIVE ROSES AND FLOWERS
    // ==========================================

    function createDecorativeFlowers() {

        const decorations = [

            // LARGE ROSES

            {
                image: assets.roses[0],
                left: "2%",
                top: "17%",
                className: "large-rose"
            },

            {
                image: assets.roses[1],
                right: "2%",
                top: "32%",
                className: "large-rose"
            },

            {
                image: assets.roses[2],
                left: "2%",
                bottom: "18%",
                className: "large-rose"
            },

            {
                image: assets.roses[3],
                right: "2%",
                bottom: "18%",
                className: "large-rose"
            }

        ];


        decorations.forEach((item) => {

            const flower = createImage(
                item.image,
                item.className
            );

            Object.assign(flower.style, {

                left: item.left || "auto",

                right: item.right || "auto",

                top: item.top || "auto",

                bottom: item.bottom || "auto"

            });


            // DECORATIVE FLOWERS APPEAR ONE BY ONE

            gsap.fromTo(
                flower,
                {
                    opacity: 0,
                    scale: 0.85
                },
                {
                    opacity: 0.85,
                    scale: 1,
                    duration: FLOWER_DURATION,
                    delay: revealDelay,
                    ease: "power2.out"
                }
            );

            revealDelay += FLOWER_STAGGER;

        });


        // ======================================
        // LONG ROSES
        // ======================================

        const longRosePositions = [

            {
                image: assets.roses[1],
                right: "0%",
                top: "60%"
            }

        ];


        longRosePositions.forEach((item) => {

            const rose = createImage(
                item.image,
                "large-rose"
            );

            rose.style.left = item.left || "auto";

            rose.style.right = item.right || "auto";

            rose.style.top = item.top;


            // LONG ROSES APPEAR ONE BY ONE

            gsap.fromTo(
                rose,
                {
                    opacity: 0,
                    scale: 0.85
                },
                {
                    opacity: 0.8,
                    scale: 1,
                    duration: FLOWER_DURATION,
                    delay: revealDelay,
                    ease: "power2.out"
                }
            );

            revealDelay += FLOWER_STAGGER;

        });

    }


    // ==========================================
    // DECORATIVE GREEN LEAVES
    // ==========================================

    function createLeaves() {

        const positions = [

            [5, 25],
            [88, 24],
            [5, 65],
            [90, 68],
            [20, 88],
            [76, 88],
            [12, 10],
            [82, 10]

        ];


        positions.forEach((position, index) => {

            const leaf = createImage(

                assets.leaves[index % assets.leaves.length],

                "floral-leaf"

            );

            leaf.style.left = position[0] + "%";

            leaf.style.top = position[1] + "%";


            // LEAVES APPEAR ONE BY ONE

            gsap.fromTo(
                leaf,
                {
                    opacity: 0
                },
                {
                    opacity: 0.75,
                    duration: FLOWER_DURATION,
                    delay: revealDelay,
                    ease: "power2.out"
                }
            );


            // GENTLE LEAF MOVEMENT

            gsap.to(leaf, {

                rotation: index % 2 === 0 ? 12 : -12,

                duration: random(3, 5),

                delay: revealDelay,

                repeat: -1,

                yoyo: true,

                transformOrigin: "bottom center",

                ease: "sine.inOut"

            });

            revealDelay += FLOWER_STAGGER;

        });

    }


    // ==========================================
    // FALLING FLOWERS
    // ==========================================

    function createFallingFlower(filename, className, delay) {

        const flower = createImage(
            filename,
            className
        );

        const startX = random(2, 98);

        const fallDuration = random(10, 19);

        flower.style.left = startX + "%";


        gsap.fromTo(
            flower,
            {
                y: -100,

                x: 0,

                rotation: random(0, 360),

                opacity: 0,

                scale: random(0.8, 1.2)
            },
            {
                y: () => window.innerHeight + 150,

                x: () => random(-100, 100),

                rotation: () => random(180, 540),

                opacity: random(0.55, 0.9),

                duration: fallDuration,

                delay: delay,

                ease: "none",

                repeat: -1,

                repeatRefresh: true
            }
        );

        return flower;

    }


    // ==========================================
    // ROSE PETALS
    // ==========================================

    function startRosePetals() {

        const total = 15;

        for (let i = 0; i < total; i++) {

            const image = assets.petals[
                i % assets.petals.length
            ];

            createFallingFlower(
                image,
                "rose-petal",
                random(0, 1.8)
            );

        }

    }


    // ==========================================
    // SMALL BLOSSOM IMAGES
    // ==========================================

    function startBlossoms() {

        // Increased falling blossoms after logo reveal
        const total = 15;

        for (let i = 0; i < total; i++) {

            const image = assets.blossoms[
                i % assets.blossoms.length
            ];

            createFallingFlower(
                image,
                "falling-blossom",
                random(0, 5)
            );

        }

    }


    // ==========================================
    // FLYING BUTTERFLIES
    // ==========================================

    function startButterflies() {

        assets.butterflies.forEach((filename, index) => {

            const butterfly = createImage(
                filename,
                "flying-butterfly"
            );

            butterfly.style.left = "-80px";

            butterfly.style.top = random(20, 75) + "%";


            gsap.fromTo(
                butterfly,
                {
                    x: -80,

                    opacity: 0
                },
                {
                    x: () => window.innerWidth + 100,

                    y: () => random(-70, 70),

                    opacity: 0.85,

                    duration: random(18, 26),

                    delay: index * 3,

                    repeat: -1,

                    repeatRefresh: true,

                    ease: "none"
                }
            );

        });

    }


    // ==========================================
    // FLORAL ANIMATION TIMING
    // ==========================================

    let animationStarted = false;

    let petalsStarted = false;

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // ==========================================
    // WEDDING COUPLE IMAGE - WHEEL REVEAL
    // ==========================================

    let insideFrameRevealStarted = false;

    function startInsideFrameWheelReveal() {

        if (insideFrameRevealStarted || !insideFrameImage) return;

        insideFrameRevealStarted = true;

        insideFrameImage.style.visibility = "visible";

        // Reduced-motion users see the complete image.

        if (reduceMotion) {

            insideFrameImage.style.setProperty(
                "--wheel-angle",
                "360deg"
            );

            gsap.set(insideFrameImage, {
                opacity: 1
            });

            return;
        }


        const wheel = {
            angle: 0
        };

        insideFrameImage.style.setProperty(
            "--wheel-angle",
            "0deg"
        );

        gsap.set(insideFrameImage, {
            opacity: 1
        });


        gsap.to(wheel, {

            angle: 360,

            duration: 3.2,

            ease: "power1.inOut",

            onUpdate: () => {

                insideFrameImage.style.setProperty(
                    "--wheel-angle",
                    `${wheel.angle}deg`
                );

            },

            onComplete: () => {

                insideFrameImage.style.setProperty(
                    "--wheel-angle",
                    "360deg"
                );

                console.log(
                    "Wedding couple image Wheel reveal completed."
                );
                
                const scrollPrompt = document.getElementById("scrollDownPrompt");

                    if (scrollPrompt) {
                        gsap.to(scrollPrompt, {
                            autoAlpha: 1,
                            y: 0,
                            duration: 0.8,
                            ease: "power2.out"
                        });
                    }
            }
        

        });

    }


    window.addEventListener(
        "shubhInvite:firstCornerFlowerAppeared",
        startInsideFrameWheelReveal
    );


    // ==========================================
    // START PETALS IMMEDIATELY ON SEAL CLICK
    // ==========================================

    function startPetalsDuringFlapOpening() {

        if (petalsStarted || reduceMotion) return;

        petalsStarted = true;

        // Make floral stage visible immediately.

        floralStage.style.visibility = "visible";

        gsap.set(floralStage, {
            opacity: 1
        });

        console.log(
            "Rose petals started immediately after seal click."
        );

        startRosePetals();

    }


    window.addEventListener(
        "shubhInvite:flapsOpening",
        startPetalsDuringFlapOpening
    );


    // ==========================================
    // SHOW COMPLETE FLORAL DECORATION
    // ==========================================

    function startFloralAnimation() {

        if (animationStarted) return;

        animationStarted = true;

        revealDelay = 0;

        console.log("Starting ShubhInvite floral reveal...");

        floralStage.style.visibility = "visible";

        gsap.set(floralStage, {
            opacity: 1
        });


        // SHOW DECORATIONS ONE BY ONE

        createCornerFlowers();

        createDecorativeFlowers();

        createLeaves();


        // RESPECT REDUCED MOTION

        if (reduceMotion) return;


        // START BLOSSOMS AND BUTTERFLIES
        // AFTER COMPLETE FLORAL REVEAL

        gsap.delayedCall(revealDelay + 0.5, () => {

            startBlossoms();

            startButterflies();

            console.log(
                "Blossoms and butterflies started."
            );

        });

    }


    // ==========================================
    // ENVELOPE FULLY OPENED EVENT
    // ==========================================

    window.addEventListener(
        "shubhInvite:envelopeOpened",
        () => {

            startFloralAnimation();

        }
    );


    console.log("ShubhInvite floral engine loaded.");

});