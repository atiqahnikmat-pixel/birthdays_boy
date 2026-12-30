
// ======================================
// PERSONAL SETTINGS
// ======================================

const correctPassword = "3112";

const relationshipDate = new Date(
    "2023-03-28T00:00:00+08:00"
);

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ======================================
// PASSWORD ENTRANCE
// ======================================

document.getElementById("passwordForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();
        unlockWebsite();

    });

function unlockWebsite() {

    const password = document.getElementById("password");
    const error = document.getElementById("errorMessage");

    if (password.value.trim() === correctPassword) {

        document.getElementById("lockScreen").hidden = true;
        document.getElementById("mainWebsite").hidden = false;

        document.body.classList.remove("locked");

        window.scrollTo(0, 0);

        updateCounter();
        setInterval(updateCounter, 1000);

        activateScrollAnimation();

        if (!reducedMotion) {
            setInterval(createHeart, 800);
        }

        launchConfetti();

    } else {

        error.textContent =
            "Oops! Think of our special date, love. ♡";

        password.value = "";
        password.focus();

    }
}


// ======================================
// LOVE COUNTER
// ======================================

function updateCounter() {

    const now = new Date();
    const difference = Math.max(
        0, now - relationshipDate
    );

    const totalSeconds = Math.floor(difference / 1000);

    const days = Math.floor(totalSeconds / 86400);

    const hours = Math.floor(
        (totalSeconds % 86400) / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;

    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}


// ======================================
// FLOATING HEARTS
// ======================================

function createHeart() {

    const heart = document.createElement("span");

    const heartTypes = ["♡", "♥", "♡"];

    heart.className = "floating-heart";

    heart.textContent =
        heartTypes[Math.floor(Math.random() * heartTypes.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 20 + 12 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 6 + "s";

    document.getElementById("hearts").appendChild(heart);

    heart.addEventListener(
        "animationend",
        () => heart.remove(),
        { once: true }
    );

}


// ======================================
// BACKGROUND MUSIC
// ======================================

const music = document.getElementById("backgroundMusic");

const musicButton = document.getElementById("musicButton");

async function toggleMusic() {

    if (music.paused) {

        try {

            music.volume = 0.35;

            await music.play();

            musicButton.textContent = "❚❚";
            musicButton.setAttribute(
                "aria-label", "Pause music"
            );

        } catch (error) {

            alert(
                "Music could not be played. Please check the music folder and file name."
            );

        }

    } else {

        music.pause();

        musicButton.textContent = "♫";

        musicButton.setAttribute(
            "aria-label", "Play music"
        );

    }

}


// ======================================
// POLAROID PHOTO POPUP
// ======================================

const photoModal = document.getElementById("photoModal");

function openPhoto(card) {

    const image = card.querySelector("img");
    const caption = card.querySelector("span");

    const expandedPhoto =
        document.getElementById("expandedPhoto");

    expandedPhoto.src = image.src;
    expandedPhoto.alt = image.alt;

    document.getElementById("photoCaption")
        .textContent = caption.textContent;

    photoModal.showModal();

}

function closePhoto() {

    photoModal.close();

}

photoModal.addEventListener("click", function(event) {

    if (event.target === photoModal) {

        const rect = photoModal.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {
            closePhoto();
        }

    }

});


// ======================================
// REASONS I LOVE YOU
// ======================================

const reasonCards = document.querySelectorAll(".reason-card");

reasonCards.forEach(function(card) {

    card.addEventListener("click", function() {

        reasonCards.forEach(function(item) {

            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");

        });

        card.classList.add("active");
        card.setAttribute("aria-pressed", "true");

        document.getElementById("reasonMessage")
            .textContent = card.dataset.message;

    });

});


// ======================================
// OPEN LOVE LETTER
// ======================================

let letterOpened = false;

function openLetter() {

    if (letterOpened) return;

    letterOpened = true;

    const envelope = document.getElementById("envelope");

    envelope.classList.add("open");

    envelope.setAttribute("aria-expanded", "true");

    document.getElementById("letterInstruction")
        .textContent = "A little piece of my heart, for you.";

    setTimeout(function() {

        document.getElementById("loveLetter").hidden = false;

    }, reducedMotion ? 0 : 1000);

}


// ======================================
// BIRTHDAY CANDLE
// ======================================

let candleBlown = false;

function blowCandle() {

    if (candleBlown) return;

    candleBlown = true;

    const flame = document.getElementById("flame");

    flame.classList.add("out");

    const wishButton = document.getElementById("wishButton");

    wishButton.textContent = "Wish Made! ♡";
    wishButton.disabled = true;

    document.getElementById("wishMessage").textContent =
        "May every beautiful wish in your heart come true. Happy birthday, my love!";

    launchConfetti();

}


// ======================================
// CONFETTI EXPLOSION
// ======================================

function launchConfetti() {

    if (reducedMotion) return;

    const colors = [
        "#D4AF77",
        "#A53650",
        "#F5E9E3",
        "#641C34",
        "#FFFFFF"
    ];

    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("span");

        confetti.className = "confetti";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.width =
            Math.random() * 8 + 5 + "px";

        confetti.style.height =
            Math.random() * 12 + 5 + "px";

        confetti.style.borderRadius =
            Math.random() > 0.5 ? "50%" : "2px";

        confetti.style.setProperty(
            "--drift",
            Math.random() * 300 - 150 + "px"
        );

        confetti.style.animationDuration =
            Math.random() * 2 + 2 + "s";

        confetti.style.animationDelay =
            Math.random() * 0.7 + "s";

        document.body.appendChild(confetti);

        confetti.addEventListener(
            "animationend",
            () => confetti.remove(),
            { once: true }
        );

    }

}


// ======================================
// SCROLL REVEAL ANIMATION
// ======================================

function activateScrollAnimation() {

    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) return;

    const sections = document.querySelectorAll(".reveal");

    sections.forEach(function(section) {

        section.classList.add("will-reveal");

    });

    const observer = new IntersectionObserver(
        function(entries) {

            entries.forEach(function(entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    sections.forEach(function(section) {

        observer.observe(section);

    });

}
