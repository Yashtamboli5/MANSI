// ==================================================
// SHUBHINVITE - BACKGROUND WEDDING MUSIC
// ==================================================

document.addEventListener("DOMContentLoaded", () => {

    const music = document.getElementById("weddingMusic");

    const seal = document.getElementById("openSeal");


    // Check required elements

    if (!music || !seal) {

        console.error("Wedding music elements not found.");

        return;

    }


    // ==================================================
    // MUSIC SETTINGS
    // ==================================================

    music.loop = true;

    music.volume = 0.45;

    let musicStarted = false;


    // ==================================================
    // START MUSIC IMMEDIATELY WHEN SEAL IS CLICKED
    // ==================================================

    seal.addEventListener("click", async () => {

        if (musicStarted) return;


        try {

            // Start music directly from the user's click

            await music.play();

            musicStarted = true;

            console.log(
                "Wedding background music started successfully."
            );


        } catch (error) {

            console.error(
                "Unable to start wedding music:",
                error
            );

        }

    });


    // ==================================================
    // MUSIC ERROR HANDLING
    // ==================================================

    music.addEventListener("error", () => {

        console.error(
            "Wedding music file could not be loaded. Check the file path."
        );

    });

});