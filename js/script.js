
/* =========================================
   NEW YEAR LOVE WEBSITE
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. SURPRISE VIDEO
========================================= */

const surpriseBtn = document.getElementById("surpriseBtn");

const videoScreen = document.getElementById("videoScreen");

const surpriseVideo = document.getElementById("surpriseVideo");

const videoError = document.getElementById("videoError");

const music = document.getElementById("bgMusic");

const musicToggle = document.getElementById("musicToggle");

const musicLabel = document.getElementById("musicLabel");

let videoReturnSectionId = "countdown";

let resumeMusicAfterVideo = false;

async function playVideo(sourcePath, returnSectionId) {

    videoReturnSectionId = returnSectionId;

    resumeMusicAfterVideo = !music.paused;

    if (resumeMusicAfterVideo) {

        music.pause();

        musicLabel.textContent = "PAUSED";

    }

    surpriseVideo.querySelector("source").src = sourcePath;

    surpriseVideo.load();

    videoScreen.style.display = "flex";

    document.body.classList.add("video-open");

    videoError.style.display = "none";

    try {

        await surpriseVideo.play();

    } catch (error) {

        if (videoScreen.style.display === "none") {
            return;
        }

        console.error("Video playback error:", error);

        videoError.style.display = "block";

        resumeBackgroundMusic();

    }

}


function resumeBackgroundMusic() {

    if (!resumeMusicAfterVideo) {
        return;
    }

    resumeMusicAfterVideo = false;

    music.play()

        .then(function () {

            musicToggle.textContent = "Ⅱ";

            musicLabel.textContent = "NOW PLAYING ❤️";

        })

        .catch(function (error) {

            console.error("Music playback error:", error);

            musicLabel.textContent = "CHECK MUSIC FILE";

        });

}


// Click on YOUR SURPRISE AWAITS

surpriseBtn.addEventListener("click", function () {

    playVideo("videos/my-surprise.mp4", "countdown");

});


document.getElementById("finalWishBtn")
    .addEventListener("click", function () {

        playVideo("videos/my-surprise1.mp4", "final");

    });


// Video completed or skipped

function finishVideo() {

    surpriseVideo.pause();

    surpriseVideo.currentTime = 0;

    videoScreen.style.display = "none";

    document.body.classList.remove("video-open");

    document.getElementById(videoReturnSectionId)
        .scrollIntoView({
            behavior: "smooth"
        });

    resumeBackgroundMusic();

}


// Skip button

document.getElementById("skipVideo")
    .addEventListener("click", finishVideo);


// Automatically continue after video ends

surpriseVideo.addEventListener("ended", finishVideo);



/* =========================================
   3. BACKGROUND MUSIC
========================================= */

// Play / Pause music

musicToggle.addEventListener("click", function () {

    if (music.paused) {

        music.play()

            .then(function () {

                musicToggle.textContent = "Ⅱ";

                musicLabel.textContent = "NOW PLAYING ❤️";

            })

            .catch(function (error) {

                console.error("Music playback error:", error);

                musicLabel.textContent =
                    "CHECK MUSIC FILE";

            });

    } else {

        music.pause();

        musicToggle.textContent = "♫";

        musicLabel.textContent = "PAUSED";

    }

});


// Update player when music ends or pauses

music.addEventListener("pause", function () {

    musicToggle.textContent = "♫";

});

music.addEventListener("play", function () {

    musicToggle.textContent = "Ⅱ";

});



/* =========================================
   4. ROMANTIC TYPING ANIMATION
========================================= */

const loveMessage =

    "You make the ordinary feel magical. " +

    "I hope this year is gentle with your heart, " +

    "generous with your dreams, and full of moments " +

    "that make you smile. And I hope I get to be " +

    "part of many of them. ❤️";


let typingIndex = 0;

let typingInterval;


function startTyping() {

    const typingElement =
        document.getElementById("typewriter");

    clearInterval(typingInterval);

    typingElement.textContent = "";

    typingIndex = 0;


    typingInterval = setInterval(function () {

        typingElement.textContent +=
            loveMessage.charAt(typingIndex);

        typingIndex++;

        if (typingIndex >= loveMessage.length) {

            clearInterval(typingInterval);

        }

    }, 45);

}


// Start animation

startTyping();


// Replay animation

document.getElementById("retypeBtn")
    .addEventListener("click", startTyping);



/* =========================================
   5. SECRET PASSWORD LOVE LETTER
========================================= */


// CHANGE YOUR PASSWORD HERE

