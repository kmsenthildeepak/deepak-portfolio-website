
console.log(document.getElementById("themeToggle"));const words = [
    "Java Full Stack Developer",
    "Spring Boot Developer",
    "Backend Developer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex);
        charIndex++;

        if (charIndex > currentWord.length) {
            deleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex);
        charIndex--;

        if (charIndex < 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 120);
}

typeEffect();
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
});

window.addEventListener("load", () => {

    AOS.refresh();

});

const progressBars = document.querySelectorAll(".progress");
const techCards = document.querySelectorAll(".tech-card");
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const bar = entry.target;

            if (bar.classList.contains("java")) {
                bar.style.width = "90%";
            }

            if (bar.classList.contains("spring")) {
                bar.style.width = "85%";
            }

            if (bar.classList.contains("mysql")) {
                bar.style.width = "80%";
            }

            if (bar.classList.contains("html")) {
                bar.style.width = "90%";
            }

            if (bar.classList.contains("css")) {
                bar.style.width = "85%";
            }

            if (bar.classList.contains("javascript")) {
                bar.style.width = "75%";
            }

        }

    });

}, {
    threshold: 0.5
});

progressBars.forEach(bar => observer.observe(bar));
techCards.forEach(card=>observer.observe(card));

const themeToggle = document.getElementById("themeToggle");
const logo = document.getElementById("logo");

/* ==========================================
   DEFAULT LIGHT MODE
========================================== */

document.body.classList.add("light-mode");

themeToggle.textContent = "🌙";
logo.src = "assets/images/logo-light.png";


/* ==========================================
   THEME TOGGLE
========================================== */

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeToggle.textContent = "🌙";
        logo.src = "assets/images/logo-light.png";

    } else {

        themeToggle.textContent = "☀️";
        logo.src = "assets/images/logo-dark.png";

    }

});

/* ==========================================
   ABOUT MODULE
========================================== */

const aboutMain = document.getElementById("aboutMain");

const cards = document.querySelectorAll(".info-card");

const views = document.querySelectorAll(".about-view");

const backButtons = document.querySelectorAll(".back-btn");

/* ---------- OPEN DETAIL PAGE ---------- */

cards.forEach(card => {

    card.addEventListener("click", function (e) {

        /* Ripple */

        const ripple = document.createElement("span");

        ripple.className = "glass-ripple";

        const rect = this.getBoundingClientRect();

        ripple.style.left = `${e.clientX - rect.left}px`;

        ripple.style.top = `${e.clientY - rect.top}px`;

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 700);

        /* Page Animation */

        const targetView = document.getElementById(this.dataset.target);

        aboutMain.style.animation = "slideLeft .45s forwards";

        setTimeout(() => {

            aboutMain.classList.remove("active");

            targetView.classList.add("active");

            targetView.style.animation = "slideRight .45s forwards";

        }, 450);

    });

});

/* ---------- BACK BUTTON ---------- */

backButtons.forEach(button => {

    button.addEventListener("click", () => {

        const currentView = button.closest(".about-view");

        currentView.style.animation = "slideBack .45s forwards";

        setTimeout(() => {

            currentView.classList.remove("active");

            aboutMain.classList.add("active");

            aboutMain.style.animation = "slideHome .45s forwards";

        }, 450);

    });

});

/* ==========================================
   CONTACT FORM - FORMSPREE
========================================== */

const contactForm = document.getElementById("contactForm");

const sendMessageBtn = document.getElementById("sendMessageBtn");

const sendButtonText = document.getElementById("sendButtonText");

const formStatus = document.getElementById("formStatus");


if (contactForm) {

    contactForm.addEventListener("submit", async function (e) {

        e.preventDefault();


        /* Prevent multiple submissions */

        if (sendMessageBtn.classList.contains("loading")) {

            return;

        }


        /* Show sending state */

        sendMessageBtn.classList.add("loading");

        sendMessageBtn.disabled = true;

        sendButtonText.textContent = "Sending...";


        formStatus.className = "form-status sending";

        formStatus.textContent = "Sending your message...";


        const formData = new FormData(contactForm);


        try {

            const response = await fetch(
                contactForm.action,
                {
                    method: "POST",
                    body: formData,
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );


            if (response.ok) {

                /* Success */

                formStatus.className = "form-status success";

                formStatus.innerHTML =
                    '<span class="success-icon">✓</span>' +
                    'Message sent successfully!';


                sendButtonText.textContent = "Message Sent ✓";


                /* Clear form */

                contactForm.reset();


                /* Restore button after animation */

                setTimeout(() => {

                    sendMessageBtn.classList.remove("loading");

                    sendMessageBtn.disabled = false;

                    sendButtonText.textContent = "Send Message";

                }, 2500);


                /* Hide success message */

                setTimeout(() => {

                    formStatus.className = "form-status";

                    formStatus.textContent = "";

                }, 5000);


            } else {

                throw new Error("Form submission failed");

            }


        } catch (error) {

            /* Error */

            formStatus.className = "form-status error";

            formStatus.innerHTML =
                '<span class="error-icon">✕</span>' +
                'Unable to send your message. Please try again.';


            sendButtonText.textContent = "Try Again";


            sendMessageBtn.classList.remove("loading");

            sendMessageBtn.disabled = false;

        }

    });

}