const SECRET_PASSWORD = "ANVI";


function unlockLetter() {

    const enteredPassword =
        document.getElementById("secretPassword").value;

    const secretLetter =
        document.getElementById("secretLetter");

    const passwordHint =
        document.getElementById("passwordHint");


    if (enteredPassword === SECRET_PASSWORD) {

        secretLetter.style.display = "block";

        passwordHint.textContent =
            "Unlocked with love ❤️";

        secretLetter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } else {

        passwordHint.textContent =
            "Wrong password! Try again, my love ❤️";

    }

}


// Unlock button

document.getElementById("unlockBtn")
    .addEventListener("click", unlockLetter);


// Enter key support

document.getElementById("secretPassword")
    .addEventListener("keydown", function (event) {

        if (event.key === "Enter") {

            unlockLetter();

        }

    });



/* =========================================
   6. STAR BACKGROUND
========================================= */

const starsCanvas =
    document.getElementById("stars");

const starsContext =
    starsCanvas.getContext("2d");


function drawStars() {

    const width = window.innerWidth;

    const height = window.innerHeight;

    starsContext.clearRect(0, 0, width, height);


    for (let i = 0; i < 110; i++) {

        const x = Math.random() * width;

        const y = Math.random() * height;

        const radius = Math.random() * 1.5 + 0.3;

        const opacity = Math.random() * 0.7 + 0.2;


        starsContext.globalAlpha = opacity;

        starsContext.fillStyle = "#ffe6c5";

        starsContext.beginPath();

        starsContext.arc(
            x,
            y,
            radius,
            0,
            Math.PI * 2
        );

        starsContext.fill();

    }

    starsContext.globalAlpha = 1;

}



/* =========================================
   7. FIREWORKS ANIMATION
========================================= */

const fireworksCanvas =
    document.getElementById("fireworks");

const fireworksContext =
    fireworksCanvas.getContext("2d");


let particles = [];


function resizeCanvas() {

    const ratio = window.devicePixelRatio || 1;

    [starsCanvas, fireworksCanvas].forEach(canvas => {

        canvas.width = window.innerWidth * ratio;

        canvas.height = window.innerHeight * ratio;

        canvas.style.width = window.innerWidth + "px";

        canvas.style.height = window.innerHeight + "px";

        canvas.getContext("2d").setTransform(
            ratio, 0, 0, ratio, 0, 0
        );

    });

    drawStars();

}


function createFirework() {

    const x =
        window.innerWidth * (0.2 + Math.random() * 0.6);

    const y =
        window.innerHeight * (0.15 + Math.random() * 0.45);


    const colors = [

        "#ff6b91",

        "#e9c27a",

        "#fff0dc",

        "#d88aa7"

    ];


    for (let i = 0; i < 65; i++) {

        const angle =
            Math.random() * Math.PI * 2;

        const speed =
            Math.random() * 4 + 1;


        particles.push({

            x: x,

            y: y,

            vx: Math.cos(angle) * speed,

            vy: Math.sin(angle) * speed,

            life: 80,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ]

        });

    }

}


function animateFireworks() {

    fireworksContext.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );


    particles = particles.filter(
        particle => particle.life > 0
    );


    particles.forEach(function (particle) {

        particle.x += particle.vx;

        particle.y += particle.vy;

        particle.vy += 0.025;

        particle.vx *= 0.99;

        particle.life--;


        fireworksContext.globalAlpha =
            particle.life / 80;

        fireworksContext.fillStyle =
            particle.color;


        fireworksContext.beginPath();

        fireworksContext.arc(
            particle.x,
            particle.y,
            2,
            0,
            Math.PI * 2
        );

        fireworksContext.fill();

    });


    fireworksContext.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);

}


// Fireworks button

function celebrate() {

    for (let i = 0; i < 5; i++) {

        setTimeout(function () {

            createFirework();

        }, i * 260);

    }

}


document.getElementById("sparkleBtn")
    .addEventListener("click", celebrate);


document.getElementById("finalWishBtn")
    .addEventListener("click", celebrate);


// Initialize background

window.addEventListener("resize", resizeCanvas);

resizeCanvas();

animateFireworks();


// Initial fireworks

setTimeout(celebrate, 1000);



/* =========================================
   8. SCROLL REVEAL ANIMATION
========================================= */

const revealObserver = new IntersectionObserver(

    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.15
    }

);


document.querySelectorAll(".fade").forEach(

    function (element) {

        revealObserver.observe(element);

    }

);
